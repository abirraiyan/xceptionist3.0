import { motion } from "motion/react";
import { Check, X, Minus } from "lucide-react";

export default function TrustSection() {
  const features = [
    {
      name: "Custom Architecture",
      freelancer: "basic",
      agency: "template",
      xceptionist: "bespoke",
    },
    {
      name: "Performance Score",
      freelancer: "60-80",
      agency: "70-90",
      xceptionist: "95-100",
    },
    {
      name: "Dedicated Team",
      freelancer: "no",
      agency: "shared",
      xceptionist: "yes",
    },
    {
      name: "Post-Launch Support",
      freelancer: "limited",
      agency: "paid",
      xceptionist: "included",
    },
    {
      name: "Code Ownership",
      freelancer: "maybe",
      agency: "licensed",
      xceptionist: "100% yours",
    },
    {
      name: "Design Quality",
      freelancer: "template",
      agency: "good",
      xceptionist: "world-class",
    },
  ];

  const renderIcon = (value: string) => {
    if (
      value === "no" ||
      value === "limited" ||
      value === "basic" ||
      value === "template" ||
      value === "maybe"
    ) {
      return <X className="w-5 h-5 text-red-500 mx-auto" />;
    }
    if (value === "shared" || value === "licensed" || value === "good") {
      return <Minus className="w-5 h-5 text-yellow-500 mx-auto" />;
    }
    return <Check className="w-5 h-5 text-neon mx-auto" />;
  };

  return (
    <section className="py-32 relative bg-charcoal-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Why Xceptionist?
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            We don't compete on price. We compete on quality, speed, and the
            sheer impact of our engineering.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl overflow-hidden border border-white/10"
          >
            <div className="grid grid-cols-4 bg-white/5 p-6 border-b border-white/10">
              <div className="font-bold text-lg text-white/50">Feature</div>
              <div className="text-center font-bold text-lg text-white/50">
                Freelancer
              </div>
              <div className="text-center font-bold text-lg text-white/50">
                Typical Agency
              </div>
              <div className="text-center font-bold text-xl text-electric">
                Xceptionist
              </div>
            </div>

            <div className="divide-y divide-white/5">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="grid grid-cols-4 p-6 items-center hover:bg-white/5 transition-colors"
                >
                  <div className="font-medium text-white/80">
                    {feature.name}
                  </div>

                  <div className="text-center text-sm text-white/50 flex flex-col items-center gap-2">
                    {renderIcon(feature.freelancer)}
                    <span className="capitalize">{feature.freelancer}</span>
                  </div>

                  <div className="text-center text-sm text-white/50 flex flex-col items-center gap-2">
                    {renderIcon(feature.agency)}
                    <span className="capitalize">{feature.agency}</span>
                  </div>

                  <div className="text-center text-sm font-bold text-white flex flex-col items-center gap-2 bg-electric/10 py-3 rounded-xl border border-electric/20 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                    {renderIcon(feature.xceptionist)}
                    <span className="capitalize text-electric">
                      {feature.xceptionist}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-8 bg-gradient-to-r from-electric/10 to-neon/10 border-t border-white/10 text-center">
              <p className="text-xl font-medium mb-6">
                Ready to build something extraordinary?
              </p>
              <button className="px-8 py-4 bg-white text-charcoal font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Start Your Project Today
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
