import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { ProblemSection, SolutionSection } from "@/components/landing/ProblemSolution";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Benefits, Gamification, ClassCoverage } from "@/components/landing/Sections";
import { EarlyAccess } from "@/components/landing/EarlyAccess";
import { WhatsAppCTA, FAQ, Footer } from "@/components/landing/FooterFAQ";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <HowItWorks />
        <Benefits />
        <Gamification />
        <ClassCoverage />
        <EarlyAccess />
        <WhatsAppCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
