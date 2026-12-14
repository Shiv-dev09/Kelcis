import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import { audience, audienceSection } from "@/content/home";

export function Audience() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <SectionHead {...audienceSection} />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {audience.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05} className="h-full">
              <article className="h-full border border-oat p-7 md:p-8">
                <span aria-hidden="true" className="block h-px w-10 bg-bronze" />
                <h3 className="mt-6 font-sans text-2xl font-bold tracking-[-0.01em]">
                  {a.title}
                </h3>
                <p className="mt-3 font-serif text-lg font-light leading-snug text-ash">
                  {a.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
