import Link from "next/link";
import { HeroTiles } from "./HeroTiles";
import { bookCall, hero } from "@/content/home";

export function HomeHero() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(112deg, #0b0b0a 0%, #0b0b0a 38%, #2e1407 62%, #7a3d12 84%, #c8892e 100%)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-12 lg:gap-12 lg:py-32">
        <div className="lg:col-span-6">
          <div>
            <p className="eyebrow text-sand">{hero.eyebrow}</p>
            <h1 className="mt-6 font-sans text-[clamp(2.5rem,5.6vw,5rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              {hero.title}
            </h1>
            <p className="mt-8 max-w-xl font-serif text-xl font-light leading-snug text-cream/90 md:text-2xl">
              {hero.sub}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={bookCall.href}
                className="bg-cream px-7 py-4 font-sans text-sm font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-sand"
              >
                {bookCall.label}
              </Link>
              <Link
                href={hero.secondary.href}
                className="border border-cream/40 px-7 py-4 font-sans text-sm font-bold uppercase tracking-[0.14em] transition-colors hover:border-cream"
              >
                {hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div>
            <HeroTiles />
          </div>
        </div>
      </div>
    </section>
  );
}
