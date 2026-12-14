import { Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Small caps label above a large heading. */
export function SectionHead({ eyebrow, title, tone = "light", className }: Props) {
  return (
    <Reveal className={className}>
      <p className={`eyebrow ${tone === "dark" ? "text-sand" : "text-bronze"}`}>
        {eyebrow}
      </p>
      <h2 className="mt-5 max-w-3xl text-balance font-sans text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.02em]">
        {title}
      </h2>
    </Reveal>
  );
}
