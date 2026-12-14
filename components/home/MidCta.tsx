import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLong } from "@/components/ui/ArrowLong";
import { bookCall, midCta } from "@/content/home";

export function MidCta() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(112deg, #0b0b0a 0%, #0b0b0a 50%, #2e1407 78%, #7a3d12 100%)",
        }}
      />
      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between gap-10 px-6 py-20 md:flex-row md:items-end md:px-12 md:py-28">
        <Reveal>
          <h2 className="font-sans text-[clamp(2.25rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.02em]">
            {midCta.title}
          </h2>
          <p className="mt-5 font-serif text-xl font-light text-cream/90 md:text-2xl">
            {midCta.sub}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <Link
            href={bookCall.href}
            className="link-arrow font-sans text-lg font-bold md:text-xl"
          >
            {bookCall.label}
            <ArrowLong className="w-14" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
