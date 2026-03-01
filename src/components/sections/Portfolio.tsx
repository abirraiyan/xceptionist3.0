import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Zap, Activity, GitCommit } from "lucide-react";

export default function ProofOfEngineering() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    const target = 99;
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let current = 0;
    const interval = setInterval(() => {
      current++;
      setScore(Math.min(target, Math.floor((current / steps) * target)));
      if (current >= steps) clearInterval(interval);
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  // Generate fake heatmap data
  const weeks = Array.from({ length: 52 }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5)),
  );

  const getColor = (level: number) => {
    switch (level) {
      case 0:
        return "bg-white/5";
      case 1:
        return "bg-neon/20";
      case 2:
        return "bg-neon/40";
      case 3:
        return "bg-neon/70";
      case 4:
        return "bg-neon";
      default:
        return "bg-white/5";
    }
  };

  return (
    <section className="py-32 relative bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Proof of Engineering
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            We don't just write code. We engineer high-performance systems that
            dominate benchmarks.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Page Speed Meter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-10 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-electric/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 rounded-xl bg-electric/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-electric" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Lighthouse Score</h3>
                <p className="text-white/50">Real-world performance metrics</p>
              </div>
            </div>

            <div className="flex justify-center mb-12 relative">
              <svg className="w-64 h-64 transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="16"
                  fill="none"
                />
                <motion.circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="#00F0FF"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray="691"
                  initial={{ strokeDashoffset: 691 }}
                  whileInView={{ strokeDashoffset: 691 - (691 * score) / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-6xl font-black text-electric">
                  {score}
                </span>
                <span className="text-sm text-white/50 uppercase tracking-widest mt-2">
                  Performance
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-2xl font-bold text-neon mb-1">0.8s</div>
                <div className="text-xs text-white/50 uppercase">LCP</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-2xl font-bold text-neon mb-1">0ms</div>
                <div className="text-xs text-white/50 uppercase">FID</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-2xl font-bold text-neon mb-1">0.01</div>
                <div className="text-xs text-white/50 uppercase">CLS</div>
              </div>
            </div>
          </motion.div>

          {/* Contribution Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-10 rounded-3xl relative overflow-hidden flex flex-col"
          >
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 rounded-xl bg-neon/20 flex items-center justify-center">
                <GitCommit className="w-6 h-6 text-neon" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Relentless Shipping</h3>
                <p className="text-white/50">Our engineering velocity</p>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center overflow-x-auto pb-4">
              <div className="flex gap-1 min-w-max">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((day, dIdx) => (
                      <motion.div
                        key={`${wIdx}-${dIdx}`}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: wIdx * 0.01 + dIdx * 0.01 }}
                        className={`w-3 h-3 rounded-sm ${getColor(day)}`}
                        title={`${day} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-sm text-white/50">
                <span>Less</span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`w-3 h-3 rounded-sm ${getColor(level)}`}
                    />
                  ))}
                </div>
                <span>More</span>
              </div>
              <div className="flex items-center gap-2 text-neon text-sm font-medium">
                <Activity className="w-4 h-4" />
                <span>2,481 Commits this year</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
