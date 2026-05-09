import { BarChart3, BookOpen, Calendar, Frown, Gamepad2, HelpCircle, Swords, Trophy } from "lucide-react";

export const ProblemSection = () => {
  const items = [
    { icon: Frown, title: "My child avoids maths", text: "Numbers feel scary, and your child finds excuses to skip practice." },
    { icon: Swords, title: "Homework becomes a fight", text: "Every evening turns into stress, tears, or arguments over math." },
    { icon: HelpCircle, title: "Concepts are not clear", text: "Without strong basics, every new chapter feels harder than the last." },
  ];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Does Math Feel Like a Daily Struggle?</h2>
          <p className="text-lg text-muted-foreground">
            You're not alone. Many parents feel the same, and it's not your child's fault.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-border/60 bg-card-gradient p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-soft">
                <item.icon className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SolutionSection = () => {
  const items = [
    { icon: Calendar, title: "Short Daily Lessons", text: "5-10 minute activities that fit any routine.", color: "primary" },
    { icon: Gamepad2, title: "Fun Quizzes & Games", text: "Concepts taught through play, not pressure.", color: "accent" },
    { icon: Trophy, title: "Levels & Rewards", text: "Coins, stars, and badges keep kids motivated.", color: "secondary" },
    { icon: BarChart3, title: "Progress Tracking", text: "See growth in skills and confidence over time.", color: "success" },
  ];

  return (
    <section className="bg-primary-soft/40 py-16 md:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Learning Feels Easier When It Feels Like a Game</h2>
          <p className="text-lg text-muted-foreground">
            Maths Seekhlo turns daily Math into a simple, joyful habit your child looks forward to.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="animate-pop-in rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
                  item.color === "primary"
                    ? "bg-primary-soft text-primary"
                    : item.color === "accent"
                      ? "bg-accent-soft text-accent"
                      : item.color === "secondary"
                        ? "bg-secondary-soft text-secondary"
                        : "bg-success-soft text-success"
                }`}
              >
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-1.5 text-lg font-bold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
          <div className="hidden">{BookOpen.toString()}</div>
        </div>
      </div>
    </section>
  );
};
