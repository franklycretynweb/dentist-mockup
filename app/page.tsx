import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Treatments from "@/components/Treatments";
import PracticeInfo from "@/components/PracticeInfo";
import GreenSplit from "@/components/GreenSplit";
import HygieneShowcase from "@/components/HygieneShowcase";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import WellbeingSplit from "@/components/WellbeingSplit";
import TrustedKnowledge from "@/components/TrustedKnowledge";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-bg overflow-x-hidden">
      <Navbar />
      <Hero />
      <Treatments />
      <PracticeInfo />
      <GreenSplit />
      <HygieneShowcase />
      <Team />
      <Testimonials />
      <WellbeingSplit />
      <TrustedKnowledge />
      <Footer />
    </main>
  );
}
