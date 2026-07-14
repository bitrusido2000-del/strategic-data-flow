import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  ChartBar, Truck, Shield, Globe, Users, Gear,
  ArrowRight, Check, Star, Phone, Envelope, MapPin, CurrencyNgn,
  FlowArrow, Database, Buildings, Handshake, Rocket, Target,
  Coin, NavigationArrow, Clock, Package, Warehouse, ArrowElbowRight,
} from "@phosphor-icons/react";
import { COMPANY_INFO, IMAGES } from "../constants";

/* ──────────── Reusable Components ──────────── */

function FadeInUp({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 text-[#0EA5E9] text-xs font-semibold tracking-wider uppercase mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-pulse" />
      {children}
    </div>
  );
}

/* ──────────── Service Data ──────────── */

const SERVICES = [
  {
    icon: ChartBar,
    title: "Data Consultancy & Analytics",
    desc: "Turning raw data into strategic gold. From predictive modeling to BI dashboards, we help you see tomorrow before it arrives.",
    color: "from-[#0EA5E9] to-[#06B6D4]",
    tags: ["Predictive Modeling", "BI Dashboards", "Data Engineering"],
  },
  {
    icon: Truck,
    title: "Smart Logistics & Supply Chain",
    desc: "End-to-end logistics orchestration powered by real-time tracking, route optimization, and cold-chain management.",
    color: "from-[#F59E0B] to-[#D97706]",
    tags: ["Real-Time Tracking", "Route Optimization", "Cold Chain"],
  },
  {
    icon: Globe,
    title: "Import/Export Advisory",
    desc: "Navigate cross-border trade with confidence. Customs compliance, market intelligence, and international partner vetting.",
    color: "from-[#10B981] to-[#059669]",
    tags: ["Customs Compliance", "Market Intel", "Partner Vetting"],
  },
  {
    icon: Users,
    title: "Human Capital & Recruitment",
    desc: "Connecting Africa's top talent with forward-thinking organizations. AI-screened, culture-fit, and ready to deliver.",
    color: "from-[#8B5CF6] to-[#7C3AED]",
    tags: ["Executive Search", "Tech Recruitment", "Contract Staffing"],
  },
  {
    icon: CurrencyNgn,
    title: "Financial Analytics & Risk",
    desc: "Bank-grade quantitative risk assessment, fraud detection systems, and portfolio optimization for Nigerian enterprises.",
    color: "from-[#EC4899] to-[#DB2777]",
    tags: ["Risk Assessment", "Fraud Detection", "Portfolio Optimization"],
  },
  {
    icon: Buildings,
    title: "Agri-Tech & Rural Logistics",
    desc: "Bridging the gap between farm and market with cold-chain infrastructure, last-mile delivery, and digital marketplace solutions.",
    color: "from-[#22C55E] to-[#16A34A]",
    tags: ["Cold Chain", "Last Mile", "Digital Marketplace"],
  },
];

/* ──────────── Stats ──────────── */

const STATS = [
  { value: 150, label: "Projects Delivered", suffix: "+" },
  { value: 12, label: "Industry Verticals", suffix: "" },
  { value: 98, label: "Client Retention", suffix: "%" },
  { value: 7, label: "Years of Impact", suffix: "+" },
];

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-white tabular-nums">
      {count}{suffix}
    </span>
  );
}

/* ──────────── Hero Section ──────────── */

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src={IMAGES.heroBanner}
          alt="Lagos skyline digital overlay"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/80 via-[#0B1120]/60 to-[#0B1120]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwRUE1RTkiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <SectionLabel>Trusted Nigerian Consultancy</SectionLabel>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mt-4"
        >
          Intelligence That
          <span className="block mt-2 bg-gradient-to-r from-[#0EA5E9] via-[#06B6D4] to-[#22D3EE] bg-clip-text text-transparent">
            Moves Nigeria.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-base sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          Domytrust LTD. delivers data-driven consultancy, smart logistics, and strategic advisory 
          across Africa — powered by insight, driven by impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] text-white font-semibold text-sm sm:text-base hover:shadow-xl hover:shadow-[#0EA5E9]/30 transition-all duration-300 flex items-center gap-2"
          >
            Explore Services
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href={`https://wa.me/${COMPANY_INFO.phone.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-3.5 rounded-full border border-white/20 text-white/80 font-semibold text-sm sm:text-base hover:bg-white/5 hover:border-white/40 transition-all duration-300 flex items-center gap-2"
          >
            <Phone size={18} />
            Book a Call
          </a>
        </motion.div>

        {/* Floating indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-3 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ──────────── Services Section ──────────── */

function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-[#0B1120]">
      {/* Background subtle grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwRUE1RTkiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeInUp className="text-center mb-16 md:mb-20">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3">
            Full-Spectrum <span className="text-[#0EA5E9]">Consultancy</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-sm sm:text-base">
            Six integrated practices working in concert to deliver holistic, data-driven solutions across every layer of your business.
          </p>
        </FadeInUp>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc, i) => (
            <FadeInUp key={svc.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.06] transition-all duration-500 backdrop-blur-sm"
              >
                {/* Gradient corner accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-3xl bg-gradient-to-br ${svc.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-white mb-5 shadow-lg`}>
                  <svc.icon size={24} weight="bold" />
                </div>

                <h3 className="text-lg font-bold text-white mb-3">{svc.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{svc.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-white/5 text-white/40 text-[11px] font-medium border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── Stats Section ──────────── */

function StatsSection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#0B1120] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => (
            <FadeInUp key={stat.label} delay={i * 0.15}>
              <div className="text-center">
                <div className="relative inline-block">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0EA5E9]/0 via-[#0EA5E9] to-[#0EA5E9]/0 rounded-full" />
                </div>
                <p className="mt-4 text-white/50 text-sm font-medium tracking-wide">{stat.label}</p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── Interactive Dashboard Preview ──────────── */

function DashboardPreview() {
  return (
    <section className="relative py-24 md:py-32 bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center mb-16">
          <SectionLabel>Real-Time Intelligence</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3">
            See Your <span className="text-[#0EA5E9]">Operations</span> Live
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-sm sm:text-base">
            Our proprietary dashboard gives you bird's-eye visibility across logistics, finance, and field operations.
          </p>
        </FadeInUp>

        <FadeInUp>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40">
            <img
              src={IMAGES.bankingAnalytics}
              alt="Interactive analytics dashboard"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/60 via-transparent to-transparent" />
            {/* Overlay glow */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B1120] to-transparent" />
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

/* ──────────── Contact Section ──────────── */

function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated — in production, wire to Supabase or email service
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Info */}
          <FadeInUp>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 leading-tight">
              Let's Build{" "}
              <span className="text-[#0EA5E9]">Something</span> Powerful Together
            </h2>
            <p className="mt-4 text-white/50 text-sm sm:text-base leading-relaxed max-w-lg">
              Whether you need a data strategy, logistics overhaul, or market entry plan — our team is ready.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <Phone size={20} weight="bold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Phone</p>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-white hover:text-[#0EA5E9] transition-colors text-sm font-medium">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <Envelope size={20} weight="bold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Email</p>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-[#0EA5E9] transition-colors text-sm font-medium">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 flex items-center justify-center text-[#0EA5E9] shrink-0">
                  <MapPin size={20} weight="bold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Address</p>
                  <p className="text-white text-sm">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* Right: Form */}
          <FadeInUp delay={0.2}>
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
              <div className="space-y-5">
                <div>
                  <label className="block text-white/60 text-xs font-medium uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm focus:border-[#0EA5E9]/50 focus:outline-none focus:ring-1 focus:ring-[#0EA5E9]/30 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs font-medium uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm focus:border-[#0EA5E9]/50 focus:outline-none focus:ring-1 focus:ring-[#0EA5E9]/30 transition-all"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs font-medium uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 text-sm focus:border-[#0EA5E9]/50 focus:outline-none focus:ring-1 focus:ring-[#0EA5E9]/30 transition-all resize-none"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] text-white font-semibold text-sm hover:shadow-lg hover:shadow-[#0EA5E9]/25 transition-all duration-300"
                >
                  {submitted ? "Message Sent ✓" : "Send Message"}
                </button>
              </div>
            </form>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

/* ──────────── CTA Section ──────────── */

function CTASection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#0B1120] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <FadeInUp>
          <SectionLabel>Ready to Transform?</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 leading-tight">
            Don't Let Data Gather Dust.{" "}
            <span className="text-[#0EA5E9]">Let's Act.</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-sm sm:text-base">
            Every engagement starts with a no-obligation discovery call. We listen, we analyze, then we build.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${COMPANY_INFO.phone.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] text-white font-semibold text-sm hover:shadow-xl hover:shadow-[#0EA5E9]/30 transition-all duration-300 flex items-center gap-2"
            >
              <Handshake size={18} weight="bold" />
              Schedule a Consultation
            </a>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="px-8 py-3.5 rounded-full border border-white/20 text-white/80 font-semibold text-sm hover:bg-white/5 hover:border-white/40 transition-all duration-300 flex items-center gap-2"
            >
              <Phone size={18} />
              Call Us Now
            </a>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

/* ──────────── Main Home Page ──────────── */

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <DashboardPreview />
      <ContactSection />
      <CTASection />
    </>
  );
}