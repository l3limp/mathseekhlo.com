import { Award, BookOpen, Calendar, Eye, Flame, Gamepad2, Gift, IndianRupee, Layers, Map, Medal, Smile, Star, Target } from "lucide-react";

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
    { icon: BookOpen, text: "Suitable for Classes 1-10" },
  ];

  return (
    <section id="benefits" className="bg-primary-soft/40 py-16 md:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Built for Students. Designed for Parents.</h2>
          <p className="text-lg text-muted-foreground">An app that excites kids and gives parents peace of mind.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border-t-4 border-secondary bg-card p-7 shadow-card md:p-9">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-gradient">
                <Smile className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary">For Students</h3>
            </div>
            <ul className="space-y-3">
              {students.map((benefit) => (
                <li key={benefit.text} className="flex items-center gap-3 rounded-xl bg-secondary-soft/50 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-card shadow-soft">
                    <benefit.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <span className="font-semibold text-foreground">{benefit.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-t-4 border-accent bg-card p-7 shadow-card md:p-9">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-gradient">
                <Eye className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary">For Parents</h3>
            </div>
            <ul className="space-y-3">
              {parents.map((benefit) => (
                <li key={benefit.text} className="flex items-center gap-3 rounded-xl bg-accent-soft/50 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-card shadow-soft">
                    <benefit.icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className="font-semibold text-foreground">{benefit.text}</span>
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
    <section className="relative overflow-hidden bg-background py-16 md:py-24">
      <div className="absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Why Kids Come Back Daily</h2>
          <p className="text-lg text-muted-foreground">Gamified features that make learning feel like play.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              key={item.label}
              className="group animate-pop-in rounded-3xl bg-card p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-card"
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} transition-transform group-hover:rotate-6`}>
                <item.icon className="h-8 w-8" />
              </div>
              <p className="font-bold text-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="hidden">
          {Award.toString()}
          {Gift.toString()}
        </div>
      </div>
    </section>
  );
};

export const ClassCoverage = () => {
  const classes = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <section className="bg-primary-soft/40 py-16 md:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Math Learning for Classes 1-10</h2>
          <p className="text-lg text-muted-foreground">Class-wise learning paths tailored to your child's level.</p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {classes.map((schoolClass, index) => (
            <div
              key={schoolClass}
              className="group animate-pop-in cursor-pointer rounded-2xl border-2 border-transparent bg-card p-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-card"
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Class</p>
              <p className="text-3xl font-bold text-primary transition-colors group-hover:text-accent">{schoolClass}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
