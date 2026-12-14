import { region } from "@/content/home";

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      className={`flex shrink-0 items-center ${hidden ? "ticker-dupe" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {region.countries.map((c) => (
        <li key={c} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-sans text-[clamp(2rem,5vw,4rem)] font-bold tracking-[-0.02em] md:px-12">
            {c}
          </span>
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-bronze" />
        </li>
      ))}
    </ul>
  );
}

export function RegionTicker() {
  return (
    <section
      aria-label={region.eyebrow}
      className="overflow-hidden border-y border-oat bg-cream py-10 md:py-14"
    >
      <p className="eyebrow mb-6 px-6 text-bronze md:px-12">{region.eyebrow}</p>
      <div className="ticker-track">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
