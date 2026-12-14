import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import {
  flowStages,
  trackerStages,
  whyCards,
  whySection,
} from "@/content/home";

function Tracker() {
  return (
    <ol className="mt-8 flex items-start" aria-label="Project stages">
      {trackerStages.map((stage, i) => (
        <li key={stage} className="relative flex-1 text-center">
          {i < trackerStages.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute left-1/2 top-[5px] h-px w-full ${i < 2 ? "bg-bronze" : "bg-oat"}`}
            />
          )}
          <span
            aria-hidden="true"
            className={`relative mx-auto block h-[11px] w-[11px] rounded-full border ${
              i < 3 ? "border-bronze bg-bronze" : "border-ash/50 bg-cream"
            }`}
          />
          <span className="mt-2 block text-[10px] font-medium leading-tight text-ash">
            {stage}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Flow() {
  return (
    <ol className="mt-8 flex flex-wrap items-center gap-1.5" aria-label="Enquiry flow">
      {flowStages.map((stage, i) => (
        <li key={stage} className="flex items-center gap-1.5">
          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
              i === flowStages.length - 1
                ? "border-ink bg-ink text-cream"
                : "border-oat text-ink"
            }`}
          >
            {stage}
          </span>
          {i < flowStages.length - 1 && (
            <svg viewBox="0 0 16 8" className="w-3 text-ash" fill="none" aria-hidden="true">
              <path d="M0 4h14M11 1l3 3-3 3" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

export function WhyGrid() {
  return (
    <section id="why-kelcis" className="scroll-mt-16 bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <SectionHead {...whySection} />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyCards.map((card, i) => (
            <Reveal key={card.label} delay={(i % 3) * 0.05} className="h-full">
              <article className="flex h-full flex-col border border-oat p-7 md:p-8">
                <p className="eyebrow text-bronze">{card.label}</p>
                <h3 className="mt-5 font-sans text-xl font-bold leading-tight tracking-[-0.01em] md:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-3 font-serif text-lg font-light leading-snug text-ash">
                  {card.body}
                </p>
                {"visual" in card && card.visual === "tracker" && <Tracker />}
                {"visual" in card && card.visual === "flow" && <Flow />}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
