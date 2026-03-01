import React from 'react';
import { ArrowRight, Check, Shield, Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

export default function ContactPage() {
  const whyUs = [
    "Strategic Architecture & Planning",
    "Uncompromising Code Quality",
    "Transparent Agile Execution",
    "Long-Term Technical Partnership"
  ];

  const processSteps = [
    { step: "01", title: "Initial Discovery", desc: "A 30-minute call to understand your business objectives." },
    { step: "02", title: "Technical Assessment", desc: "Deep dive into your architecture and requirements." },
    { step: "03", title: "Strategic Proposal", desc: "Detailed roadmap, timeline, and resource allocation." },
    { step: "04", title: "Project Kickoff", desc: "Seamless onboarding and immediate engineering execution." }
  ];

  return (
    <div className="bg-charcoal min-h-screen pt-32 pb-24 font-sans text-white">
      {/* 1. HERO SECTION */}
      <section className="container mx-auto px-6 mb-16">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 leading-tight">
            Initiate a Technical Consultation.
          </h1>
          <p className="text-xl text-white/60 mb-12 max-w-2xl font-light">
            Discuss your architecture, integration requirements, and project timeline with our engineering leadership.
          </p>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="border-y border-white/10 bg-white/[0.02] mb-24">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-wrap gap-8 md:gap-16 text-sm font-mono uppercase tracking-widest text-white/50">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-white" /> 98% Client Retention
            </div>
            <div className="flex items-center gap-3">
              <Check className="w-4 h-4 text-white" /> 5+ Enterprise Systems
            </div>
            <div className="flex items-center gap-3">
              <GlobeIcon className="w-4 h-4 text-white" /> Global Reach
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO-COLUMN LAYOUT */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* LEFT SIDE: Information */}
          <div>
            <div className="mb-16">
              <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-8 border-b border-white/10 pb-4">
                Why Xceptionist
              </h2>
              <ul className="space-y-4">
                {whyUs.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-white/80">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-16">
              <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-8 border-b border-white/10 pb-4">
                Engagement Process
              </h2>
              <div className="space-y-8">
                {processSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="text-xs font-mono text-white/30 mt-1">{step.step}</div>
                    <div>
                      <h3 className="text-lg font-medium text-white mb-1">{step.title}</h3>
                      <p className="text-sm text-white/50">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-8 border-b border-white/10 pb-4">
                Direct Contact
              </h2>
              <div className="space-y-6 text-white/70">
                <a href="mailto:xceptionist.global@gmail.com" className="flex items-center gap-4 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 text-white/40" />
                  xceptionist.global@gmail.com
                </a>
                <a href="tel:01745115892" className="flex items-center gap-4 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-white/40" />
                  01745115892
                </a>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-white/40 shrink-0 mt-1" />
                  <span>Darussalam mirpur 1<br/>Dhaka 1216</span>
                </div>
                <div className="flex items-center gap-6 pt-4">
                  <a href="https://www.facebook.com/profile.php?id=61587882023451" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="https://www.facebook.com/profile.php?id=61587882023451" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Form */}
          <div>
            <div className="bg-white/[0.02] border border-white/10 p-8 md:p-12">
              <h2 className="text-2xl font-medium mb-8">Request Consultation</h2>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-white/50">Full Name</label>
                    <input type="text" className="w-full bg-charcoal border border-white/20 p-4 text-white focus:border-white outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-white/50">Work Email</label>
                    <input type="email" className="w-full bg-charcoal border border-white/20 p-4 text-white focus:border-white outline-none transition-colors" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-white/50">Company Name</label>
                  <input type="text" className="w-full bg-charcoal border border-white/20 p-4 text-white focus:border-white outline-none transition-colors" placeholder="Acme Corp" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-white/50">Project Budget</label>
                  <select className="w-full bg-charcoal border border-white/20 p-4 text-white focus:border-white outline-none transition-colors appearance-none">
                    <option value="">Select a range...</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k+">$100,000+</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-white/50">Project Details</label>
                  <textarea rows={4} className="w-full bg-charcoal border border-white/20 p-4 text-white focus:border-white outline-none transition-colors resize-none" placeholder="Briefly describe your requirements, timeline, and technical constraints..."></textarea>
                </div>

                <button type="submit" className="w-full bg-white text-charcoal font-medium py-4 hover:bg-white/90 transition-colors flex items-center justify-center gap-2 mt-4">
                  Submit Request <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 text-sm text-white/40">
                  <Shield className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>All information shared is strictly confidential and protected by our standard NDA.</p>
                </div>
                <div className="flex items-start gap-3 text-sm text-white/40">
                  <div className="w-2 h-2 rounded-full bg-white shrink-0 mt-1.5 ml-1" />
                  <p>We accept a maximum of 2 new enterprise partners per month to ensure uncompromising quality.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. FINAL CTA */}
      <section className="container mx-auto px-6">
        <div className="border border-white/10 p-16 md:p-24 text-center bg-white/[0.01]">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-white">
            Ready to scale? Let's engineer your future.
          </h2>
          <p className="text-white/50 mb-10 max-w-xl mx-auto">
            Our engineering team is ready to review your requirements and propose a scalable architecture.
          </p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-white text-charcoal font-medium hover:bg-white/90 transition-colors inline-flex items-center justify-center gap-3">
            Back to Top <ArrowRight className="w-4 h-4 -rotate-90" />
          </button>
        </div>
      </section>
    </div>
  );
}

// Helper component for the Globe icon to avoid naming conflicts if imported directly
function GlobeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  );
}
