import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import { faq, faqSection } from "@/content/home";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-cream">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead {...faqSection} />
        </div>
        <Reveal className="lg:col-span-7">
          <div className="border-b border-ink/15">
            {faq.map((item) => (
              <details key={item.q} className="group border-t border-ink/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-sans text-lg font-bold tracking-[-0.01em] marker:hidden [&::-webkit-details-marker]:hidden md:text-xl">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="relative block h-3.5 w-3.5 shrink-0 text-bronze"
                  >
                    <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                    <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-200 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 font-serif text-lg font-light leading-snug text-ash">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
