import React from "react";
import { ShieldCheck, ArrowRight, Activity, Shield, Lock, Fingerprint, ChevronRight, Mail } from "lucide-react";

export function VariantB() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-50">
            <ShieldCheck className="h-5 w-5 text-cyan-500" />
            <span className="font-semibold tracking-tight">Chainproof</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="text-slate-50 hover:text-cyan-400 transition-colors">Home</a>
            <a href="#lines-of-business" className="hover:text-cyan-400 transition-colors">Lines of Business</a>
            <a href="#careers" className="hover:text-cyan-400 transition-colors">Careers</a>
          </div>

          <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold px-4 py-2 rounded transition-colors flex items-center gap-2">
            Get in touch <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="pt-24 pb-16 px-6 border-b border-slate-800 relative overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
          
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-widest mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              REGULATED · INSTITUTIONAL · WEB3
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-50 tracking-tight leading-tight mb-6 max-w-4xl">
              Institutional-grade crypto insurance.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              The world's first regulated smart contract insurer. Protecting DeFi protocols, exchanges, and enterprises against catastrophic risks.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mb-16">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 rounded font-semibold transition-colors">
                Explore Coverage
              </button>
              <button className="px-6 py-3 rounded font-semibold border border-slate-700 hover:border-slate-500 hover:bg-slate-800 transition-colors text-slate-50">
                View Underwriting Metrics
              </button>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-800 border border-slate-800 rounded overflow-hidden">
              {[
                { label: "Insurance Products", value: "4", icon: Activity },
                { label: "Status", value: "Regulated Insurer", icon: Shield },
                { label: "Architecture", value: "Web3 Native", icon: Lock },
                { label: "Capacity", value: "$50M+", icon: Fingerprint },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-950 p-6 flex flex-col gap-2">
                  <stat.icon className="h-5 w-5 text-cyan-500" />
                  <span className="text-2xl font-bold text-slate-50 mt-2">{stat.value}</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lines of Business Section */}
        <section id="lines-of-business" className="py-20 px-6 border-b border-slate-800 bg-slate-900/50">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-50 mb-2">Lines of Business</h2>
                <p className="text-slate-400">Comprehensive coverage parameters for institutional risk.</p>
              </div>
              <button className="hidden md:flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors">
                View Full Policy Specs <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-800 border border-slate-800 rounded">
              {[
                {
                  title: "Deposit Insurance",
                  description: "Protection against loss of assets held in custodial wallets, exchanges, and lending platforms due to unauthorized access or internal fraud.",
                  id: "DEP-01"
                },
                {
                  title: "D&O Insurance",
                  description: "Directors and Officers liability coverage specifically engineered for the unique regulatory and operational risks of Web3 governance bodies.",
                  id: "DNO-02"
                },
                {
                  title: "Slashing Insurance",
                  description: "Coverage for institutional node operators against financial penalties incurred from protocol-level slashing events during validation.",
                  id: "SLS-03"
                },
                {
                  title: "Crime Insurance",
                  description: "First-party coverage protecting digital assets against theft, hacks, and unauthorized transfers from cold and hot storage environments.",
                  id: "CRM-04"
                }
              ].map((product, i) => (
                <div key={i} className="bg-slate-950 p-8 group hover:bg-slate-900 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors">{product.title}</h3>
                    <span className="text-xs font-mono text-slate-600 border border-slate-800 px-2 py-1 rounded bg-slate-900">{product.id}</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
                    {product.description}
                  </p>
                  <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-50 hover:text-cyan-400 transition-colors">
                    Request Spec <ChevronRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Chainproof Section */}
        <section className="py-20 px-6 border-b border-slate-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-50 mb-12">Infrastructure & Compliance</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-cyan-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-50">First Mover Advantage</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  The world's first and only regulated smart contract insurer, setting the benchmark for institutional DeFi protection.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="h-10 w-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <Lock className="h-5 w-5 text-cyan-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-50">Institutional Grade</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Backed by traditional reinsurance capital, providing reliable, non-correlated capacity for massive crypto native risks.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="h-10 w-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-cyan-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-50">Data-Driven Underwriting</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Proprietary risk assessment models utilizing on-chain analytics, formal verification, and economic simulations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Careers Section (Data Table) */}
        <section id="careers" className="py-20 px-6 border-b border-slate-800 bg-slate-900/30">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-50 mb-2">Open Positions</h2>
              <p className="text-slate-400">Join our engineering and actuarial teams.</p>
            </div>

            <div className="border border-slate-800 rounded bg-slate-950 overflow-hidden">
              <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800 bg-slate-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <div className="col-span-5 md:col-span-6">Role</div>
                <div className="col-span-4 md:col-span-3">Department</div>
                <div className="col-span-3 md:col-span-3">Location</div>
              </div>
              
              <div className="divide-y divide-slate-800/50">
                {[
                  { title: "Senior Smart Contract Auditor", dept: "Security", loc: "Remote / Global" },
                  { title: "Quantitative Actuary (DeFi)", dept: "Risk", loc: "New York / Remote" },
                  { title: "Protocol Integration Engineer", dept: "Engineering", loc: "London / Remote" },
                  { title: "Institutional Sales Director", dept: "Go-to-Market", loc: "New York" }
                ].map((job, i) => (
                  <a key={i} href="#" className="grid grid-cols-12 gap-4 p-4 hover:bg-slate-900/50 transition-colors items-center group">
                    <div className="col-span-5 md:col-span-6 font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">
                      {job.title}
                    </div>
                    <div className="col-span-4 md:col-span-3 text-sm text-slate-500">
                      {job.dept}
                    </div>
                    <div className="col-span-3 md:col-span-3 text-sm text-slate-500 flex justify-between items-center">
                      {job.loc}
                      <ArrowRight className="h-4 w-4 text-slate-700 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 hidden md:block" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-24 px-6 border-b border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-900/10 [mask-image:linear-gradient(to_left,black,transparent)] pointer-events-none" />
          
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4 leading-tight">
                Ready to secure your protocol?
              </h2>
              <p className="text-lg text-slate-400">
                Speak with our risk specialists to design a custom coverage program.
              </p>
            </div>
            
            <div className="flex-shrink-0 flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <button className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded font-bold text-lg transition-colors">
                Get in touch
              </button>
              <div className="flex items-center gap-2 text-slate-400 text-sm font-mono border border-slate-800 bg-slate-900 px-4 py-4 rounded w-full sm:w-auto justify-center">
                <Mail className="h-4 w-4" />
                inquiries@chainproof.co
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-slate-500">
            <ShieldCheck className="h-5 w-5" />
            <span className="font-semibold tracking-tight text-slate-300">Chainproof</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Security</a>
          </div>
          
          <div className="text-sm text-slate-600">
            © {new Date().getFullYear()} Chainproof Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
