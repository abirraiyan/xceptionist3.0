import { motion } from "motion/react";
import { Code, Smartphone, Globe, Cpu, Shield, Zap } from "lucide-react";

export default function BentoServices() {
  const services = [
    {
      title: "Web Platforms",
      description:
        "High-performance React & Next.js applications built for scale.",
      icon: <Globe className="w-8 h-8 text-electric" />,
      colSpan: "md:col-span-2",
      rowSpan: "md:row-span-2",
      bg: "bg-gradient-to-br from-charcoal-light to-charcoal border border-electric/20",
      delay: 0.1,
    },
    {
      title: "Mobile Apps",
      description:
        "Native-feel cross-platform apps with Flutter & React Native.",
      icon: <Smartphone className="w-8 h-8 text-neon" />,
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
      bg: "bg-charcoal-light border border-white/10",
      delay: 0.2,
    },
    {
      title: "Backend Systems",
      description: "Robust APIs and microservices.",
      icon: <Cpu className="w-8 h-8 text-white/80" />,
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
      bg: "bg-charcoal-light border border-white/10",
      delay: 0.3,
    },
    {
      title: "Enterprise Security",
      description: "Bank-grade encryption and compliance.",
      icon: <Shield className="w-8 h-8 text-purple-400" />,
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
      bg: "bg-charcoal-light border border-white/10",
      delay: 0.4,
    },
    {
      title: "Performance Tuning",
      description: "Sub-second load times guaranteed.",
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      colSpan: "md:col-span-2",
      rowSpan: "md:row-span-1",
      bg: "bg-gradient-to-r from-charcoal-light to-charcoal border border-white/10",
      delay: 0.5,
    },
  ];

  return (
    <section className="py-32 relative bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Our Expertise
          </h2>
          <p className="text-xl text-white/50 max-w-2xl">
            We specialize in complex engineering challenges that other agencies
            won't touch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: service.delay }}
              className={`p-8 rounded-3xl group relative overflow-hidden ${service.colSpan} ${service.rowSpan} ${service.bg}`}
            >
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10 h-full flex flex-col">
                <div className="mb-6 p-4 bg-charcoal rounded-2xl inline-block w-fit shadow-lg">
                  {service.icon}
                </div>

                <div className="mt-auto">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-electric transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
