import { FeaturedArticles } from "@/components/FeaturedArticles";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LatestPosts } from "@/components/LatestPosts";
import { Navbar } from "@/components/Navbar";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ResourcesSection } from "@/components/ResourcesSection";
import { ToolsSection } from "@/components/ToolsSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050713] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.20),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(99,102,241,0.22),transparent_30%),linear-gradient(135deg,#050713_0%,#08111f_45%,#050713_100%)]" />
      <div className="fixed inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:48px_48px]" />

      <Navbar />
      <HeroSection />
      <FeaturedArticles />
      <LatestPosts />
      <ToolsSection />
      <ResourcesSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
