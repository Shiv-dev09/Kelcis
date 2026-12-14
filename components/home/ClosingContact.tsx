import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { closing } from "@/content/home";
import { company } from "@/content/site";

export function ClosingContact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-oat/40">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow text-bronze">{closing.eyebrow}</p>
          <h2 className="mt-5 max-w-xl font-sans text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.02em]">
            {closing.title}
          </h2>
          <p className="mt-6 font-serif text-xl font-light text-ash md:text-2xl">
            {closing.sub}
          </p>
          <a
            href={`mailto:${company.email}`}
            className="mt-10 inline-block font-serif text-xl font-light underline decoration-bronze underline-offset-4 transition-colors hover:text-bronze"
          >
            {company.email}
          </a>
        </Reveal>
        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
