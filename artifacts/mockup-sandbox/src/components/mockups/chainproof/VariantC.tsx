import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, ChevronRight, Lock, Shield, Cpu, Activity, Mail } from "lucide-react";
import { ChainproofFooter } from "./_shared/ChainproofLayout";

export function VariantC() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      {/* Floating Nav */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav className="flex items-center justify-between w-full max-w-4xl px-4 py-3 bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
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
      <section id="home" className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-48 pb-32 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center max-w-5xl mx-auto z-10"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[100px] leading-[1.05] font-medium tracking-tight text-white mb-8">
            Deposit insurance for the onchain economy.
          </h1>
          <p className="max-w-2xl mb-12 text-lg md:text-xl text-gray-400 leading-relaxed font-medium">
            Institutional-grade coverage for DeFi protocols, digital asset custodians, and exchanges. Backed by global reinsurers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="flex items-center gap-2 px-8 py-4 text-sm font-medium text-black transition-transform bg-white rounded-full hover:scale-105">
              Get covered <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-8 py-4 text-sm font-medium text-white transition-colors bg-white/5 border border-white/10 rounded-full hover:bg-white/10">
              Read the documentation
            </button>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-300 border border-white/10 rounded-full bg-white/5 group hover:bg-white/10 transition-colors cursor-pointer">
              <span className="flex items-center justify-center w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              </span>
              Introducing DeFi Deposit Insurance
              <span className="mx-1 text-gray-500">·</span>
              <span className="flex items-center text-white group-hover:underline">
                Learn more <ChevronRight className="w-3 h-3 ml-1" />
              </span>
            </div>

            <p className="font-mono text-[10px] md:text-xs text-gray-500 tracking-wider">
              REGULATED BY THE BERMUDA MONETARY AUTHORITY &nbsp;·&nbsp; BERMUDA &nbsp;·&nbsp; EST. 2022
            </p>
          </div>
        </motion.div>
        
        {/* Very subtle noise/glow in the center behind hero text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none"></div>
      </section>

      {/* Lines of Business Section */}
      <section id="lines-of-business" className="px-4 py-32 md:py-48">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">Coverage products</h2>
            <p className="mt-4 text-gray-400">Comprehensive protection tailored for digital asset infrastructure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Elevated Lead Product */}
            <div className="group relative p-8 bg-[#0a0a0a] border border-white/20 rounded-2xl flex flex-col items-start transition-all hover:border-white/40 md:-mt-4 md:mb-4 shadow-[0_0_40px_rgba(255,255,255,0.03)] z-10">
              <div className="p-3 mb-6 bg-white/10 rounded-xl">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-3 text-lg font-medium text-white">Deposit Insurance</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-8 flex-grow">
                Protection against loss of digital assets due to smart contract exploits, hacks, or operational failures in DeFi and CeFi.
              </p>
              <button className="flex items-center text-sm font-medium text-white group-hover:gap-2 transition-all gap-1">
                Learn more <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>

            {/* Standard Products */}
            <div className="group p-8 bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col items-start transition-colors hover:border-white/20 hover:bg-[#111]">
              <div className="p-3 mb-6 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                <Shield className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
              </div>
              <h3 className="mb-3 text-lg font-medium text-gray-200 group-hover:text-white transition-colors">D&O Insurance</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-grow group-hover:text-gray-400 transition-colors">
                Directors & Officers liability coverage specialized for the unique regulatory and legal risks of Web3 companies.
              </p>
            </div>

            <div className="group p-8 bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col items-start transition-colors hover:border-white/20 hover:bg-[#111]">
              <div className="p-3 mb-6 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                <Cpu className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
              </div>
              <h3 className="mb-3 text-lg font-medium text-gray-200 group-hover:text-white transition-colors">Slashing Insurance</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-grow group-hover:text-gray-400 transition-colors">
                Mitigates financial loss for validators and delegators resulting from protocol-level slashing events on PoS networks.
              </p>
            </div>

            <div className="group p-8 bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col items-start transition-colors hover:border-white/20 hover:bg-[#111]">
              <div className="p-3 mb-6 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                <Activity className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
              </div>
              <h3 className="mb-3 text-lg font-medium text-gray-200 group-hover:text-white transition-colors">Crime Insurance</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-grow group-hover:text-gray-400 transition-colors">
                First-party protection against internal theft, social engineering, and cyber-crime targeting digital asset treasuries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Chainproof Section */}
      <section className="px-4 py-32 md:py-48 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="flex flex-col items-start">
              <div className="mb-6 border border-white/10 p-4 rounded-full">
                <ShieldCheck className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-xl font-medium text-white">Fully Regulated</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Licensed by the Bermuda Monetary Authority. We operate with strict compliance, capital requirements, and transparency standards.
              </p>
            </div>

            <div className="flex flex-col items-start">
              <div className="mb-6 border border-white/10 p-4 rounded-full">
                <Activity className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-xl font-medium text-white">Onchain Expertise</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Our underwriting engine evaluates smart contract code, protocol economics, and historical onchain data to price risk accurately.
              </p>
            </div>

            <div className="flex flex-col items-start">
              <div className="mb-6 border border-white/10 p-4 rounded-full">
                <Lock className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-xl font-medium text-white">Deep Capacity</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Backed by leading global reinsurers. We provide meaningful limits to secure even the largest digital asset custodians and protocols.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="px-4 py-32 md:py-48 border-t border-white/5">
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
              { role: "Head of Compliance", dept: "Legal", loc: "Bermuda" }
            ].map((job, i) => (
              <a 
                key={i} 
                href="#" 
                className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-white/5 hover:bg-white/[0.02] transition-colors -mx-4 px-4 rounded-lg"
              >
                <div className="mb-2 md:mb-0">
                  <h4 className="text-lg font-medium text-white group-hover:text-gray-200 transition-colors">{job.role}</h4>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
                  <span className="w-24">{job.dept}</span>
                  <span className="w-32 text-right">{job.loc}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 p-4 border border-white/10 rounded-xl bg-white/5 w-fit">
            <Mail className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-300">Don't see a fit? Reach out at <a href="mailto:careers@chainproof.co" className="text-white hover:underline">careers@chainproof.co</a></span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-32 md:py-48 border-t border-white/5 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
            Secure your protocol today.
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Get comprehensive coverage tailored to your specific risk profile.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-black transition-transform bg-white rounded-full hover:scale-105">
            Request a quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer using shared layout but overriding to pure black */}
      <ChainproofFooter 
        bgClass="bg-black" 
        borderClass="border-white/10" 
        textClass="text-gray-500" 
        linkClass="text-gray-400 hover:text-white transition-colors"
        logoClass="text-white"
      />
    </div>
  );
}
