const WEEKS = 24;

interface Day {
  date: string;
  count: number;
  level: number;
}

const SHADES = [
  "bg-muted",
  "bg-foreground/25",
  "bg-foreground/45",
  "bg-foreground/70",
  "bg-foreground",
];

// Public mirror of the GitHub contribution calendar (no token needed)
async function getDays(username: string): Promise<Day[]> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return [];
    const data: { contributions?: Day[] } = await res.json();
    return data.contributions ?? [];
  } catch {
    return [];
  }
}

const ActivityHeatmap = async ({ username }: { username: string }) => {
  const all = await getDays(username);
  // Columns are weeks starting on Sunday, ending with the current week
  const extra = all.length
    ? new Date(all[all.length - 1].date).getUTCDay() + 1
    : 0;
  const days = all.slice(-((WEEKS - 1) * 7 + extra));
  const total = days.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="flex flex-1 flex-col justify-center gap-3">
      {days.length > 0 ? (
        <>
          <div
            className="grid grid-flow-col grid-rows-7 gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
          >
            {days.map((d) => (
              <div
                key={d.date}
                title={`${d.count} contributions on ${d.date}`}
                className={`aspect-square rounded-[2px] ${SHADES[d.level] ?? SHADES[0]}`}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Activity is unavailable right now.
        </p>
      )}
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
        {days.length > 0 && (
          <span>
            {total} contributions in {WEEKS} weeks
          </span>
        )}
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:text-foreground hover:underline"
        >
          github.com/{username}
        </a>
      </div>
    </div>
  );
};

export default ActivityHeatmap;
