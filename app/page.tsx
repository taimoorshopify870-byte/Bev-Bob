import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoriesStrip from "@/components/CategoriesStrip";
import Products from "@/components/Products";
import WhoItsFor from "@/components/WhoItsFor";
import PriceComparison from "@/components/PriceComparison";
import MoodSection from "@/components/MoodSection";
import AboutSection from "@/components/AboutSection";
import Bundle from "@/components/Bundle";
import ClientsSection from "@/components/ClientsSection";
import HygieneSection from "@/components/HygieneSection";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import HomeCorporate from "@/components/HomeCorporate";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden bg-white">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 w-full pt-[84px]">
        <Hero />
        <CategoriesStrip />
        <Products />
        <WhoItsFor />
        <PriceComparison />
        <MoodSection />
        <AboutSection />
        <Bundle />
        <ClientsSection />
        <HygieneSection />
        <FAQ />
        <Blog />
        <HomeCorporate />
      </main>
      <Footer />
    </div>
  );
}
