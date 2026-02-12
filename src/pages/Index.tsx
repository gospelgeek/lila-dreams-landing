import HeroSection from "@/components/HeroSection";
import ParentsWords from "@/components/ParentsWords";
import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ParentsWords />
      <Countdown />
      <Gallery />
      <Footer />
    </main>
  );
};

export default Index;
