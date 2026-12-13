import Hero from "@/components/Hero";
import { BuildBanner } from "@/components/KineticBanners";

export default function Home() {
  return (
    // the glow behind the hero portrait is wider than a phone screen
    <main className="overflow-x-clip">
      <Hero />
      <BuildBanner />
    </main>
  );
}
