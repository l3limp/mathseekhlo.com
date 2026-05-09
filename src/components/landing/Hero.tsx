import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppMockup } from "./AppMockup";
import { WhatsAppButton } from "./WhatsAppButton";

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-gradient">
      <div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />

      <div className="container-px relative mx-auto max-w-7xl py-12 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-pop-in text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary-soft px-4 py-1.5 text-foreground">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-xs font-bold uppercase tracking-wider">Launching Soon · Early Access Open</span>
            </div>

            <h1 className="mb-5 text-4xl font-bold leading-[1.1] text-primary sm:text-5xl lg:text-6xl">
              Make Your Child <span className="text-accent">Love Math</span>, One Level at a Time
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg lg:mx-0">
              Maths Seekhlo is a fun, gamified Math learning app for Classes 1-10 that helps children build daily maths habits,
              improve confidence, and enjoy learning.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button variant="hero" size="xl" asChild>
                <a href="#early-access">Join Early Access</a>
              </Button>
              <WhatsAppButton size="xl" />
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 animate-pulse rounded-full bg-success" />
                <span className="font-semibold">100% Free Early Access</span>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-semibold">Classes 1-10</span>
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
