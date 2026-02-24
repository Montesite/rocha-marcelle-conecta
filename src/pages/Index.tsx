import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScrollingBanner from "@/components/ScrollingBanner";
import About from "@/components/About";
import StatsCounter from "@/components/StatsCounter";
import Services from "@/components/Services";
import Plans from "@/components/Plans";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ScrollingBanner />
        <About />
        <StatsCounter />
        <Services />
        <Plans />
        <Contact />
      </main>
      <WhatsAppButton />
    </div>
  );
};

export default Index;
