import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import { commitments, commitmentsSection } from "@/content/home";

export function Commitments() {
  return (
    <section className="bg-oat/40">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-28">
        <SectionHead {...commitmentsSection} />
        <ul className="mt-14 grid gap-x-8 gap-y-0 md:grid-cols-5">
          {commitments.map((c, i) => (
            <li key={c} className="border-t border-ink/15 pt-6 pb-8">
              <Reveal delay={i * 0.04}>
                <span aria-hidden="true" className="block h-px w-8 bg-bronze" />
                <p className="mt-5 font-sans text-lg font-bold leading-snug tracking-[-0.01em]">
                  {c}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
