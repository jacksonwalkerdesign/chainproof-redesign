import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, ChevronRight, Lock, Shield, Cpu, Activity } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import dotsOverlay from "@/assets/dots.png";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { glassCard, glassCardElevated, GRAIN } from "@/lib/design";

const products = [
  {
    icon: Lock,
    title: "Deposit Insurance",
    body: "First-loss protection for digital asset deposits against smart contract exploits, protocol failures, and custodial insolvency events across DeFi and CeFi infrastructure.",
    featured: true,
    href: "/products#deposit-insurance",
  },
  {
    icon: Shield,
    title: "D&O Insurance",
    body: "Directors & Officers liability tailored for the distinct regulatory exposures of digital asset companies, covering regulatory investigations, securities claims, and derivative actions.",
    featured: false,
    href: "/products#dao-insurance",
  },
  {
    icon: Cpu,
    title: "Slashing Insurance",
    body: "First-party indemnification for validators and institutional stakers against financial losses arising from protocol-enforced slashing events on Proof-of-Stake networks.",
    featured: false,
    href: "/products#slashing-insurance",
  },
  {
    icon: Activity,
    title: "Crime Insurance",
    body: "Comprehensive first-party coverage against internal theft, social engineering, fraudulent instruction, and cyber-crime targeting digital asset treasuries and operational accounts.",
    featured: false,
    href: "/products#crime-insurance",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      <Nav />

      {/* Hero */}
      <section
        id="home"
        className="relative flex flex-col items-center justify-start min-h-[130vh] px-4 pt-[22vh] pb-20 text-center overflow-hidden"
      >
        <motion.img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          style={{ objectFit: "cover", objectPosition: "center center", filter: "hue-rotate(-30deg) saturate(0.85)" }}
          initial={{ scale: 1.04 }}
          animate={{ scale: 1.04, x: [0, 8, 2, -6, 0], y: [0, -3, 5, 2, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.55, 0.8, 1] }}
        />
        <div className="absolute inset-0 pointer-events-none z-[1]" style={{ background: "rgba(12,48,180,0.88)", mixBlendMode: "color" }} />
        <motion.div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{ background: "rgba(40,100,255,0.22)", mixBlendMode: "screen" }}
          animate={{ opacity: [1, 0.42, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none z-[1]" style={{ background: "linear-gradient(to bottom, transparent 0%, #000000 100%)" }} />
        <div className="absolute inset-0 pointer-events-none z-[2]" style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.04) 100%)" }} />
        <div className="absolute inset-0 w-full h-full pointer-events-none z-[3]" style={{ backgroundImage: `url(${dotsOverlay})`, backgroundRepeat: "repeat-y", backgroundSize: "100%", opacity: 0.45, mixBlendMode: "screen" }} />
        <div className="absolute inset-0 pointer-events-none z-[4]" style={{ backgroundImage: GRAIN, opacity: 0.055, mixBlendMode: "overlay" }} />

        <div className="flex flex-col items-center max-w-5xl mx-auto z-10">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-[100px] leading-[1.05] font-medium tracking-tight text-white mb-8"
            style={{ fontFeatureSettings: "'kern' 1", textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 0 20px rgba(77,218,255,0.25)" }}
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
              href="/products"
              className="cp-btn cp-btn-white flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-white rounded-full"
            >
              Explore coverage <span className="cp-arrow flex items-center"><ArrowRight className="w-4 h-4" /></span>
            </a>
            <a
              href="mailto:info@chainproof.co"
              className="cp-btn cp-btn-glass flex items-center gap-2 px-8 py-4 text-sm font-medium text-white rounded-full"
            >
              Request a conversation <span className="cp-arrow flex items-center"><ArrowRight className="w-4 h-4" /></span>
            </a>
          </motion.div>

          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: "easeOut" }}
          >
            <a
              href="/products#deposit-insurance"
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-300 rounded-full hover:bg-white/[0.08] transition-colors no-underline"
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
            </a>
            <p className="font-mono text-[10px] md:text-xs text-gray-400 tracking-wider">
              REGULATED BY THE BERMUDA MONETARY AUTHORITY &nbsp;·&nbsp; BERMUDA &nbsp;·&nbsp; EST. 2022
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="px-4 pt-16 pb-24 md:pt-20 md:pb-32">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white" style={{ fontFeatureSettings: "'kern' 1" }}>
              Products
            </h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">
              Specialist insurance capacity for the full spectrum of digital asset risk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map(({ icon: Icon, title, body, featured, href }, i) => (
              <a
                key={i}
                href={href}
                className="group relative p-8 rounded-2xl flex flex-col items-start transition-colors hover:bg-white/[0.02] no-underline"
                style={featured ? glassCardElevated : glassCard}
              >
                {featured && (
                  <span
                    className="absolute top-4 right-4 px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#4DDAFF] rounded-full"
                    style={{ background: "rgba(77,218,255,0.12)", border: "0.5px solid rgba(77,218,255,0.3)" }}
                  >
                    Featured
                  </span>
                )}
                <div className="p-3 mb-6 rounded-xl" style={featured ? glassCardElevated : glassCard}>
                  <Icon className={`w-6 h-6 ${featured ? "text-[#4DDAFF]" : "text-gray-300 group-hover:text-white transition-colors"}`} />
                </div>
                <h3 className={`mb-3 text-lg font-medium tracking-tight ${featured ? "text-white" : "text-gray-200 group-hover:text-white transition-colors"}`}>
                  {title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-8 flex-grow group-hover:text-gray-300 transition-colors">
                  {body}
                </p>
                <span
                  className={`flex items-center text-sm font-medium gap-1 group-hover:gap-2 transition-all ${
                    featured
                      ? "text-[#4DDAFF]"
                      : "text-gray-500 group-hover:text-gray-300"
                  }`}
                >
                  About {title}{" "}
                  <ArrowRight
                    className={`w-4 h-4 transition-opacity ${featured ? "opacity-60 group-hover:opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Why Chainproof */}
      <section className="px-4 pt-[48px] pb-32 md:pt-[80px] md:pb-[160px] bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: ShieldCheck,
                title: "Fully Regulated",
                body: "Licensed by the Bermuda Monetary Authority. We operate to strict capital adequacy, compliance, and transparency standards.",
              },
              {
                icon: Activity,
                title: "Onchain Expertise",
                body: "Our underwriting methodology evaluates smart contract code, protocol economics, and historical onchain data to price risk with precision.",
              },
              {
                icon: Lock,
                title: "Institutional Capacity",
                body: "Supported by leading global reinsurers, we provide meaningful policy limits to protect the largest digital asset custodians and protocols.",
              },
            ].map(({ icon: Icon, title, body }, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="mb-[24px] p-4 rounded-full" style={glassCard}>
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 text-xl font-medium text-white tracking-tight">{title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm max-w-[300px]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-32 md:py-48 border-t border-white/[0.06] text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,82,255,0.12) 0%, transparent 60%)" }} />
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6" style={{ fontFeatureSettings: "'kern' 1" }}>
            Protect your onchain capital today
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Bespoke insurance solutions structured around your digital asset exposure, risk profile, and operational environment.
          </p>
          <a
            href="mailto:inquiries@chainproof.co"
            className="cp-btn cp-btn-cyan inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-[#4DDAFF] rounded-full"
          >
            Request a quote <span className="cp-arrow flex items-center"><ArrowRight className="w-4 h-4" /></span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
