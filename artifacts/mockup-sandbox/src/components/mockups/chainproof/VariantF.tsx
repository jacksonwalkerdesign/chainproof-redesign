import React from "react";
import { ShieldCheck, Shield, Check, ArrowRight, Lock, FileText, Anchor, Activity, Globe, Server, User, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { ChainproofNav, ChainproofFooter } from "./_shared/ChainproofLayout";

export function VariantF() {
  return (
    <div className="min-h-screen bg-[#080d1a] text-white selection:bg-blue-500/30 overflow-x-hidden relative font-sans">
      {/* Background Grid & Texture */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Top Spotlight */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[800px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(99,130,255,0.35) 0%, transparent 70%)'
        }}
      />

      {/* Navigation */}
      <ChainproofNav 
        bgClass="bg-transparent"
        borderClass="border-white/10"
        linkClass="text-slate-400 hover:text-white text-sm font-medium transition-colors"
        ctaClass="bg-white/5 hover:bg-white/10 border-white/10 text-white rounded-full px-5 py-2 text-sm font-medium transition-all"
        logoAccentClass="text-blue-400"
      />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-24 px-6 relative">
          <div className="container mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-slate-500" />
                <span className="text-xs tracking-[0.2em] uppercase text-slate-400 font-semibold">
                  Introducing Deposit Insurance
                </span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-slate-500" />
              </div>

              {/* Headline */}
              <h1 
                className="text-7xl md:text-8xl font-bold tracking-tight mb-12"
                style={{
                  textShadow: '0 0 80px rgba(150,180,255,0.4)'
                }}
              >
                Chainproof
              </h1>

              {/* Floating UI Card - Hero Centerpiece */}
              <div className="relative w-full max-w-2xl mx-auto mt-8">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-[2rem]" />
                
                <div className="relative bg-[#0d1428] border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-sm text-left">
                  {/* Corner dots */}
                  <div className="absolute top-3 left-3 w-1 h-1 bg-white/20 rounded-full" />
                  <div className="absolute top-3 right-3 w-1 h-1 bg-white/20 rounded-full" />
                  <div className="absolute bottom-3 left-3 w-1 h-1 bg-white/20 rounded-full" />
                  <div className="absolute bottom-3 right-3 w-1 h-1 bg-white/20 rounded-full" />

                  {/* Header */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Shield className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-white">Coverage Certificate</h3>
                        <p className="text-sm text-slate-400">Policy ID: CPT-9942-A</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-xs font-medium text-green-400">Active</span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-y-6 gap-x-8 mb-8">
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Protocol</p>
                      <p className="font-medium text-slate-200">Aave Protocol v3</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Coverage Type</p>
                      <p className="font-medium text-slate-200">Deposit Insurance</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Coverage Limit</p>
                      <p className="font-medium text-white text-xl tracking-tight">$5,000,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Validity Period</p>
                      <p className="font-medium text-slate-200">2025-01-01 to 2026-01-01</p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Anchor className="w-3.5 h-3.5" />
                      Regulated by: Bermuda Monetary Authority
                    </div>
                    <button className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                      View Contract <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Lines of Business Grid */}
        <section id="lines-of-business" className="py-24 px-6 relative z-10 border-t border-white/5">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Lines of Business</h2>
              <p className="text-slate-400 max-w-2xl text-lg">Institutional-grade coverage for digital assets, regulated and backed by top-tier capital.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Deposit Insurance - Elevated */}
              <div className="bg-[#121b33] border border-blue-500/30 rounded-2xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors duration-500" />
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 relative">
                  <Lock className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Deposit Insurance</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Protect your assets against platform insolvency and unauthorized withdrawal events. Tailored for exchanges and custodians.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                  Explore coverage <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Slashing Insurance */}
              <div className="bg-[#0a0f1e]/80 border border-white/5 hover:border-white/10 rounded-2xl p-8 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6 text-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Slashing Insurance</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Comprehensive protection for validators and delegators against slashing penalties across major PoS networks.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Explore coverage <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Smart Contract Insurance */}
              <div className="bg-[#0a0f1e]/80 border border-white/5 hover:border-white/10 rounded-2xl p-8 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Smart Contract Cover</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Mitigate risks of logic errors, economic attacks, and exploits in audited smart contract protocols.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Explore coverage <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Custom Solutions */}
              <div className="bg-[#0a0f1e]/80 border border-white/5 hover:border-white/10 rounded-2xl p-8 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Custom Solutions</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Bespoke risk transfer structures for unique crypto-native risks. Built from the ground up for your specific needs.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Contact underwriters <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why Chainproof */}
        <section className="py-24 px-6 relative z-10 border-t border-white/5 bg-[#0a0f1e]/50 backdrop-blur-sm">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold tracking-tight mb-16 text-center">Built for scale. Backed by trust.</h2>
            
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <Anchor className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold mb-3">Fully Regulated</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Licensed and regulated by the Bermuda Monetary Authority as an IGBV insurer, offering legally binding contracts.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold mb-3">Uncapped Capacity</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Backed by global reinsurers to provide scalable coverage limits that grow with your total value locked.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <Server className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold mb-3">Crypto Native</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Deep technical expertise in smart contracts, cryptography, and protocol economics embedded in our underwriting process.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Careers Section */}
        <section id="careers" className="py-24 px-6 relative z-10 border-t border-white/5">
          <div className="container mx-auto max-w-3xl">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Open Positions</h2>
                <p className="text-slate-400">Join us in securing the future of finance.</p>
              </div>
              <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-slate-300">
                4 Roles
              </div>
            </div>

            <div className="border border-white/10 rounded-xl bg-[#0a0f1e]/80 overflow-hidden divide-y divide-white/5">
              {[
                { title: "Smart Contract Security Researcher", team: "Engineering", location: "Remote / Global" },
                { title: "Senior Underwriter, Digital Assets", team: "Underwriting", location: "London / Bermuda" },
                { title: "Quantitative Risk Analyst", team: "Risk", location: "New York / Remote" },
                { title: "Product Marketing Manager", team: "Marketing", location: "Remote / US" }
              ].map((job, i) => (
                <a key={i} href="#" className="flex items-center justify-between p-6 hover:bg-white/5 transition-colors group">
                  <div>
                    <h4 className="text-white font-medium mb-1 group-hover:text-blue-400 transition-colors">{job.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <span className="flex items-center gap-1.5"><Server className="w-3.5 h-3.5" /> {job.team}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700" />
                      <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> {job.location}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 px-6 relative z-10">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Ready to secure your protocol?</h2>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              Get in touch with our underwriting team to discuss custom coverage solutions for your digital assets.
            </p>
            <button className="bg-white text-[#080d1a] hover:bg-slate-200 rounded-full px-8 py-4 font-semibold text-lg transition-colors inline-flex items-center gap-2">
              Start the conversation <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      </main>

      <ChainproofFooter 
        bgClass="bg-[#080d1a] relative z-10"
        borderClass="border-white/10"
        textClass="text-slate-500"
        linkClass="text-slate-400 hover:text-white transition-colors"
        logoClass="text-slate-300"
      />
    </div>
  );
}
