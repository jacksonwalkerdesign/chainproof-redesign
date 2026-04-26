import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, ChevronRight, Lock, Shield, Cpu, Activity, Mail } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import dotsOverlay from "@/assets/dots.png";

const GRAIN = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.38' numOctaves='4' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)' opacity='1'/></svg>")`;

const glassCard = {
  background: "rgba(255,255,255,0.05)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 0 0 0.5px rgba(255,255,255,0.08)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

const glassCardElevated = {
  background: "rgba(255,255,255,0.05)",
  boxShadow: "inset 0 1px 0 rgba(77,218,255,0.3), 0 0 0 0.5px rgba(77,218,255,0.12)",
  backdropFilter: "blur(50px)",
  WebkitBackdropFilter: "blur(50px)",
} as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">

      {/* Floating Nav */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav
          className="flex items-center justify-between w-full max-w-4xl px-4 py-3 rounded-full shadow-2xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 0 0 0.5px rgba(255,255,255,0.1)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="flex items-center gap-2 pl-2">
            <ShieldCheck className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold tracking-tight text-white">Chainproof</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {[
              { label: "Home", href: "#home" },
              { label: "Lines of Business", href: "#lines-of-business" },
              { label: "Careers", href: "#careers" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center pr-1">
            <a
              href="#contact"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-black transition-colors bg-white rounded-full hover:bg-gray-100"
            >
              Get in touch <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex flex-col items-center justify-start min-h-[130vh] px-4 pt-[22vh] pb-48 text-center overflow-hidden"
      >
        {/* Hero background image */}
        <motion.img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          style={{ objectFit: "cover", objectPosition: "center center", filter: "hue-rotate(-30deg) saturate(0.85)" }}
          initial={{ scale: 1.04 }}
          animate={{ scale: 1.04, x: [0, 8, 2, -6, 0], y: [0, -3, 5, 2, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.55, 0.8, 1] }}
        />

        {/* Color-replace overlay */}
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

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none z-[1]"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #000000 100%)" }}
        />

        {/* Scrim */}
        <div
          className="absolute inset-0 pointer-events-none z-[2]"
          style={{
            background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.04) 100%)",
          }}
        />

        {/* Dots overlay */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
          style={{
            backgroundImage: `url(${dotsOverlay})`,
            backgroundRepeat: "repeat-y",
            backgroundSize: "100%",
            opacity: 0.45,
            mixBlendMode: "screen",
          }}
        />

        {/* Film-stock grain */}
        <div
          className="absolute inset-0 pointer-events-none z-[4]"
          style={{ backgroundImage: GRAIN, opacity: 0.055, mixBlendMode: "overlay" }}
        />

        <div className="flex flex-col items-center max-w-5xl mx-auto z-10">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-[100px] leading-[1.05] font-medium tracking-tight text-white mb-8"
            style={{
              fontFeatureSettings: "'kern' 1",
              textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 0 20px rgba(77,218,255,0.25)",
            }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.05, ease: "easeOut" }}
          >
            Institutional-grade<br />crypto insurance
          </motion.h1>

          <motion.p
            className="max-w-2xl mb-12 text-lg md:text-xl text-white/80 leading-relaxed font-medium"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: "easeOut" }}
          >
            Chainproof is a Bermuda-regulated insurer providing institutional-grade deposit insurance for digital assets in DeFi, alongside coverage for slashing, custody, crime, and D&amp;O exposures.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: "easeOut" }}
          >
            <a
              href="#lines-of-business"
              className="flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-white rounded-full hover:bg-gray-100 transition-colors"
            >
              Explore coverage <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 text-sm font-medium text-white rounded-full transition-colors hover:bg-white/[0.06]"
              style={glassCard}
            >
              Request a conversation
            </a>
          </motion.div>

          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: "easeOut" }}
          >
            <div
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-300 rounded-full cursor-pointer hover:bg-white/[0.08] transition-colors"
              style={glassCard}
            >
              <span className="flex items-center justify-center w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </span>
              Introducing DeFi Deposit Insurance
              <span className="mx-1 text-gray-400">·</span>
              <span className="flex items-center text-white hover:underline">
                Learn more <ChevronRight className="w-3 h-3 ml-1" />
              </span>
            </div>

            <p className="font-mono text-[10px] md:text-xs text-gray-400 tracking-wider">
              REGULATED BY THE BERMUDA MONETARY AUTHORITY &nbsp;·&nbsp; BERMUDA &nbsp;·&nbsp; EST. 2022
            </p>
          </motion.div>
        </div>
      </section>

      {/* Lines of Business Section */}
      <section id="lines-of-business" className="px-4 py-32 md:py-48">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <h2
              className="text-3xl md:text-4xl font-medium tracking-tight text-white"
              style={{ fontFeatureSettings: "'kern' 1" }}
            >
              Coverage products
            </h2>
            <p className="mt-4 text-gray-400">Comprehensive protection tailored for digital asset infrastructure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Elevated Lead Product */}
            <div
              className="group relative p-8 rounded-2xl flex flex-col items-start transition-colors z-10 hover:bg-white/[0.02]"
              style={glassCardElevated}
            >
              {/* Featured pill */}
              <span className="absolute top-4 right-4 px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#4DDAFF] rounded-full" style={{ background: "rgba(77,218,255,0.12)", border: "0.5px solid rgba(77,218,255,0.3)" }}>
                Featured
              </span>
              <div className="p-3 mb-6 rounded-xl" style={glassCardElevated}>
                <Lock className="w-6 h-6 text-[#4DDAFF]" />
              </div>
              <h3 className="mb-3 text-lg font-medium text-white tracking-tight">Deposit Insurance</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-8 flex-grow">
                Protection against loss of digital assets due to smart contract exploits, hacks, or operational
                failures in DeFi and CeFi.
              </p>
              <button className="flex items-center text-sm font-medium text-[#4DDAFF] gap-1 group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>

            {/* Standard Products */}
            {[
              {
                icon: Shield,
                title: "D&O Insurance",
                body: "Directors & Officers liability coverage specialized for the unique regulatory and legal risks of Web3 companies.",
              },
              {
                icon: Cpu,
                title: "Slashing Insurance",
                body: "Mitigates financial loss for validators and delegators resulting from protocol-level slashing events on PoS networks.",
              },
              {
                icon: Activity,
                title: "Crime Insurance",
                body: "First-party protection against internal theft, social engineering, and cyber-crime targeting digital asset treasuries.",
              },
            ].map(({ icon: Icon, title, body }, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl flex flex-col items-start transition-colors hover:bg-white/[0.03]"
                style={glassCard}
              >
                <div className="p-3 mb-6 rounded-xl" style={glassCard}>
                  <Icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                </div>
                <h3 className="mb-3 text-lg font-medium text-gray-200 group-hover:text-white transition-colors tracking-tight">
                  {title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-8 flex-grow group-hover:text-gray-300 transition-colors">
                  {body}
                </p>
                <button className="flex items-center text-sm font-medium text-gray-500 gap-1 group-hover:gap-2 group-hover:text-gray-300 transition-all">
                  Learn more <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Chainproof Section */}
      <section className="px-4 py-32 md:py-48 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: ShieldCheck,
                title: "Fully Regulated",
                body: "Licensed by the Bermuda Monetary Authority. We operate with strict compliance, capital requirements, and transparency standards.",
              },
              {
                icon: Activity,
                title: "Onchain Expertise",
                body: "Our underwriting engine evaluates smart contract code, protocol economics, and historical onchain data to price risk accurately.",
              },
              {
                icon: Lock,
                title: "Deep Capacity",
                body: "Backed by leading global reinsurers. We provide meaningful limits to secure even the largest digital asset custodians and protocols.",
              },
            ].map(({ icon: Icon, title, body }, i) => (
              <div key={i} className="flex flex-col items-start">
                <div className="mb-6 p-4 rounded-full" style={glassCard}>
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 text-xl font-medium text-white tracking-tight">{title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="px-4 py-32 md:py-48 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">Join the team</h2>
            <p className="mt-4 text-gray-400">Help us underwrite the future of finance.</p>
          </div>

          <div className="flex flex-col mb-12">
            {[
              { role: "Smart Contract Underwriter", dept: "Risk", loc: "Remote / Global" },
              { role: "Actuary, Digital Assets", dept: "Actuarial", loc: "Remote / US" },
              { role: "Senior Rust Developer", dept: "Engineering", loc: "Remote / Global" },
              { role: "Head of Compliance", dept: "Legal", loc: "Bermuda" },
            ].map((job, i) => (
              <a
                key={i}
                href="mailto:careers@chainproof.co"
                className="group flex flex-col md:flex-row md:items-center justify-between py-6 -mx-4 px-4 rounded-lg transition-colors hover:bg-white/[0.02]"
                style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
              >
                <div className="mb-2 md:mb-0">
                  <h4 className="text-lg font-medium text-white group-hover:text-[#4DDAFF] transition-colors tracking-tight">
                    {job.role}
                  </h4>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-400 font-medium">
                  <span className="w-24">{job.dept}</span>
                  <span className="w-32 text-right">{job.loc}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl w-fit" style={glassCard}>
            <Mail className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-300">
              Don't see a fit? Reach out at{" "}
              <a href="mailto:careers@chainproof.co" className="text-white hover:underline">
                careers@chainproof.co
              </a>
            </span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="px-4 py-32 md:py-48 border-t border-white/[0.06] text-center relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 0%, rgba(0,82,255,0.12) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-2xl mx-auto relative z-10">
          <h2
            className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6"
            style={{ fontFeatureSettings: "'kern' 1" }}
          >
            Secure your protocol today.
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Get comprehensive coverage tailored to your specific risk profile.
          </p>
          <a
            href="mailto:inquiries@chainproof.co"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-[#4DDAFF] rounded-full hover:bg-white transition-colors"
          >
            Request a quote <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12 px-6 bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-base font-bold tracking-tight uppercase text-slate-300">Chainproof</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
              {[
                { label: "Home", href: "#home" },
                { label: "Lines of Business", href: "#lines-of-business" },
                { label: "Careers", href: "#careers" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms", href: "#" },
              ].map(({ label, href }) => (
                <a key={label} href={href} className="text-gray-400 hover:text-white transition-colors">
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <p>&copy; {new Date().getFullYear()} Chainproof Insurance Ltd. All rights reserved.</p>
            <p className="mt-1 text-xs opacity-70">
              Chainproof Insurance Ltd is regulated by the Bermuda Monetary Authority.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
