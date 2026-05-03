import { Button } from "@/components/ui/button";
import { AppMockup } from "./AppMockup";
import { WhatsAppButton } from "./WhatsAppButton";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="relative bg-hero-gradient overflow-hidden">
      {/* decorative shapes */}
      <div className="absolute top-20 left-10 h-32 w-32 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />

      <div className="container-px max-w-7xl mx-auto py-12 md:py-20 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left animate-pop-in">
            <div className="inline-flex items-center gap-2 bg-secondary-soft text-foreground rounded-full px-4 py-1.5 mb-6 border border-secondary/40">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-xs font-bold uppercase tracking-wider">Launching Soon · Early Access Open</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.1] mb-5">
              Make Your Child <span className="text-accent">Love Math</span>, One Level at a Time
            </h1>

            <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Maths Seekhlo is a fun, gamified Math learning app for Classes 1–10 that helps children build daily maths habits, improve confidence, and enjoy learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button variant="hero" size="xl" asChild>
                <a href="#early-access">Join Early Access</a>
              </Button>
              <WhatsAppButton size="xl" />
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="font-semibold">100% Free Early Access</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-semibold">Classes 1–10</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <AppMockup />
          </div>
        </div>
      </div>
    </section>
  );
};
