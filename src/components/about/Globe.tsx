"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

interface Place {
  lat: number;
  lng: number;
}

type Vec = [number, number, number];

// Timeline of one loop, in seconds
const WAIT = 1.2;
const TRAVEL = 4;
const STAY = 3.5;
const RETURN = 2;
const LOOP = WAIT + TRAVEL + STAY + RETURN;

// cobe draws the sphere at this fraction of the canvas
const RADIUS = 0.8;
const ARC_HEIGHT = 0.16;

const toVec = ({ lat, lng }: Place): Vec => {
  const a = (lat * Math.PI) / 180;
  const b = (lng * Math.PI) / 180;
  return [Math.cos(a) * Math.cos(b), Math.sin(a), -Math.cos(a) * Math.sin(b)];
};

// Point at t (0..1) on the shortest path between two points of the sphere
const slerp = (a: Vec, b: Vec, t: number): Vec => {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  const p = Math.sin((1 - t) * angle) / Math.sin(angle);
  const q = Math.sin(t * angle) / Math.sin(angle);
  return [p * a[0] + q * b[0], p * a[1] + q * b[1], p * a[2] + q * b[2]];
};

const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Globe that travels from one place to another, drawing the route.
 * It goes faster while hovered and can be dragged.
 */
const Globe = ({ from, to }: { from: Place; to: Place }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const routeRef = useRef<HTMLCanvasElement>(null);
  const hovering = useRef(false);
  const dragFrom = useRef<number | null>(null);
  const dragOffset = useRef(0);

  const { lat: fromLat, lng: fromLng } = from;
  const { lat: toLat, lng: toLng } = to;

  useEffect(() => {
    const canvas = canvasRef.current;
    const route = routeRef.current;
    const ctx = route?.getContext("2d");
    if (!canvas || !route || !ctx) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const start = toVec({ lat: fromLat, lng: fromLng });
    const end = toVec({ lat: toLat, lng: toLng });
    let time = 0;
    let last = performance.now();
    let width = canvas.offsetWidth;
    const observer = new ResizeObserver(() => {
      width = canvas.offsetWidth;
    });
    observer.observe(canvas);

    const drawRoute = (
      phi: number,
      theta: number,
      progress: number,
      alpha: number,
    ) => {
      const size = width * 2;
      if (route.width !== size) route.width = route.height = size;
      ctx.clearRect(0, 0, size, size);

      // same rotation the globe's shader applies
      const project = ([x, y, z]: Vec, lift: number) => {
        const sx = Math.cos(phi) * x + Math.sin(phi) * z;
        const sy =
          Math.sin(phi) * Math.sin(theta) * x +
          Math.cos(theta) * y -
          Math.cos(phi) * Math.sin(theta) * z;
        const depth =
          -Math.sin(phi) * Math.cos(theta) * x +
          Math.sin(theta) * y +
          Math.cos(phi) * Math.cos(theta) * z;
        const r = (size / 2) * RADIUS * lift;
        return {
          x: size / 2 + sx * r,
          y: size / 2 - sy * r,
          visible: depth > 0 || Math.hypot(sx, sy) * lift > 1,
        };
      };
      const onArc = (t: number) =>
        project(slerp(start, end, t), 1 + ARC_HEIGHT * Math.sin(Math.PI * t));

      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      let drawing = false;
      for (let i = 0; i <= 80; i++) {
        const point = onArc((i / 80) * progress);
        if (!point.visible) drawing = false;
        else if (drawing) ctx.lineTo(point.x, point.y);
        else {
          ctx.moveTo(point.x, point.y);
          drawing = true;
        }
      }
      ctx.stroke();

      const head = onArc(progress);
      if (progress > 0 && progress < 1 && head.visible) {
        ctx.shadowColor = "#fff";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 6, 0, 2 * Math.PI);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // ring pulsing around the destination on arrival
      const arrival = project(end, 1);
      if (progress === 1 && arrival.visible) {
        const pulse = (time * 0.9) % 1;
        ctx.globalAlpha = alpha * (1 - pulse);
        ctx.beginPath();
        ctx.arc(arrival.x, arrival.y, 6 + pulse * 26, 0, 2 * Math.PI);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 5,
      mapBaseBrightness: 0,
      baseColor: [0.35, 0.35, 0.37],
      markerColor: [1, 1, 1],
      glowColor: [0.12, 0.12, 0.13],
      markers: [
        { location: [fromLat, fromLng], size: 0.07 },
        { location: [toLat, toLng], size: 0.07 },
      ],
      onRender: (state) => {
        const now = performance.now();
        const delta = Math.min((now - last) / 1000, 0.1);
        last = now;
        if (dragFrom.current === null) {
          time += delta * (hovering.current ? 2.2 : 1);
        }

        const t = time % LOOP;
        const back = t - WAIT - TRAVEL - STAY; // > 0 while returning
        let progress = ease(Math.min(Math.max((t - WAIT) / TRAVEL, 0), 1));
        let view = progress;
        let alpha = 1;
        if (back > 0) {
          view = 1 - ease(back / RETURN);
          alpha = Math.max(1 - back * 2, 0);
        }
        if (reduceMotion) {
          progress = 1;
          view = 0.5;
          alpha = 1;
        }

        // turn the globe so the current point of the route faces the viewer
        const [x, y, z] = slerp(start, end, view);
        const lng = Math.atan2(-z, x);
        const phi = (3 * Math.PI) / 2 - lng + dragOffset.current;
        const theta = Math.asin(y) * 0.7;

        state.phi = phi;
        state.theta = theta;
        state.width = width * 2;
        state.height = width * 2;
        drawRoute(phi, theta, progress, alpha);
      },
    });
    canvas.style.opacity = "1";

    return () => {
      observer.disconnect();
      globe.destroy();
    };
  }, [fromLat, fromLng, toLat, toLng]);

  return (
    <div className="relative aspect-square w-full">
      <canvas
        ref={canvasRef}
        aria-label="Globe showing my move"
        role="img"
        className="size-full cursor-grab touch-pan-y opacity-0 transition-opacity duration-500 active:cursor-grabbing"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovering.current = true;
        }}
        onPointerDown={(e) => {
          dragFrom.current = e.clientX - dragOffset.current * 200;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragFrom.current !== null) {
            dragOffset.current = (e.clientX - dragFrom.current) / 200;
          }
        }}
        onPointerUp={() => (dragFrom.current = null)}
        onPointerCancel={() => (dragFrom.current = null)}
        onPointerLeave={() => (hovering.current = false)}
      />
      <canvas
        ref={routeRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      />
    </div>
  );
};

export default Globe;
