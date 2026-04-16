import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, ChevronRight, Lock, Shield, Cpu, Activity, Mail } from "lucide-react";
import { ChainproofFooter } from "./_shared/ChainproofLayout";

export function VariantC() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      {/* Floating Nav — Liquid Glass */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav
          className="flex items-center justify-between w-full max-w-4xl px-4 py-3 rounded-full shadow-2xl"
          style={{
            background: "rgba(10,10,10,0.55)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "0.5px solid rgba(255,255,255,0.12)",
          }}
        >
          <div className="flex items-center gap-2 pl-2">
            <ShieldCheck className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold tracking-tight text-white">Chainproof</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {["Home", "Lines of Business", "Careers"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center pr-1">
            <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-black transition-colors bg-white rounded-full hover:bg-gray-100">
              Get in touch <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-48 pb-32 text-center overflow-hidden"
      >
        {/* Static atmospheric glow blob — behind headline */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(99,130,255,0.22) 0%, rgba(6,182,212,0.08) 50%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col items-center max-w-5xl mx-auto z-10"
        >
          <h1
            className="text-6xl md:text-8xl lg:text-[100px] leading-[1.05] font-medium tracking-tight text-white mb-8"
            style={{ fontFeatureSettings: "'kern' 1" }}
          >
            Deposit insurance for the onchain economy.
          </h1>
          <p className="max-w-2xl mb-12 text-lg md:text-xl text-gray-400 leading-relaxed font-medium">
            Institutional-grade coverage for DeFi protocols, digital asset custodians, and exchanges. Backed by global reinsurers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-white rounded-full hover:bg-gray-100 transition-colors">
              Get covered <ArrowRight className="w-4 h-4" />
            </button>
            <button
              className="flex items-center gap-2 px-8 py-4 text-sm font-medium text-white rounded-full transition-colors hover:bg-white/10"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "0.5px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              Read the documentation
            </button>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-300 rounded-full cursor-pointer hover:bg-white/10 transition-colors"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "0.5px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              <span className="flex items-center justify-center w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </span>
              Introducing DeFi Deposit Insurance
              <span className="mx-1 text-gray-500">·</span>
              <span className="flex items-center text-white hover:underline">
                Learn more <ChevronRight className="w-3 h-3 ml-1" />
              </span>
            </div>

            <p className="font-mono text-[10px] md:text-xs text-gray-500 tracking-wider">
              REGULATED BY THE BERMUDA MONETARY AUTHORITY &nbsp;·&nbsp; BERMUDA &nbsp;·&nbsp; EST. 2022
            </p>
          </div>
        </motion.div>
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
              className="group relative p-8 rounded-2xl flex flex-col items-start transition-all md:-mt-4 md:mb-4 z-10"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "0.5px solid rgba(255,255,255,0.2)",
                boxShadow: "0 0 40px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="p-3 mb-6 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "0.5px solid rgba(255,255,255,0.15)",
                }}
              >
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-3 text-lg font-medium text-white tracking-tight">Deposit Insurance</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-8 flex-grow">
                Protection against loss of digital assets due to smart contract exploits, hacks, or operational failures in DeFi and CeFi.
              </p>
              <button className="flex items-center text-sm font-medium text-white gap-1 hover:gap-2 transition-all">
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
                className="group p-8 rounded-2xl flex flex-col items-start transition-all"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  border: "0.5px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                <div
                  className="p-3 mb-6 rounded-xl transition-colors"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "0.5px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <Icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                </div>
                <h3 className="mb-3 text-lg font-medium text-gray-200 group-hover:text-white transition-colors tracking-tight">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-grow group-hover:text-gray-400 transition-colors">
                  {body}
                </p>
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
                <div
                  className="mb-6 p-4 rounded-full"
                  style={{
                    border: "0.5px solid rgba(255,255,255,0.12)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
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
                href="#"
                className="group flex flex-col md:flex-row md:items-center justify-between py-6 -mx-4 px-4 rounded-lg transition-colors"
                style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "")}
              >
                <div className="mb-2 md:mb-0">
                  <h4 className="text-lg font-medium text-white group-hover:text-gray-200 transition-colors tracking-tight">
                    {job.role}
                  </h4>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
                  <span className="w-24">{job.dept}</span>
                  <span className="w-32 text-right">{job.loc}</span>
                </div>
              </a>
            ))}
          </div>

          <div
            className="flex items-center gap-3 p-4 rounded-xl w-fit"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "0.5px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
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
      <section className="px-4 py-32 md:py-48 border-t border-white/[0.06] text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6"
            style={{ fontFeatureSettings: "'kern' 1" }}
          >
            Secure your protocol today.
          </h2>
          <p className="text-xl text-gray-400 mb-12">Get comprehensive coverage tailored to your specific risk profile.</p>
          <button className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-white rounded-full hover:bg-gray-100 transition-colors">
            Request a quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <ChainproofFooter
        bgClass="bg-black"
        borderClass="border-white/[0.06]"
        textClass="text-gray-500"
        linkClass="text-gray-400 hover:text-white transition-colors"
        logoClass="text-white"
      />
    </div>
  );
}
