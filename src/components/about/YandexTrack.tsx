import { ArrowUpRight } from "lucide-react";

const YandexTrack = ({ url }: { url: string }) => {
  const match = url.match(/album\/(\d+)\/track\/(\d+)/);

  if (match) {
    const [, album, track] = match;
    return (
      <iframe
        title="Favorite track on Yandex Music"
        src={`https://music.yandex.ru/iframe/album/${album}/track/${track}`}
        className="h-[180px] w-full rounded-md border-0"
        allow="autoplay; clipboard-write"
        loading="lazy"
      />
    );
  }

  return (
    <a
      href="https://music.yandex.ru/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-3 rounded-md border border-border bg-muted/40 px-3 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <span>Track coming soon · Open Yandex Music</span>
      <ArrowUpRight className="size-4 shrink-0" />
    </a>
  );
};

export default YandexTrack;
