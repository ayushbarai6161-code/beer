import CarlsbergCanvas from "@/components/CarlsbergCanvas";
import StatsSection from "@/components/StatsSection";
import CraftSection from "@/components/CraftSection";
import TimelineSection from "@/components/TimelineSection";
import FooterCTA from "@/components/FooterCTA";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#004B23]">
      {/* Scroll Canvas Hero Section (Canvas + Sticky container + Text overlays) */}
      <CarlsbergCanvas />

      {/* Story & Stats Section */}
      <StatsSection />

      {/* Ingredients & Craft detail Section */}
      <CraftSection />

      {/* Brand History Timeline Section */}
      <TimelineSection />

      {/* Footer Call-to-action & Group footer */}
      <FooterCTA />
    </main>
  );
}
