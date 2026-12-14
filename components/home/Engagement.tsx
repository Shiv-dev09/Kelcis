import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLong } from "@/components/ui/ArrowLong";
import { SectionHead } from "./SectionHead";
import { engagementModels, engagementSection } from "@/content/home";

export function Engagement() {
  return (
    <section id="engagement" className="scroll-mt-16 bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <SectionHead {...engagementSection} />
        <div className="mt-14 grid gap-4 md:grid-cols-3 md:items-stretch">
          {engagementModels.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.05} className="h-full">
              <article
                className={`flex h-full min-h-[22rem] flex-col p-8 md:p-10 ${
                  m.featured
                    ? "bg-ink text-cream"
                    : "border border-oat"
                }`}
              >
                <p className={`eyebrow ${m.featured ? "text-sand" : "text-bronze"}`}>
                  {m.label}
                </p>
                <h3 className="mt-6 font-sans text-2xl font-bold leading-tight tracking-[-0.01em] md:text-3xl">
                  {m.title}
                </h3>
                <p
                  className={`mt-4 font-serif text-lg font-light leading-snug ${
                    m.featured ? "text-cream/85" : "text-ash"
                  }`}
                >
                  {m.body}
                </p>
                <Link
                  href="/#contact"
                  className="link-arrow mt-auto pt-10 font-sans text-sm font-bold uppercase tracking-[0.14em]"
                >
                  Talk to us
                  <ArrowLong className="w-10" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
