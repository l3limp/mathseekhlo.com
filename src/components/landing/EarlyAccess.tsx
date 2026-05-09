import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitLead } from "@/lib/leads";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,16}$/, "Enter a valid phone number"),
  childClass: z.string().min(1, "Please select your child's class"),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  challenge: z.string().trim().min(3, "Please share the challenge").max(500),
  language: z.string().min(1, "Please select a language"),
});

const emptyForm = {
  name: "",
  phone: "",
  childClass: "",
  city: "",
  challenge: "",
  language: "",
};

export const EarlyAccess = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    try {
      setIsSubmitting(true);
      await submitLead(result.data);
      setSubmitted(true);
      setForm(emptyForm);
      toast.success("You're on the early access list.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong while saving your details.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="early-access" className="relative overflow-hidden bg-primary-gradient py-16 md:py-24">
      <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-accent/30 blur-3xl" />

      <div className="container-px relative mx-auto max-w-3xl">
        <div className="mb-10 text-center text-primary-foreground">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 backdrop-blur">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-xs font-bold uppercase tracking-wider">Free · Limited Spots</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Be Among the First Parents to Try Maths Seekhlo</h2>
          <p className="text-base opacity-90 md:text-lg">
            We're launching soon. Join the early access list and get updates when the app is ready.
          </p>
        </div>

        <div className="rounded-3xl bg-card p-6 shadow-glow md:p-10">
          {submitted ? (
            <div className="animate-pop-in py-8 text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success-soft">
                <CheckCircle2 className="h-10 w-10 text-success" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-primary">Thank you!</h3>
              <p className="text-lg text-muted-foreground">We'll contact you soon with early access updates.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name" className="mb-1.5 block font-semibold text-foreground">
                  Parent name
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  maxLength={100}
                  className="h-11 rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="mb-1.5 block font-semibold text-foreground">
                  Phone number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  maxLength={16}
                  className="h-11 rounded-xl"
                />
              </div>

              <div>
                <Label className="mb-1.5 block font-semibold text-foreground">Child's class</Label>
                <Select value={form.childClass} onValueChange={(value) => setForm({ ...form, childClass: value })}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((schoolClass) => (
                      <SelectItem key={schoolClass} value={`Class ${schoolClass}`}>
                        Class {schoolClass}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="city" className="mb-1.5 block font-semibold text-foreground">
                  City
                </Label>
                <Input
                  id="city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="e.g. Lucknow"
                  maxLength={100}
                  className="h-11 rounded-xl"
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="challenge" className="mb-1.5 block font-semibold text-foreground">
                  Biggest maths challenge
                </Label>
                <Textarea
                  id="challenge"
                  value={form.challenge}
                  onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                  placeholder="e.g. My child gets confused with fractions"
                  maxLength={500}
                  className="min-h-[90px] rounded-xl"
                />
              </div>

              <div className="sm:col-span-2">
                <Label className="mb-1.5 block font-semibold text-foreground">Preferred language</Label>
                <Select value={form.language} onValueChange={(value) => setForm({ ...form, language: value })}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Choose a language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                    <SelectItem value="Hinglish">Hinglish</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-2 sm:col-span-2">
                <Button type="submit" variant="cta" size="xl" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Saving your details..." : "Join Early Access"}
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">We respect your privacy. No spam, ever.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
