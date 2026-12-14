/** Four abstract UI tiles, drawn in CSS. Illustrative only: no real data. */

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex aspect-[5/4] flex-col rounded-md border border-cream/15 bg-cream/[0.06] p-4 md:p-5">
      <p className="eyebrow text-sand">{label}</p>
      <div className="mt-4 flex flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

const queue = [
  { w: "w-3/4", s: "New", c: "bg-bronze" },
  { w: "w-2/3", s: "Open", c: "bg-sand" },
  { w: "w-4/5", s: "Open", c: "bg-sand" },
  { w: "w-1/2", s: "Waiting", c: "bg-cream/40" },
];

const bars = [38, 56, 44, 70, 52, 80, 64];

export function HeroTiles() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 md:gap-4" aria-hidden="true">
        <Tile label="Ticket queue">
          <div className="space-y-3">
            {queue.map((row, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${row.c}`} />
                <span className={`h-1.5 rounded-full bg-cream/25 ${row.w}`} />
                <span className="ml-auto text-[9px] font-semibold uppercase tracking-wider text-sand">
                  {row.s}
                </span>
              </div>
            ))}
          </div>
        </Tile>

        <Tile label="WhatsApp to ticket">
          <div className="flex items-center gap-2">
            <div className="flex-1 space-y-1.5 rounded-lg rounded-bl-none bg-cream/15 p-2.5">
              <span className="block h-1.5 w-full rounded-full bg-cream/40" />
              <span className="block h-1.5 w-2/3 rounded-full bg-cream/40" />
            </div>
            <svg viewBox="0 0 24 8" className="w-5 shrink-0 text-sand" fill="none">
              <path d="M0 4h22M18 1l4 3-4 3" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <div className="flex-1 space-y-1.5 rounded-md bg-cream p-2.5">
              <span className="block h-1.5 w-1/2 rounded-full bg-bronze" />
              <span className="block h-1.5 w-full rounded-full bg-ink/20" />
              <span className="block h-1.5 w-3/4 rounded-full bg-ink/20" />
            </div>
          </div>
        </Tile>

        <Tile label="SLA timer">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0 -rotate-90 md:h-20 md:w-20">
              <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeWidth="5" className="text-cream/20" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#a9783f"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="163"
                strokeDashoffset="57"
              />
            </svg>
            <div>
              <p className="font-sans text-lg font-bold leading-none">SLA</p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-sand">
                On track
              </p>
            </div>
          </div>
        </Tile>

        <Tile label="Dashboard">
          <div className="flex h-full items-end gap-1.5 border-b border-cream/20 pb-px">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${i === bars.length - 2 ? "bg-bronze" : "bg-sand/60"}`}
              />
            ))}
          </div>
        </Tile>
      </div>
    </div>
  );
}
