import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import { processSection, processSteps } from "@/content/home";

export function Process() {
  return (
    <section id="how-we-work" className="scroll-mt-16 bg-oat/40">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead {...processSection} />
        </div>
        <ol className="lg:col-span-7">
          {processSteps.map((step) => (
            <li key={step.number} className="border-t border-ink/15 last:border-b">
              <Reveal>
                <div className="grid grid-cols-[3.5rem_1fr] gap-4 py-7 md:grid-cols-[5rem_12rem_1fr] md:items-baseline md:gap-6">
                  <span className="font-sans text-sm font-bold text-bronze">
                    {step.number}
                  </span>
                  <h3 className="font-sans text-2xl font-bold tracking-[-0.01em]">
                    {step.title}
                  </h3>
                  <p className="col-start-2 font-serif text-lg font-light leading-snug text-ash md:col-start-auto">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
