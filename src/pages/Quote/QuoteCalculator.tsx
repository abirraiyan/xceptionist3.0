import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Monitor, Smartphone, Server, Check, ArrowRight } from "lucide-react";

type ProjectType = "web" | "mobile" | "enterprise";

const projectData = {
  web: {
    title: "Web Application",
    basePrice: 15000,
    timeline: "6-8 Weeks",
    features: [
      "React/Next.js Frontend",
      "Node.js Backend",
      "Responsive Design",
      "Basic SEO",
      "Analytics Setup",
    ],
    color: "from-electric to-blue-600",
  },
  mobile: {
    title: "Mobile App",
    basePrice: 25000,
    timeline: "10-12 Weeks",
    features: [
      "React Native/Flutter",
      "iOS & Android",
      "Push Notifications",
      "Offline Mode",
      "App Store Submission",
    ],
    color: "from-neon to-green-600",
  },
  enterprise: {
    title: "Enterprise System",
    basePrice: 50000,
    timeline: "16-24 Weeks",
    features: [
      "Microservices Arch",
      "Custom CRM/ERP",
      "Advanced Security",
      "SLA Support",
      "Cloud Infrastructure",
    ],
    color: "from-purple-500 to-pink-600",
  },
};

export default function ProjectBuilder() {
  const [selectedType, setSelectedType] = useState<ProjectType>("web");
  const [price, setPrice] = useState(projectData.web.basePrice);

  useEffect(() => {
    // Animate price counter
    const targetPrice = projectData[selectedType].basePrice;
    const duration = 500;
    const steps = 20;
    const stepTime = duration / steps;
    const diff = targetPrice - price;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setPrice((prev) => prev + diff / steps);
      if (currentStep >= steps) {
        clearInterval(interval);
        setPrice(targetPrice);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [selectedType]);

  return (
    <section className="py-32 relative z-10 bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            The Visual Project Builder
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Select your platform to see real-time estimates and architectural
            previews.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Controls & Details */}
          <div className="space-y-12">
            <div className="flex flex-wrap gap-4">
              {(Object.keys(projectData) as ProjectType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-300 ${
                    selectedType === type
                      ? "bg-white/10 border-electric text-white shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                      : "bg-glass border-glass-border text-white/50 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {type === "web" && <Monitor className="w-5 h-5" />}
                  {type === "mobile" && <Smartphone className="w-5 h-5" />}
                  {type === "enterprise" && <Server className="w-5 h-5" />}
                  <span className="font-semibold capitalize">{type}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedType}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-8 rounded-3xl"
              >
                <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-8">
                  <div>
                    <p className="text-sm text-electric font-mono mb-2 uppercase tracking-wider">
                      Estimated Investment
                    </p>
                    <div className="text-5xl font-black font-mono">
                      ${Math.round(price).toLocaleString()}
                      <span className="text-2xl text-white/30 font-sans font-medium">
                        .00
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-neon font-mono mb-2 uppercase tracking-wider">
                      Timeline
                    </p>
                    <div className="text-2xl font-bold">
                      {projectData[selectedType].timeline}
                    </div>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {projectData[selectedType].features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 text-white/80"
                    >
                      <div className="w-6 h-6 rounded-full bg-electric/20 flex items-center justify-center text-electric">
                        <Check className="w-3 h-3" />
                      </div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <button className="w-full py-4 rounded-xl bg-white text-charcoal font-bold flex items-center justify-center gap-2 hover:bg-electric transition-colors">
                  Request Detailed Proposal <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D Mockup Display */}
          <div className="relative h-[600px] flex items-center justify-center perspective-1000">
            <AnimatePresence mode="wait">
              {selectedType === "web" && (
                <motion.div
                  key="web"
                  initial={{
                    rotateY: -30,
                    rotateX: 20,
                    opacity: 0,
                    scale: 0.8,
                  }}
                  animate={{ rotateY: -15, rotateX: 10, opacity: 1, scale: 1 }}
                  exit={{ rotateY: 30, rotateX: -20, opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  className="w-full max-w-lg aspect-video bg-charcoal-light rounded-xl border border-white/20 shadow-2xl overflow-hidden preserve-3d"
                >
                  {/* Browser Chrome */}
                  <div className="h-8 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  {/* Content */}
                  <div className="p-6 h-full bg-gradient-to-br from-charcoal to-charcoal-light">
                    <div className="w-1/3 h-8 bg-white/10 rounded mb-6" />
                    <div className="w-full h-32 bg-electric/20 rounded-lg mb-4" />
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-white/5 rounded" />
                      <div className="h-24 bg-white/5 rounded" />
                      <div className="h-24 bg-white/5 rounded" />
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedType === "mobile" && (
                <motion.div
                  key="mobile"
                  initial={{
                    rotateY: -30,
                    rotateX: 20,
                    opacity: 0,
                    scale: 0.8,
                  }}
                  animate={{ rotateY: -15, rotateX: 10, opacity: 1, scale: 1 }}
                  exit={{ rotateY: 30, rotateX: -20, opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  className="w-72 h-[550px] bg-charcoal-light rounded-[3rem] border-4 border-white/20 shadow-2xl overflow-hidden preserve-3d relative"
                >
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-white/20 rounded-b-2xl" />
                  {/* Content */}
                  <div className="p-6 pt-12 h-full bg-gradient-to-br from-charcoal to-charcoal-light">
                    <div className="w-full h-40 bg-neon/20 rounded-2xl mb-6" />
                    <div className="space-y-4">
                      <div className="h-16 bg-white/5 rounded-xl" />
                      <div className="h-16 bg-white/5 rounded-xl" />
                      <div className="h-16 bg-white/5 rounded-xl" />
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedType === "enterprise" && (
                <motion.div
                  key="enterprise"
                  initial={{
                    rotateY: -30,
                    rotateX: 20,
                    opacity: 0,
                    scale: 0.8,
                  }}
                  animate={{ rotateY: -15, rotateX: 10, opacity: 1, scale: 1 }}
                  exit={{ rotateY: 30, rotateX: -20, opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  className="w-full max-w-lg aspect-square bg-transparent preserve-3d relative flex items-center justify-center"
                >
                  {/* Server Stack */}
                  <div className="space-y-6 w-full">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 4,
                          delay: i * 0.5,
                        }}
                        className="h-24 bg-charcoal-light border border-white/20 rounded-xl shadow-2xl flex items-center px-8 gap-6"
                      >
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                          <div className="w-2 h-2 rounded-full bg-electric animate-pulse delay-75" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="h-2 bg-white/10 rounded w-1/2" />
                          <div className="h-2 bg-white/5 rounded w-3/4" />
                        </div>
                        <div className="w-16 h-16 rounded-full border-4 border-purple-500/30 border-t-purple-500 animate-spin" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Glow effect behind mockup */}
            <div
              className={`absolute inset-0 bg-gradient-to-tr ${projectData[selectedType].color} opacity-20 blur-[100px] -z-10 rounded-full transition-colors duration-500`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
