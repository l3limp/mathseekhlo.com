import { GraduationCap, Sparkles, Trophy, LineChart } from "lucide-react";

const steps = [
  { icon: GraduationCap, title: "Select your child's class", text: "Pick from Class 1 to Class 10 to get the right learning path." },
  { icon: Sparkles, title: "Start daily Math activities", text: "Short, simple lessons designed to build a daily habit." },
  { icon: Trophy, title: "Complete levels & earn rewards", text: "Coins, stars and badges turn learning into a fun game." },
  { icon: LineChart, title: "Track confidence & progress", text: "See how your child is growing — week after week." },
];

export const HowItWorks = () => {
  return (
    <section id="how" className="py-16 md:py-24 bg-background">
      <div className="container-px max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">How Maths Seekhlo Works</h2>
          <p className="text-muted-foreground text-lg">Four simple steps to help your child fall in love with Math.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {steps.map((s, i) => (
            <div key={s.title} className="relative bg-card-gradient rounded-3xl p-6 shadow-soft border border-border/60 hover:shadow-card transition-all hover:-translate-y-1 duration-300">
              <div className="absolute -top-4 -right-3 h-12 w-12 rounded-full bg-secondary-gradient text-primary flex items-center justify-center font-bold text-lg shadow-yellow">
                {i + 1}
              </div>
              <div className="h-14 w-14 rounded-2xl bg-primary-soft flex items-center justify-center mb-4">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-1.5">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
