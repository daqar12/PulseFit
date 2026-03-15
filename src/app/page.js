import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import NutritionSection from "@/components/NutritionSection";
import YogaSection from "@/components/YogaSection";
import EventsSection from "@/components/EventsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <Hero />
      <WhySection />
      <NutritionSection />
      <YogaSection />
      <EventsSection />
      <Footer />
    </main>
  );
}
