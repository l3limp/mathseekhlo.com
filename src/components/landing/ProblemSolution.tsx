import { Frown, Swords, HelpCircle, Gamepad2, Calendar, Trophy, BarChart3, BookOpen } from "lucide-react";

export const ProblemSection = () => {
  const items = [
    { icon: Frown, title: "My child avoids maths", text: "Numbers feel scary, and your child finds excuses to skip practice." },
    { icon: Swords, title: "Homework becomes a fight", text: "Every evening turns into stress, tears, or arguments over math." },
    { icon: HelpCircle, title: "Concepts are not clear", text: "Without strong basics, every new chapter feels harder than the last." },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-px max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Does Math Feel Like a Daily Struggle?</h2>
          <p className="text-muted-foreground text-lg">You're not alone. Many parents feel the same — and it's not your child's fault.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((it) => (
            <div key={it.title} className="bg-card-gradient rounded-3xl p-7 shadow-soft hover:shadow-card transition-all border border-border/60 hover:-translate-y-1 duration-300">
              <div className="h-14 w-14 rounded-2xl bg-secondary-soft flex items-center justify-center mb-5">
                <it.icon className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{it.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SolutionSection = () => {
  const items = [
    { icon: Calendar, title: "Short Daily Lessons", text: "5–10 minute activities that fit any routine.", color: "primary" },
    { icon: Gamepad2, title: "Fun Quizzes & Games", text: "Concepts taught through play, not pressure.", color: "accent" },
    { icon: Trophy, title: "Levels & Rewards", text: "Coins, stars, and badges keep kids motivated.", color: "secondary" },
    { icon: BarChart3, title: "Progress Tracking", text: "See growth in skills and confidence over time.", color: "success" },
  ];

  return (
    <section className="py-16 md:py-24 bg-primary-soft/40">
      <div className="container-px max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Learning Feels Easier When It Feels Like a Game</h2>
          <p className="text-muted-foreground text-lg">Maths Seekhlo turns daily Math into a simple, joyful habit your child looks forward to.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <div key={it.title} className="bg-card rounded-3xl p-6 shadow-soft hover:shadow-card transition-all hover:-translate-y-1 duration-300 animate-pop-in" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className={`h-14 w-14 rounded-2xl flex items-center justify-center mb-4 ${
                it.color === "primary" ? "bg-primary-soft text-primary" :
                it.color === "accent" ? "bg-accent-soft text-accent" :
                it.color === "secondary" ? "bg-secondary-soft text-secondary" :
                "bg-success-soft text-success"
              }`}>
                <it.icon className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-1.5">{it.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{it.text}</p>
            </div>
          ))}
          <div className="hidden">{BookOpen.toString()}</div>
        </div>
      </div>
    </section>
  );
};
