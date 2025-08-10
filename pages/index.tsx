import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import LogoStrip from "@/components/LogoStrip";
import Bottomgredient from "@/components/bottomgredient";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LogoStrip/>
        <AboutSection />
        <Bottomgredient/>
        <Footer/>


      </main>
    </>
  );
}
