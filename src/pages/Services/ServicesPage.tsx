import { ArrowRight, Globe, Smartphone, Database, RefreshCw, Network, Shield, Zap, Layers, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const capabilities = [
    {
      id: "web",
      title: "Web Platforms",
      icon: <Globe className="w-6 h-6 text-white" />,
      positioning: "High-performance web applications engineered for global scale.",
      bullets: [
        "React & Next.js",
        "SSR Optimization",
        "Global CDN Delivery",
        "Automated CI/CD"
      ]
    },
    {
      id: "mobile",
      title: "Mobile Applications",
      icon: <Smartphone className="w-6 h-6 text-white" />,
      positioning: "Native-grade iOS and Android experiences for enterprise.",
      bullets: [
        "Cross-Platform Frameworks",
        "Offline-First Architecture",
        "Hardware Integration",
        "App Store Deployment"
      ]
    },
    {
      id: "backend",
      title: "Backend & API Architecture",
      icon: <Database className="w-6 h-6 text-white" />,
      positioning: "Robust data infrastructure and secure microservices.",
      bullets: [
        "Microservices Design",
        "GraphQL & REST APIs",
        "Database Optimization",
        "High-Availability Systems"
      ]
    },
    {
      id: "modernization",
      title: "System Modernization",
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      positioning: "Strategic refactoring of legacy enterprise systems.",
      bullets: [
        "Technical Debt Reduction",
        "Cloud Migration",
        "Codebase Refactoring",
        "Zero-Downtime Transitions"
      ]
    },
    {
      id: "integration",
      title: "Enterprise Integration",
      icon: <Network className="w-6 h-6 text-white" />,
      positioning: "Seamless connectivity across disparate business tools.",
      bullets: [
        "ERP & CRM Sync",
        "Third-Party APIs",
        "Custom Middleware",
        "Data Pipeline Automation"
      ]
    }
  ];

  const systemCapabilities = [
    {
      title: "Architecture",
      description: "Modular, decoupled systems designed for long-term maintainability.",
      icon: <Layers className="w-5 h-5 text-white/50" />
    },
    {
      title: "Security",
      description: "Bank-grade encryption and strict compliance protocols.",
      icon: <Shield className="w-5 h-5 text-white/50" />
    },
    {
      title: "Scalability",
      description: "Infrastructure that automatically adapts to traffic demands.",
      icon: <Cpu className="w-5 h-5 text-white/50" />
    },
    {
      title: "Performance",
      description: "Sub-second response times across global networks.",
      icon: <Zap className="w-5 h-5 text-white/50" />
    }
  ];

  const deliveryModel = [
    {
      step: "01",
      title: "Discovery",
      description: "Comprehensive analysis of business requirements and technical constraints."
    },
    {
      step: "02",
      title: "Architecture",
      description: "Strategic blueprinting of scalable systems and data models."
    },
    {
      step: "03",
      title: "Implementation",
      description: "Rigorous, test-driven engineering with transparent progress tracking."
    },
    {
      step: "04",
      title: "Optimization",
      description: "Continuous performance tuning and infrastructure scaling post-launch."
    }
  ];

  return (
    <div className="bg-charcoal min-h-screen pt-32 pb-24 font-sans">
      {/* 1. HERO SECTION */}
      <section className="container mx-auto px-6 mb-40">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-8 text-white leading-tight">
            Enterprise Software Engineering.
          </h1>
          <p className="text-xl text-white/60 mb-12 max-w-2xl font-light">
            We architect and build scalable technology systems for organizations that demand reliability.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/quote" className="px-8 py-4 bg-white text-charcoal font-medium hover:bg-white/90 transition-colors inline-flex items-center justify-center">
              Start Project
            </Link>
            <Link to="/contact" className="px-8 py-4 border border-white/20 text-white font-medium hover:bg-white/5 transition-colors inline-flex items-center justify-center">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES GRID */}
      <section className="container mx-auto px-6 mb-40">
        <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-12 border-b border-white/10 pb-4">Core Capabilities</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {capabilities.map((cap) => (
            <div key={cap.id} className="bg-charcoal p-10 hover:bg-white/[0.02] transition-colors group">
              <div className="mb-8 p-3 bg-white/5 inline-block border border-white/10">
                {cap.icon}
              </div>
              <h3 className="text-2xl font-medium mb-3 text-white">{cap.title}</h3>
              <p className="text-white/60 mb-8 text-sm leading-relaxed h-10">
                {cap.positioning}
              </p>
              <ul className="space-y-3">
                {cap.bullets.map((bullet, idx) => (
                  <li key={idx} className="text-sm text-white/40 flex items-center gap-3">
                    <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="bg-charcoal p-10 hidden lg:block"></div>
        </div>
      </section>

      {/* 3. SYSTEM CAPABILITIES SECTION */}
      <section className="container mx-auto px-6 mb-40">
        <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-12 border-b border-white/10 pb-4">System Standards</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {systemCapabilities.map((sys, idx) => (
            <div key={idx} className="border-l border-white/10 pl-6">
              <div className="flex items-center gap-3 mb-4">
                {sys.icon}
                <h3 className="text-lg font-medium text-white">{sys.title}</h3>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">
                {sys.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DELIVERY MODEL */}
      <section className="container mx-auto px-6 mb-40">
        <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-12 border-b border-white/10 pb-4">Delivery Model</h2>
        <div className="grid md:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {deliveryModel.map((step, idx) => (
            <div key={idx} className="bg-charcoal p-10">
              <div className="text-xs font-mono text-white/30 mb-6">{step.step}</div>
              <h3 className="text-xl font-medium mb-4 text-white">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="container mx-auto px-6">
        <div className="border border-white/10 p-16 md:p-24 text-center bg-white/[0.01]">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">
            Initiate a Technical Consultation.
          </h2>
          <p className="text-white/50 mb-10 max-w-xl mx-auto">
            Discuss your architecture, integration requirements, and project timeline with our engineering leadership.
          </p>
          <Link to="/contact" className="px-8 py-4 bg-white text-charcoal font-medium hover:bg-white/90 transition-colors inline-flex items-center justify-center gap-3">
            Schedule Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

