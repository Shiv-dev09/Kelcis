import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";
import { capabilitiesSection, capabilityCards } from "@/content/home";

export function CapabilityCards() {
  return (
    <section id="capabilities" className="scroll-mt-16 bg-oat/40">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <SectionHead {...capabilitiesSection} />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {capabilityCards.map((c, i) => (
            <Reveal
              key={c.slug}
              delay={(i % 3) * 0.05}
              className={`h-full ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
            >
              <Link
                href={`/services/${c.slug}`}
                className="group flex h-full flex-col border border-ink/10 bg-cream p-7 transition-colors hover:border-bronze md:p-8"
              >
                <span className="font-sans text-sm font-bold text-bronze">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-sans text-2xl font-bold leading-tight tracking-[-0.01em]">
                  {c.title}
                </h3>
                <p className="mt-3 font-serif text-lg font-light leading-snug text-ash">
                  {c.body}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2 pt-1">
                  {c.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-oat px-3 py-1 text-xs font-medium text-ash"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
