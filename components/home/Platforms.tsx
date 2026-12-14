import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import { platforms, platformsSection } from "@/content/home";

export function Platforms() {
  return (
    <section className="border-t border-oat bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-28">
        <SectionHead
          eyebrow={platformsSection.eyebrow}
          title={platformsSection.title}
        />
        <Reveal>
          <ul className="mt-14 grid grid-cols-2 gap-px border border-oat bg-oat md:grid-cols-4">
            {platforms.map((p) => (
              <li
                key={p}
                className="bg-cream px-6 py-8 font-serif text-xl font-light md:py-10 md:text-2xl"
              >
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm text-ash">
            {platformsSection.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
