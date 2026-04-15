import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function VariantE() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" strokeWidth={2} />
          <span className="text-xs font-semibold tracking-wide">Chainproof</span>
        </div>
        <div className="flex items-center gap-8 text-[11px] font-medium tracking-wide uppercase text-white/70">
          <a href="#lines" className="hidden sm:block hover:text-white transition-colors">Lines of Business</a>
          <a href="#careers" className="hidden sm:block hover:text-white transition-colors">Careers</a>
          <a href="#contact" className="text-white hover:opacity-70 transition-opacity">Get in touch</a>
        </div>
      </nav>

      <main className="px-8 md:px-16 lg:px-24">
        {/* Hero */}
        <section className="relative min-h-[90vh] flex flex-col justify-end pb-32 pt-40">
          {/* Metadata Top Right */}
          <div className="absolute top-32 right-0 md:right-8 flex flex-col gap-1 text-right text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">
            <span>Regulated</span>
            <span>BMA</span>
            <span>Est. 2022</span>
          </div>

          <div className="pl-0 md:pl-10 lg:pl-16 max-w-5xl">
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="text-6xl md:text-8xl lg:text-[120px] leading-[0.9] font-black tracking-tight mb-12"
            >
              Deposit insurance<br />for digital assets.
            </motion.h1>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-8 md:gap-16">
              <p className="text-white/50 text-sm md:text-base max-w-md">
                Institutional-grade protection for the decentralized economy. Backed by capital, driven by code.
              </p>
              
              <div className="flex items-center gap-6">
                <a href="#contact" className="text-xs uppercase tracking-widest border-b border-white/30 pb-1 hover:border-white transition-colors">
                  Contact Us
                </a>
                <a href="#learn" className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors">
                  Learn More <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 01 Lines of Business */}
        <section id="lines" className="py-32 relative">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-8 md:gap-16">
            <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">
              01 — Lines
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-16">Lines of business</h2>
              
              <div className="flex flex-col">
                <div className="group border-t border-white/10 py-10 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white group-hover:pl-4 transition-all duration-300">Deposit Insurance</h3>
                  <p className="text-white/50 text-sm max-w-xs md:text-right">Protection against smart contract exploits and governance attacks.</p>
                </div>
                
                <div className="group border-t border-white/10 py-10 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white/40 group-hover:text-white group-hover:pl-4 transition-all duration-300">D&O Insurance</h3>
                  <p className="text-white/50 text-sm max-w-xs md:text-right">Directors and Officers liability for decentralized autonomous organizations.</p>
                </div>

                <div className="group border-t border-white/10 py-10 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white/40 group-hover:text-white group-hover:pl-4 transition-all duration-300">Slashing Insurance</h3>
                  <p className="text-white/50 text-sm max-w-xs md:text-right">Coverage for validator operational failures and network penalties.</p>
                </div>

                <div className="group border-t border-b border-white/10 py-10 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white/40 group-hover:text-white group-hover:pl-4 transition-all duration-300">Crime Insurance</h3>
                  <p className="text-white/50 text-sm max-w-xs md:text-right">Fidelity bonds covering internal theft, fraud, and social engineering.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 Why Chainproof */}
        <section className="py-32 relative">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-8 md:gap-16">
            <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">
              02 — Why
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-16">Why Chainproof</h2>
              
              <div className="flex flex-col gap-12">
                <div className="flex gap-6">
                  <div className="text-[10px] tracking-widest font-mono text-white/30 mt-1.5">01</div>
                  <p className="text-xl md:text-2xl text-white/80 max-w-2xl font-light leading-snug">
                    Quantifiable risk models developed by leading quantitative analysts and security researchers.
                  </p>
                </div>
                <div className="flex gap-6">
                  <div className="text-[10px] tracking-widest font-mono text-white/30 mt-1.5">02</div>
                  <p className="text-xl md:text-2xl text-white/80 max-w-2xl font-light leading-snug">
                    Regulated under the Bermuda Monetary Authority, providing institutional certainty.
                  </p>
                </div>
                <div className="flex gap-6">
                  <div className="text-[10px] tracking-widest font-mono text-white/30 mt-1.5">03</div>
                  <p className="text-xl md:text-2xl text-white/80 max-w-2xl font-light leading-snug">
                    Backed by global reinsurers to guarantee payout liquidity during systemic market events.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 Protocols */}
        <section className="py-32 relative">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-8 md:gap-16">
            <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">
              03 — Coverage
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-12">Protocols covered</h2>
              <div className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white/20 leading-[1.1]">
                Ethereum <span className="text-white/5">&middot;</span> Solana <span className="text-white/5">&middot;</span> Arbitrum <span className="text-white/5">&middot;</span> Avalanche <span className="text-white/5">&middot;</span> Base <span className="text-white/5">&middot;</span> Polygon <span className="text-white/5">&middot;</span> Optimism
              </div>
            </div>
          </div>
        </section>

        {/* 04 Careers */}
        <section id="careers" className="py-32 relative">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-8 md:gap-16">
            <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">
              04 — Careers
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-16">Careers</h2>
              
              <div className="flex flex-col">
                <div className="group border-t border-white/10 py-8 flex items-baseline justify-between">
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white/60 group-hover:text-white transition-colors">Actuary</h3>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">Remote</p>
                </div>
                <div className="group border-t border-white/10 py-8 flex items-baseline justify-between">
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white/60 group-hover:text-white transition-colors">Smart Contract Auditor</h3>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">London</p>
                </div>
                <div className="group border-t border-b border-white/10 py-8 flex items-baseline justify-between">
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white/60 group-hover:text-white transition-colors">Underwriter</h3>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-mono">New York</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-8 md:px-16 lg:px-24 py-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-white/50" />
          <span className="text-xs text-white/50 font-medium">Regulated by the Bermuda Monetary Authority</span>
        </div>
        <div className="text-xs text-white/30 font-mono tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Chainproof
        </div>
      </footer>
    </div>
  );
}
