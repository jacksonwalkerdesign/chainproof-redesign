import React from "react";
import { ArrowRight, Activity, Shield, Lock, Fingerprint, ChevronRight, Mail } from "lucide-react";
import { ChainproofNav, ChainproofFooter } from "./_shared/ChainproofLayout";

const GRAIN = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/></filter><rect width='200' height='200' filter='url(%23n)' opacity='1'/></svg>")`;

const GRID = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><path d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.05)' stroke-width='0.5'/></svg>")`;

const glassCyan = {
  background:
    "linear-gradient(rgba(5,8,16,0.65), rgba(5,8,16,0.65)) padding-box, linear-gradient(135deg, rgba(6,182,212,0.25) 0%, rgba(255,255,255,0.04) 45%, rgba(6,182,212,0.12) 100%) border-box",
  border: "1px solid transparent",
  backdropFilter: "blur(40px)",
  WebkitBackdropFilter: "blur(40px)",
} as const;

const glassNeutral = {
  background:
    "linear-gradient(rgba(5,8,16,0.55), rgba(5,8,16,0.55)) padding-box, linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.1) 100%) border-box",
  border: "1px solid transparent",
  backdropFilter: "blur(40px)",
  WebkitBackdropFilter: "blur(40px)",
} as const;

export function VariantB() {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <ChainproofNav
        bgClass="bg-[#050810]/40"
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
          {/* SVG grid — shows only where light leaks illuminate it */}
          <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{ backgroundImage: GRID, backgroundSize: "60px 60px" }}
          />

          {/* Light leak 1 — upper left, primary cyan */}
          <div
            className="absolute -top-40 -left-20 w-[800px] h-[600px] pointer-events-none z-[1]"
            style={{
              background: "radial-gradient(ellipse at 25% 25%, rgba(6,182,212,0.18) 0%, transparent 60%)",
              filter: "blur(80px)",
            }}
          />
          {/* Light leak 2 — center right */}
          <div
            className="absolute top-1/4 right-0 w-[500px] h-[400px] pointer-events-none z-[1]"
            style={{
              background: "radial-gradient(ellipse at 80% 40%, rgba(6,182,212,0.08) 0%, transparent 55%)",
              filter: "blur(100px)",
            }}
          />
          {/* Light leak 3 — bottom center ambient */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none z-[1]"
            style={{
              background: "radial-gradient(ellipse at 50% 90%, rgba(6,182,212,0.06) 0%, transparent 60%)",
              filter: "blur(120px)",
            }}
          />

          {/* Grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{ backgroundImage: GRAIN, opacity: 0.045, mixBlendMode: "overlay" }}
          />

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-widest mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              REGULATED · INSTITUTIONAL · WEB3
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold text-slate-50 tracking-tighter leading-tight mb-6 max-w-4xl"
              style={{
                fontFeatureSettings: "'kern' 1",
                textShadow:
                  "0 0 20px rgba(6,182,212,0.65), 0 0 60px rgba(6,182,212,0.28), 0 0 120px rgba(6,182,212,0.1)",
              }}
            >
              Institutional-grade crypto insurance.
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Deposit insurance and institutional-grade coverage for DeFi protocols and exchanges — from a regulated
              insurer purpose-built for digital assets.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-16">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 rounded font-semibold transition-colors">
                Explore Coverage
              </button>
              <button
                className="px-6 py-3 rounded font-semibold transition-colors text-slate-50 hover:bg-white/[0.05]"
                style={glassNeutral}
              >
                View Underwriting Metrics
              </button>
            </div>

            {/* Metrics Row — individual gradient-border glass cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Insurance Products", value: "4", icon: Activity },
                { label: "Status", value: "Regulated Insurer", icon: Shield },
                { label: "Architecture", value: "Web3 Native", icon: Lock },
                { label: "Capacity", value: "$50M+", icon: Fingerprint },
              ].map((stat, i) => (
                <div key={i} className="p-6 flex flex-col gap-2 rounded" style={glassCyan}>
                  <stat.icon className="h-5 w-5 text-cyan-500" />
                  <span className="text-2xl font-bold text-slate-50 mt-2 tracking-tight">{stat.value}</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{stat.label}</span>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  className="p-8 rounded group transition-colors hover:bg-white/[0.02]"
                  style={
                    product.featured
                      ? {
                          background:
                            "linear-gradient(rgba(5,8,16,0.6), rgba(5,8,16,0.6)) padding-box, linear-gradient(135deg, rgba(6,182,212,0.4) 0%, rgba(6,182,212,0.06) 50%, rgba(255,255,255,0.12) 100%) border-box",
                          border: "1px solid transparent",
                          backdropFilter: "blur(40px)",
                          WebkitBackdropFilter: "blur(40px)",
                        }
                      : glassNeutral
                  }
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors tracking-tight">
                      {product.title}
                    </h3>
                    <span
                      className="text-xs font-mono text-slate-400 px-2 py-1 rounded"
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
                    style={glassCyan}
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

            <div className="rounded overflow-hidden" style={glassNeutral}>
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
                    <div className="col-span-5 md:col-span-6 font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">
                      {job.title}
                    </div>
                    <div className="col-span-4 md:col-span-3 text-sm text-slate-400">{job.dept}</div>
                    <div className="col-span-3 md:col-span-3 text-sm text-slate-400 flex justify-between items-center">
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
              background: "radial-gradient(ellipse at right top, rgba(6,182,212,0.08) 0%, transparent 60%)",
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
                style={glassNeutral}
              >
                <Mail className="h-4 w-4" />
                inquiries@chainproof.co
              </div>
            </div>
          </div>
        </section>
      </main>

      <ChainproofFooter
        bgClass="bg-[#050810]"
        borderClass="border-white/[0.06]"
        textClass="text-slate-400"
        linkClass="text-slate-400 hover:text-cyan-400 transition-colors"
        logoClass="text-slate-400"
      />
    </div>
  );
}
