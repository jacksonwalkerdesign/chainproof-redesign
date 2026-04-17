import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Shield, Lock, Fingerprint, Mail } from "lucide-react";
import { ChainproofNav, ChainproofFooter } from "./_shared/ChainproofLayout";
import heroBg from "@/assets/hero-bg.png";
import dotsOverlay from "@/assets/dots_1776449895128.png";

const GRAIN = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.38' numOctaves='4' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)' opacity='1'/></svg>")`;

const glassCardCyan = {
  background: "rgba(5,10,30,0.45)",
  boxShadow: "inset 0 1px 0 rgba(77,218,255,0.14), 0 0 0 0.5px rgba(77,218,255,0.12)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

const glassCard = {
  background: "rgba(255,255,255,0.025)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.09), 0 0 0 0.5px rgba(255,255,255,0.05)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

const glassButton = {
  background: "rgba(255,255,255,0.03)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 0.5px rgba(255,255,255,0.07)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

export function VariantB() {
  return (
    <div className="min-h-screen bg-[#000000] text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <ChainproofNav
        linkClass="text-white/70 hover:text-[#4DDAFF] text-sm font-medium uppercase tracking-widest transition-colors"
        ctaClass="bg-[#4DDAFF] hover:bg-white text-black font-semibold rounded-sm border-0 text-xs uppercase tracking-widest px-5 py-2 transition-colors"
        logoAccentClass="text-[#4DDAFF]"
      />

      <main>
        {/* Hero Section */}
        <section id="home" className="pt-44 pb-16 px-6 border-b border-white/[0.06] relative overflow-hidden min-h-[130vh]">

          {/* Hero background image — slow drift animation */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-0"
            style={{
              backgroundImage: `url(${heroBg})`,
              backgroundSize: "cover",
              backgroundPosition: "left center",
              backgroundRepeat: "no-repeat",
              filter: "hue-rotate(-30deg) saturate(0.85)",
            }}
            initial={{ scale: 1.04 }}
            animate={{ scale: 1.04, x: [0, 8, 2, -6, 0], y: [0, -3, 5, 2, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.55, 0.8, 1] }}
          />

          {/* Color-replace overlay — imposes deep navy hue across entire image */}
          <div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{ background: "rgba(12, 48, 180, 0.88)", mixBlendMode: "color" }}
          />

          {/* Electric blue glow — breathing animation */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{ background: "rgba(40, 100, 255, 0.22)", mixBlendMode: "screen" }}
            animate={{ opacity: [1, 0.42, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Bottom fade — blends image edge into page background */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none z-[1]"
            style={{
              background: "linear-gradient(to bottom, transparent 0%, #000000 100%)",
            }}
          />

          {/* Scrim — light veil so gradient colours stay vivid, text still readable */}
          <div
            className="absolute inset-0 pointer-events-none z-[2]"
            style={{
              background: "linear-gradient(to right, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.04) 100%)",
            }}
          />

          {/* Dots overlay — tiling div so dots stay square at natural aspect ratio */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
            style={{
              backgroundImage: `url(${dotsOverlay})`,
              backgroundRepeat: "repeat",
              backgroundSize: "320px",
              opacity: 0.45,
              mixBlendMode: "screen",
            }}
          />

          {/* Film-stock grain on top */}
          <div
            className="absolute inset-0 pointer-events-none z-[4]"
            style={{ backgroundImage: GRAIN, opacity: 0.055, mixBlendMode: "overlay" }}
          />

          <motion.div
            className="max-w-6xl mx-auto relative z-10"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.08 } } }}
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4DDAFF]/30 bg-[#4DDAFF]/10 text-[#4DDAFF] text-xs font-semibold tracking-widest mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4DDAFF]" />
                REGULATED · INSTITUTIONAL · WEB3
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-tight mb-6 max-w-4xl"
              style={{
                fontFeatureSettings: "'kern' 1",
                textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 0 20px rgba(77,218,255,0.25)",
              }}
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: "easeOut" } } }}
            >
              Institutional-grade<br />crypto insurance
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed"
              style={{ textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
            >
              Deposit insurance and institutional-grade coverage for DeFi protocols and exchanges — from a regulated
              insurer purpose-built for digital assets.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4 mb-16"
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } }}
            >
              <button className="bg-[#4DDAFF] hover:bg-white text-black px-6 py-3 rounded font-semibold transition-colors">
                Explore Coverage
              </button>
              <button
                className="px-6 py-3 rounded font-semibold transition-colors text-slate-50 hover:bg-white/[0.05]"
                style={glassButton}
              >
                View Underwriting Metrics
              </button>
            </motion.div>

            {/* Metrics Row — high-refraction glass cards */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } }}
            >
              {[
                { label: "Insurance Products", value: "4", icon: Activity },
                { label: "Status", value: "Regulated Insurer", icon: Shield },
                { label: "Architecture", value: "Web3 Native", icon: Lock },
                { label: "Capacity", value: "$50M+", icon: Fingerprint },
              ].map((stat, i) => (
                <div key={i} className="p-6 flex flex-col gap-2 rounded" style={glassCardCyan}>
                  <stat.icon className="h-5 w-5 text-[#4DDAFF]" />
                  <span className="text-2xl font-bold text-slate-50 mt-2 tracking-tight">{stat.value}</span>
                  <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Lines of Business Section */}
        <section id="lines-of-business" className="py-20 px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <h2
              className="text-xl font-semibold text-slate-50 mb-12 flex items-center gap-4 tracking-widest uppercase text-sm"
            >
              <span className="w-12 h-px bg-slate-700" />
              Lines of Business
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Featured — Deposit Insurance */}
              <div
                className="md:col-span-2 p-10 md:p-14 relative overflow-hidden group rounded-sm"
                style={{
                  background: "rgba(255,255,255,0.025)",
                  boxShadow: "inset 0 1px 0 rgba(77,218,255,0.22), 0 0 0 0.5px rgba(77,218,255,0.1)",
                  backdropFilter: "blur(50px)",
                  WebkitBackdropFilter: "blur(50px)",
                }}
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.07]">
                  <Shield className="w-64 h-64 text-[#4DDAFF]" />
                </div>
                <div className="relative z-10 flex flex-col justify-between min-h-[280px]">
                  <div
                    className="inline-block px-3 py-1 text-[#4DDAFF] text-xs font-bold uppercase tracking-widest mb-8 w-fit rounded-sm"
                    style={glassCardCyan}
                  >
                    Flagship Product
                  </div>
                  <div>
                    <h3
                      className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-5"
                      style={{ fontFeatureSettings: "'kern' 1" }}
                    >
                      Deposit Insurance
                    </h3>
                    <p className="text-slate-400 max-w-lg mb-8 leading-relaxed">
                      Protecting institutional deposits in smart contracts, exchanges, and custodians against hacks,
                      exploits, and technical failures.
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 text-[#4DDAFF] font-semibold hover:text-white transition-colors text-sm">
                      View coverage details <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Secondary cards */}
              <div className="flex flex-col gap-4">
                {[
                  {
                    title: "D&O Insurance",
                    desc: "Directors and Officers liability for DAO contributors and web3 founders.",
                  },
                  {
                    title: "Slashing Insurance",
                    desc: "Protection for validators against unintended slashing penalties.",
                  },
                  {
                    title: "Crime Insurance",
                    desc: "First-party coverage against theft, hacks, and unauthorized transfers.",
                  },
                ].map(({ title, desc }) => (
                  <div
                    key={title}
                    className="p-6 flex-1 flex flex-col justify-between group transition-colors hover:bg-white/[0.02] rounded-sm"
                    style={glassCard}
                  >
                    <h3 className="text-lg font-bold text-slate-50 tracking-tight mb-3">{title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">{desc}</p>
                    <a href="#" className="inline-flex items-center gap-1.5 text-slate-400 group-hover:text-[#4DDAFF] transition-colors text-xs font-semibold uppercase tracking-widest">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Chainproof Section */}
        <section className="py-20 px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <h2
              className="text-3xl font-bold text-slate-50 mb-12 tracking-tight"
              style={{ fontFeatureSettings: "'kern' 1" }}
            >
              Infrastructure & Compliance
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[
                {
                  icon: Shield,
                  title: "Regulated Insurer",
                  body: "Licensed by the Bermuda Monetary Authority — delivering the legal certainty and institutional trust that digital asset coverage demands.",
                },
                {
                  icon: Lock,
                  title: "Institutional Grade",
                  body: "Backed by traditional reinsurance capital, providing reliable, non-correlated capacity for massive crypto native risks.",
                },
                {
                  icon: Activity,
                  title: "Data-Driven Underwriting",
                  body: "Proprietary risk assessment models utilizing on-chain analytics, formal verification, and economic simulations.",
                },
              ].map(({ icon: Icon, title, body }, i) => (
                <div key={i} className="space-y-4">
                  <div
                    className="h-10 w-10 rounded flex items-center justify-center"
                    style={glassCardCyan}
                  >
                    <Icon className="h-5 w-5 text-[#4DDAFF]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-50 tracking-tight">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Careers Section */}
        <section id="careers" className="py-20 px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-50 mb-2 tracking-tight">Open Positions</h2>
              <p className="text-slate-400">Join our engineering and actuarial teams.</p>
            </div>

            <div className="rounded overflow-hidden" style={glassCard}>
              <div
                className="grid grid-cols-12 gap-4 p-4 border-b text-xs font-semibold text-slate-400 uppercase tracking-wider"
                style={{
                  borderColor: "rgba(255,255,255,0.06)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <div className="col-span-5 md:col-span-6">Role</div>
                <div className="col-span-4 md:col-span-3">Department</div>
                <div className="col-span-3 md:col-span-3">Location</div>
              </div>

              <div>
                {[
                  { title: "Senior Smart Contract Auditor", dept: "Security", loc: "Remote / Global" },
                  { title: "Quantitative Actuary (DeFi)", dept: "Risk", loc: "New York / Remote" },
                  { title: "Protocol Integration Engineer", dept: "Engineering", loc: "London / Remote" },
                  { title: "Institutional Sales Director", dept: "Go-to-Market", loc: "New York" },
                ].map((job, i) => (
                  <a
                    key={i}
                    href="#"
                    className="grid grid-cols-12 gap-4 p-4 items-center group transition-colors hover:bg-white/[0.03]"
                    style={{
                      borderTop: i > 0 ? "0.5px solid rgba(255,255,255,0.06)" : undefined,
                    }}
                  >
                    <div className="col-span-5 md:col-span-6 font-medium text-slate-300 group-hover:text-[#4DDAFF] transition-colors">
                      {job.title}
                    </div>
                    <div className="col-span-4 md:col-span-3 text-sm text-slate-400">{job.dept}</div>
                    <div className="col-span-3 md:col-span-3 text-sm text-slate-400 flex justify-between items-center">
                      {job.loc}
                      <ArrowRight className="h-4 w-4 text-slate-700 group-hover:text-[#4DDAFF] opacity-0 group-hover:opacity-100 transition-all hidden md:block" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-24 px-6 border-b border-white/[0.06] relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at right top, rgba(0,82,255,0.1) 0%, transparent 60%)",
            }}
          />

          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="flex-1">
              <h2
                className="text-4xl md:text-5xl font-bold text-slate-50 mb-4 leading-tight tracking-tight"
                style={{ fontFeatureSettings: "'kern' 1" }}
              >
                Ready to secure your protocol?
              </h2>
              <p className="text-lg text-slate-400">
                Speak with our risk specialists to design a custom coverage program.
              </p>
            </div>

            <div className="flex-shrink-0 flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <button className="w-full sm:w-auto bg-[#4DDAFF] hover:bg-white text-black px-8 py-4 rounded font-bold text-lg transition-colors">
                Get in touch
              </button>
              <div
                className="flex items-center gap-2 text-slate-400 text-sm font-mono px-4 py-4 rounded w-full sm:w-auto justify-center"
                style={glassCard}
              >
                <Mail className="h-4 w-4" />
                inquiries@chainproof.co
              </div>
            </div>
          </div>
        </section>
      </main>

      <ChainproofFooter
        bgClass="bg-[#050505]"
        borderClass="border-white/[0.06]"
        textClass="text-slate-400"
        linkClass="text-slate-400 hover:text-[#4DDAFF] transition-colors"
        logoClass="text-slate-400"
      />
    </div>
  );
}
