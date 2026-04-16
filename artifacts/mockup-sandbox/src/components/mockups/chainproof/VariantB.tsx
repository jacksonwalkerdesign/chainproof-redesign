import React from "react";
import { ArrowRight, Activity, Shield, Lock, Fingerprint, ChevronRight, Mail } from "lucide-react";
import { ChainproofNav, ChainproofFooter } from "./_shared/ChainproofLayout";

export function VariantB() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <ChainproofNav
        bgClass="bg-slate-950/40"
        borderClass=""
        linkClass="text-slate-400 hover:text-cyan-400 text-sm font-medium transition-colors"
        ctaClass="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded border-0 text-sm px-5 py-2"
        logoAccentClass="text-cyan-500"
        navStyle={{
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "0.5px solid rgba(255,255,255,0.06)",
        }}
      />

      <main>
        {/* Hero Section */}
        <section id="home" className="pt-24 pb-16 px-6 border-b border-white/[0.06] relative overflow-hidden">
          {/* Static atmospheric deep navy gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(8,20,40,1) 0%, rgba(2,8,20,1) 100%)",
            }}
          />

          {/* Static glow blob — blur(120px), ~33% opacity */}
          <div
            className="absolute top-0 left-1/4 w-[700px] h-[500px] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(6,182,212,0.33) 0%, rgba(6,182,212,0.08) 50%, transparent 70%)",
              filter: "blur(120px)",
            }}
          />

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-widest mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              REGULATED · INSTITUTIONAL · WEB3
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold text-slate-50 tracking-tighter leading-tight mb-6 max-w-4xl"
              style={{ fontFeatureSettings: "'kern' 1" }}
            >
              Institutional-grade crypto insurance.
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Deposit insurance and institutional-grade coverage for DeFi protocols and exchanges — from a regulated insurer purpose-built for digital assets.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-16">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 rounded font-semibold transition-colors">
                Explore Coverage
              </button>
              <button className="px-6 py-3 rounded font-semibold border border-white/10 hover:border-white/20 hover:bg-white/[0.05] transition-colors text-slate-50">
                View Underwriting Metrics
              </button>
            </div>

            {/* Metrics Row — Liquid Glass */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-px rounded overflow-hidden"
              style={{ background: "rgba(255,255,255,0.06)", border: "0.5px solid rgba(255,255,255,0.06)" }}
            >
              {[
                { label: "Insurance Products", value: "4", icon: Activity },
                { label: "Status", value: "Regulated Insurer", icon: Shield },
                { label: "Architecture", value: "Web3 Native", icon: Lock },
                { label: "Capacity", value: "$50M+", icon: Fingerprint },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-6 flex flex-col gap-2"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                  }}
                >
                  <stat.icon className="h-5 w-5 text-cyan-500" />
                  <span className="text-2xl font-bold text-slate-50 mt-2 tracking-tight">{stat.value}</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lines of Business Section */}
        <section id="lines-of-business" className="py-20 px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2
                  className="text-3xl font-bold text-slate-50 mb-2 tracking-tight"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  Lines of Business
                </h2>
                <p className="text-slate-400">Comprehensive coverage parameters for institutional risk.</p>
              </div>
              <button className="hidden md:flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors">
                View Full Policy Specs <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-px rounded overflow-hidden"
              style={{ background: "rgba(255,255,255,0.06)", border: "0.5px solid rgba(255,255,255,0.06)" }}
            >
              {[
                {
                  title: "Deposit Insurance",
                  description:
                    "Protection against loss of assets held in custodial wallets, exchanges, and lending platforms due to unauthorized access or internal fraud.",
                  id: "DEP-01",
                  featured: true,
                },
                {
                  title: "D&O Insurance",
                  description:
                    "Directors and Officers liability coverage specifically engineered for the unique regulatory and operational risks of Web3 governance bodies.",
                  id: "DNO-02",
                  featured: false,
                },
                {
                  title: "Slashing Insurance",
                  description:
                    "Coverage for institutional node operators against financial penalties incurred from protocol-level slashing events during validation.",
                  id: "SLS-03",
                  featured: false,
                },
                {
                  title: "Crime Insurance",
                  description:
                    "First-party coverage protecting digital assets against theft, hacks, and unauthorized transfers from cold and hot storage environments.",
                  id: "CRM-04",
                  featured: false,
                },
              ].map((product, i) => (
                <div
                  key={i}
                  className="p-8 group transition-colors hover:bg-white/[0.03]"
                  style={{
                    background: product.featured ? "rgba(6,182,212,0.04)" : "rgba(255,255,255,0.02)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    borderLeft: product.featured ? "2px solid rgba(6,182,212,0.3)" : undefined,
                  }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors tracking-tight">
                      {product.title}
                    </h3>
                    <span
                      className="text-xs font-mono text-slate-600 px-2 py-1 rounded"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "0.5px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      {product.id}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">{product.description}</p>
                  <a
                    href="#"
                    className="inline-flex items-center text-sm font-semibold text-slate-50 hover:text-cyan-400 transition-colors"
                  >
                    Request Spec <ChevronRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              ))}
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
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "0.5px solid rgba(255,255,255,0.1)",
                      backdropFilter: "blur(24px)",
                      WebkitBackdropFilter: "blur(24px)",
                    }}
                  >
                    <Icon className="h-5 w-5 text-cyan-500" />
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

            <div
              className="rounded overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "0.5px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              <div
                className="grid grid-cols-12 gap-4 p-4 border-b text-xs font-semibold text-slate-500 uppercase tracking-wider"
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
                    <div className="col-span-5 md:col-span-6 font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">
                      {job.title}
                    </div>
                    <div className="col-span-4 md:col-span-3 text-sm text-slate-500">{job.dept}</div>
                    <div className="col-span-3 md:col-span-3 text-sm text-slate-500 flex justify-between items-center">
                      {job.loc}
                      <ArrowRight className="h-4 w-4 text-slate-700 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all hidden md:block" />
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
              background:
                "radial-gradient(ellipse at right top, rgba(6,182,212,0.08) 0%, transparent 60%)",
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
              <button className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded font-bold text-lg transition-colors">
                Get in touch
              </button>
              <div
                className="flex items-center gap-2 text-slate-400 text-sm font-mono px-4 py-4 rounded w-full sm:w-auto justify-center"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "0.5px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                }}
              >
                <Mail className="h-4 w-4" />
                inquiries@chainproof.co
              </div>
            </div>
          </div>
        </section>
      </main>

      <ChainproofFooter
        bgClass="bg-slate-950"
        borderClass="border-white/[0.06]"
        textClass="text-slate-600"
        linkClass="text-slate-500 hover:text-cyan-400 transition-colors"
        logoClass="text-slate-600"
      />
    </div>
  );
}
