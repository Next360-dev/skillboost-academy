import HeroAbout from "@/components/about/hero-about";
import Mission from "@/components/about/mission";
import LearningGrid from "@/components/about/learning-grid";
import Statistics from "@/components/about/statistics";
import VideoSection from "@/components/about/vIdeo-section";
import FAQ from "@/components/about/faq";
import CTASection from "@/components/about/cta";
import ReviewsCarousel from "@/components/common/review-carousel";

export default function PremiumDarkModeEdTechAboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroAbout />

      <div className="space-y-32 pb-32">
        <Mission />

        <LearningGrid />

        <Statistics />

        <VideoSection />

        <FAQ />

        <ReviewsCarousel />

        <CTASection />
      </div>
    </div>
  );
}
