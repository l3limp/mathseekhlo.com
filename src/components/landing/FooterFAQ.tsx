import { MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import logo from "@/assets/logo.png";
import { WHATSAPP_NUMBER_DISPLAY, WHATSAPP_NUMBER_LINK } from "@/lib/leads";
import { WhatsAppButton } from "./WhatsAppButton";

const faqs = [
  { q: "Which classes is Maths Seekhlo for?", a: "Maths Seekhlo is being built for students from Classes 1-10." },
  { q: "Is the app launched?", a: "The app is launching soon. Parents can join early access to get updates first." },
  { q: "Is it suitable for Indian students?", a: "Yes. Maths Seekhlo is designed for Indian students and parents, with simple, class-wise Math learning." },
  { q: "How does gamified learning help?", a: "Gamified learning makes Math feel more engaging by using levels, rewards, streaks, and short activities." },
  { q: "Will parents be able to track progress?", a: "Progress visibility is part of the planned experience so parents can understand how their child is learning." },
];

export const WhatsAppCTA = () => (
  <section className="bg-background py-16 md:py-24">
    <div className="container-px mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-success/20 bg-success-soft p-8 md:p-12">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-success/10 blur-3xl" />
        <div className="relative grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-success shadow-card md:h-20 md:w-20">
            <MessageCircle className="h-8 w-8 text-success-foreground md:h-10 md:w-10" />
          </div>
          <div>
            <h2 className="mb-2 text-2xl font-bold text-primary md:text-3xl">Have Questions?</h2>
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
  <section className="bg-primary-soft/40 py-16 md:py-24">
    <div className="container-px mx-auto max-w-3xl">
      <div className="mb-10 text-center">
        <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Frequently Asked Questions</h2>
        <p className="text-lg text-muted-foreground">Everything parents want to know.</p>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="rounded-2xl border-none bg-card px-5 shadow-soft">
            <AccordionTrigger className="py-5 text-left font-bold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="bg-primary pb-8 pt-14 text-primary-foreground">
    <div className="container-px mx-auto max-w-7xl">
      <div className="mb-10 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <img src={logo} alt="Maths Seekhlo logo" className="h-12 w-auto rounded-xl bg-card p-1" />
            <span className="text-xl font-bold">Maths Seekhlo</span>
          </div>
          <p className="max-w-md leading-relaxed opacity-80">
            A fun, gamified Math learning app for Classes 1-10. Helping Indian children build daily maths habits and confidence.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-bold">Quick Links</h4>
          <ul className="space-y-2 opacity-80">
            <li>
              <a href="#home" className="transition-colors hover:text-secondary">
                Home
              </a>
            </li>
            <li>
              <a href="#early-access" className="transition-colors hover:text-secondary">
                Early Access
              </a>
            </li>
            <li>
              <a href="#contact" className="transition-colors hover:text-secondary">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div id="contact">
          <h4 className="mb-4 font-bold">Contact</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_LINK}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-secondary"
              >
                WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
              </a>
            </li>
            <li>Email: founders@mathsseekhlo.in</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 pt-6 text-center text-sm opacity-70">© 2026 Maths Seekhlo. All rights reserved.</div>
    </div>
  </footer>
);
