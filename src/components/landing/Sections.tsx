import { Gamepad2, Layers, Gift, Smile, Eye, IndianRupee, Calendar, BookOpen, Award, Flame, Star, Map, Target, Medal } from "lucide-react";

export const Benefits = () => {
  const students = [
    { icon: Gamepad2, text: "Fun Math activities" },
    { icon: Layers, text: "Level-based learning" },
    { icon: Gift, text: "Rewards and streaks" },
    { icon: Smile, text: "Less fear, more confidence" },
  ];
  const parents = [
    { icon: Eye, text: "Simple progress visibility" },
    { icon: IndianRupee, text: "Affordable learning support" },
    { icon: Calendar, text: "Easy daily routine" },
    { icon: BookOpen, text: "Suitable for Classes 1–10" },
  ];

  return (
    <section id="benefits" className="py-16 md:py-24 bg-primary-soft/40">
      <div className="container-px max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Built for Students. Designed for Parents.</h2>
          <p className="text-muted-foreground text-lg">An app that excites kids — and gives parents peace of mind.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card rounded-3xl p-7 md:p-9 shadow-card border-t-4 border-secondary">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-secondary-gradient flex items-center justify-center">
                <Smile className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary">For Students</h3>
            </div>
            <ul className="space-y-3">
              {students.map((b) => (
                <li key={b.text} className="flex items-center gap-3 bg-secondary-soft/50 rounded-xl p-3">
                  <div className="h-9 w-9 rounded-lg bg-card flex items-center justify-center shadow-soft">
                    <b.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <span className="font-semibold text-foreground">{b.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card rounded-3xl p-7 md:p-9 shadow-card border-t-4 border-accent">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-primary-gradient flex items-center justify-center">
                <Eye className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary">For Parents</h3>
            </div>
            <ul className="space-y-3">
              {parents.map((b) => (
                <li key={b.text} className="flex items-center gap-3 bg-accent-soft/50 rounded-xl p-3">
                  <div className="h-9 w-9 rounded-lg bg-card flex items-center justify-center shadow-soft">
                    <b.icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className="font-semibold text-foreground">{b.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Gamification = () => {
  const items = [
    { icon: Layers, label: "Levels", color: "bg-primary text-primary-foreground" },
    { icon: Medal, label: "Badges", color: "bg-secondary text-primary" },
    { icon: Flame, label: "Streaks", color: "bg-success text-success-foreground" },
    { icon: Star, label: "Stars", color: "bg-accent text-accent-foreground" },
    { icon: Target, label: "Challenges", color: "bg-primary text-primary-foreground" },
    { icon: Map, label: "Progress Map", color: "bg-secondary text-primary" },
  ];
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 h-64 w-64 -translate-y-1/2 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute top-10 right-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="container-px max-w-7xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Kids Come Back Daily</h2>
          <p className="text-muted-foreground text-lg">Gamified features that make learning feel like play.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((it, i) => (
            <div key={it.label} className="group bg-card rounded-3xl p-6 shadow-soft hover:shadow-card transition-all hover:-translate-y-2 duration-300 text-center animate-pop-in" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className={`mx-auto h-16 w-16 rounded-2xl ${it.color} flex items-center justify-center mb-3 group-hover:rotate-6 transition-transform`}>
                <it.icon className="h-8 w-8" />
              </div>
              <p className="font-bold text-foreground">{it.label}</p>
            </div>
          ))}
        </div>
        <div className="hidden">{Award.toString()}{Gift.toString()}</div>
      </div>
    </section>
  );
};

export const ClassCoverage = () => {
  const classes = Array.from({ length: 10 }, (_, i) => i + 1);
  return (
    <section className="py-16 md:py-24 bg-primary-soft/40">
      <div className="container-px max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Math Learning for Classes 1–10</h2>
          <p className="text-muted-foreground text-lg">Class-wise learning paths tailored to your child's level.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {classes.map((c, i) => (
            <div
              key={c}
              className="group bg-card rounded-2xl p-5 shadow-soft hover:shadow-card transition-all hover:-translate-y-1 duration-300 text-center cursor-pointer border-2 border-transparent hover:border-secondary animate-pop-in"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Class</p>
              <p className="text-3xl font-bold text-primary group-hover:text-accent transition-colors">{c}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
