import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { WhatsAppButton } from "./WhatsAppButton";
import { MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const faqs = [
  { q: "Which classes is Maths Seekhlo for?", a: "Maths Seekhlo is being built for students from Classes 1–10." },
  { q: "Is the app launched?", a: "The app is launching soon. Parents can join early access to get updates first." },
  { q: "Is it suitable for Indian students?", a: "Yes. Maths Seekhlo is designed for Indian students and parents, with simple, class-wise Math learning." },
  { q: "How does gamified learning help?", a: "Gamified learning makes Math feel more engaging by using levels, rewards, streaks, and short activities." },
  { q: "Will parents be able to track progress?", a: "Progress visibility is part of the planned experience so parents can understand how their child is learning." },
];

export const WhatsAppCTA = () => (
  <section className="py-16 md:py-24 bg-background">
    <div className="container-px max-w-4xl mx-auto">
      <div className="bg-success-soft rounded-[2rem] p-8 md:p-12 border-2 border-success/20 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-success/10 blur-3xl" />
        <div className="grid md:grid-cols-[auto_1fr_auto] items-center gap-6 relative">
          <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-success flex items-center justify-center shadow-card">
            <MessageCircle className="h-8 w-8 md:h-10 md:w-10 text-success-foreground" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">Have Questions?</h2>
            <p className="text-muted-foreground">
              Message us on WhatsApp and tell us your child's class. We'll help you understand how Maths Seekhlo can help.
            </p>
          </div>
          <div className="flex md:justify-end">
            <WhatsAppButton size="lg">Message on WhatsApp</WhatsAppButton>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const FAQ = () => (
  <section className="py-16 md:py-24 bg-primary-soft/40">
    <div className="container-px max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
        <p className="text-muted-foreground text-lg">Everything parents want to know.</p>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="bg-card rounded-2xl shadow-soft border-none px-5"
          >
            <AccordionTrigger className="font-bold text-foreground text-left hover:no-underline py-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground pt-14 pb-8">
    <div className="container-px max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-10 mb-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Maths Seekhlo logo" className="h-12 w-auto bg-card rounded-xl p-1" />
            <span className="font-bold text-xl">Maths Seekhlo</span>
          </div>
          <p className="opacity-80 max-w-md leading-relaxed">
            A fun, gamified Math learning app for Classes 1–10. Helping Indian children build daily maths habits and confidence.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 opacity-80">
            <li><a href="#home" className="hover:text-secondary transition-colors">Home</a></li>
            <li><a href="#early-access" className="hover:text-secondary transition-colors">Early Access</a></li>
            <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
          </ul>
        </div>
        <div id="contact">
          <h4 className="font-bold mb-4">Contact</h4>
          <ul className="space-y-2 opacity-80 text-sm">
            <li>WhatsApp: +91 99999 99999</li>
            <li>Email: hello@mathsseekhlo.in</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 pt-6 text-center text-sm opacity-70">
        © 2026 Maths Seekhlo. All rights reserved.
      </div>
    </div>
  </footer>
);
