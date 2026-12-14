import { HomeHero } from "@/components/home/HomeHero";
import { WhyGrid } from "@/components/home/WhyGrid";
import { Process } from "@/components/home/Process";
import { MidCta } from "@/components/home/MidCta";
import { Engagement } from "@/components/home/Engagement";
import { CapabilityCards } from "@/components/home/CapabilityCards";
import { Audience } from "@/components/home/Audience";
import { Platforms } from "@/components/home/Platforms";
import { Commitments } from "@/components/home/Commitments";
import { RegionTicker } from "@/components/home/RegionTicker";
import { Faq } from "@/components/home/Faq";
import { ClosingContact } from "@/components/home/ClosingContact";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhyGrid />
      <Process />
      <MidCta />
      <Engagement />
      <CapabilityCards />
      <Audience />
      <Platforms />
      <Commitments />
      <RegionTicker />
      <Faq />
      <ClosingContact />
    </>
  );
}
