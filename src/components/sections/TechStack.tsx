import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Code2, Database, Server } from "lucide-react";

export default function ArchitectureScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="py-40 relative bg-charcoal-light overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Flawless Architecture
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            We build systems designed to scale from day one. Watch how data
            flows through our optimized stacks.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* SVG Path */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M 150 200 C 300 200, 350 100, 500 100 C 650 100, 700 300, 850 300"
                stroke="url(#gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ pathLength, opacity }}
                className="drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]"
              />
              <defs>
                <linearGradient
                  id="gradient"
                  x1="0"
                  y1="0"
                  x2="1000"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#00F0FF" />
                  <stop offset="0.5" stopColor="#39FF14" />
                  <stop offset="1" stopColor="#00F0FF" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Nodes */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-16 md:gap-0 relative z-10">
            {/* Frontend */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel p-8 rounded-3xl w-72 text-center relative group"
            >
              <div className="absolute inset-0 bg-electric/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-20 h-20 mx-auto bg-charcoal rounded-2xl border border-electric/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                <Code2 className="w-10 h-10 text-electric" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Frontend</h3>
              <p className="text-white/50 text-sm mb-4">
                React, Next.js, Flutter
              </p>
              <div className="h-1 w-12 bg-electric mx-auto rounded-full" />
            </motion.div>

            {/* Backend */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-3xl w-72 text-center relative group md:-translate-y-24"
            >
              <div className="absolute inset-0 bg-neon/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-20 h-20 mx-auto bg-charcoal rounded-2xl border border-neon/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(57,255,20,0.2)]">
                <Server className="w-10 h-10 text-neon" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Backend</h3>
              <p className="text-white/50 text-sm mb-4">Node.js, Go, Laravel</p>
              <div className="h-1 w-12 bg-neon mx-auto rounded-full" />
            </motion.div>

            {/* Database */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4 }}
              className="glass-panel p-8 rounded-3xl w-72 text-center relative group md:translate-y-24"
            >
              <div className="absolute inset-0 bg-electric/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-20 h-20 mx-auto bg-charcoal rounded-2xl border border-electric/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                <Database className="w-10 h-10 text-electric" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Database</h3>
              <p className="text-white/50 text-sm mb-4">
                PostgreSQL, MongoDB, Redis
              </p>
              <div className="h-1 w-12 bg-electric mx-auto rounded-full" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
