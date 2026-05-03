import { Flame, Coins, Star, Trophy } from "lucide-react";

export const AppMockup = () => {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Floating math symbols */}
      <div className="absolute -top-4 -left-6 text-3xl font-bold text-accent animate-float" style={{ animationDelay: "0s" }}>＋</div>
      <div className="absolute top-10 -right-4 text-2xl font-bold text-success animate-float" style={{ animationDelay: "1s" }}>＝</div>
      <div className="absolute bottom-20 -left-8 text-3xl font-bold text-secondary animate-float" style={{ animationDelay: "1.5s" }}>×</div>
      <div className="absolute -bottom-2 right-0 text-2xl font-bold text-primary animate-float" style={{ animationDelay: "0.5s" }}>÷</div>

      {/* Phone frame */}
      <div className="relative rounded-[2.5rem] bg-primary p-3 shadow-glow">
        <div className="rounded-[2rem] bg-background overflow-hidden">
          {/* Status / top bar */}
          <div className="bg-primary-gradient px-5 pt-5 pb-6 text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">A</div>
                <div>
                  <p className="text-xs opacity-80">Hi Aarav!</p>
                  <p className="text-sm font-bold">Class 5</p>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-white/15 backdrop-blur rounded-full px-3 py-1">
                <Flame className="h-4 w-4 text-secondary" />
                <span className="text-sm font-bold">7</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5 opacity-90">
                <span className="font-semibold">Daily Goal</span>
                <span>7 / 10</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
                <div className="h-full w-[70%] rounded-full bg-secondary" />
              </div>
            </div>
          </div>

          {/* Question card */}
          <div className="px-5 -mt-3 pb-5">
            <div className="bg-card rounded-2xl shadow-card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Level 4 · Fractions</span>
                <span className="text-xs font-bold text-muted-foreground">Q3 / 5</span>
              </div>
              <p className="text-lg font-bold text-foreground mb-4">What is ½ + ¼ ?</p>
              <div className="grid grid-cols-2 gap-2">
                {["¼", "¾", "⅔", "1"].map((opt, i) => (
                  <div
                    key={opt}
                    className={`h-12 rounded-xl flex items-center justify-center font-bold text-lg border-2 ${
                      i === 1
                        ? "bg-success-soft border-success text-success"
                        : "bg-muted border-transparent text-foreground"
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </div>

            {/* Reward strip */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="bg-secondary-soft rounded-xl p-3 text-center">
                <Coins className="h-5 w-5 text-secondary mx-auto mb-1" />
                <p className="text-sm font-bold text-foreground">240</p>
                <p className="text-[10px] text-muted-foreground font-semibold">COINS</p>
              </div>
              <div className="bg-accent-soft rounded-xl p-3 text-center">
                <Star className="h-5 w-5 text-accent mx-auto mb-1" />
                <p className="text-sm font-bold text-foreground">18</p>
                <p className="text-[10px] text-muted-foreground font-semibold">STARS</p>
              </div>
              <div className="bg-success-soft rounded-xl p-3 text-center">
                <Trophy className="h-5 w-5 text-success mx-auto mb-1" />
                <p className="text-sm font-bold text-foreground">L4</p>
                <p className="text-[10px] text-muted-foreground font-semibold">LEVEL</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -right-4 top-1/3 bg-card rounded-2xl shadow-card p-3 flex items-center gap-2 animate-bounce-soft">
        <div className="h-10 w-10 rounded-full bg-secondary-gradient flex items-center justify-center">
          <Trophy className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground font-semibold uppercase">New Badge!</p>
          <p className="text-xs font-bold text-foreground">Math Star</p>
        </div>
      </div>
    </div>
  );
};
