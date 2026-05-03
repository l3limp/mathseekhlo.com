import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Sparkles } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Enter a valid phone number"),
  childClass: z.string().min(1, "Please select your child's class"),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  challenge: z.string().trim().min(3, "Please share the challenge").max(500),
  language: z.string().min(1, "Please select a language"),
});

export const EarlyAccess = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", childClass: "", city: "", challenge: "", language: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="early-access" className="py-16 md:py-24 bg-primary-gradient relative overflow-hidden">
      <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-accent/30 blur-3xl" />

      <div className="container-px max-w-3xl mx-auto relative">
        <div className="text-center mb-10 text-primary-foreground">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-5 border border-white/20">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-xs font-bold uppercase tracking-wider">Free · Limited Spots</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Be Among the First Parents to Try Maths Seekhlo</h2>
          <p className="text-base md:text-lg opacity-90">We're launching soon. Join the early access list and get updates when the app is ready.</p>
        </div>

        <div className="bg-card rounded-3xl shadow-glow p-6 md:p-10">
          {submitted ? (
            <div className="text-center py-8 animate-pop-in">
              <div className="mx-auto h-20 w-20 rounded-full bg-success-soft flex items-center justify-center mb-5">
                <CheckCircle2 className="h-10 w-10 text-success" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Thank you!</h3>
              <p className="text-muted-foreground text-lg">We'll contact you soon with early access updates.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1">
                <Label htmlFor="name" className="font-semibold text-foreground mb-1.5 block">Parent name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" maxLength={100} className="h-11 rounded-xl" />
              </div>
              <div className="sm:col-span-1">
                <Label htmlFor="phone" className="font-semibold text-foreground mb-1.5 block">Phone number</Label>
                <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98XXXXXXXX" maxLength={15} className="h-11 rounded-xl" />
              </div>
              <div>
                <Label className="font-semibold text-foreground mb-1.5 block">Child's class</Label>
                <Select value={form.childClass} onValueChange={(v) => setForm({ ...form, childClass: v })}>
                  <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Select class" /></SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((c) => (
                      <SelectItem key={c} value={`Class ${c}`}>Class {c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="city" className="font-semibold text-foreground mb-1.5 block">City</Label>
                <Input id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Lucknow" maxLength={100} className="h-11 rounded-xl" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="challenge" className="font-semibold text-foreground mb-1.5 block">Biggest maths challenge</Label>
                <Textarea id="challenge" value={form.challenge} onChange={(e) => setForm({ ...form, challenge: e.target.value })} placeholder="e.g. My child gets confused with fractions" maxLength={500} className="rounded-xl min-h-[90px]" />
              </div>
              <div className="sm:col-span-2">
                <Label className="font-semibold text-foreground mb-1.5 block">Preferred language</Label>
                <Select value={form.language} onValueChange={(v) => setForm({ ...form, language: v })}>
                  <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Choose a language" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                    <SelectItem value="Hinglish">Hinglish</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2 mt-2">
                <Button type="submit" variant="cta" size="xl" className="w-full">
                  Join Early Access
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-3">We respect your privacy. No spam, ever.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
