import React from "react";
import { ShieldCheck, ArrowRight, Activity, Shield, FileText, Menu, MapPin, Briefcase } from "lucide-react";
import { ChainproofFooter } from "./_shared/ChainproofLayout";

export function VariantD() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white selection:bg-sky-500/30 font-sans">
      {/* Navigation — Liquid Glass */}
      <nav
        className="sticky top-0 z-50 w-full px-6 py-5 md:px-10 flex items-center justify-between"
        style={{
          background: "rgba(13,13,13,0.55)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "0.5px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-sky-300" strokeWidth={2} />
          <span className="text-xl font-bold tracking-tight text-white uppercase">Chainproof</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#lines" className="hover:text-white transition-colors">Lines of Business</a>
          <a href="#careers" className="hover:text-white transition-colors">Careers</a>
        </div>

        <div className="hidden md:flex">
          <button
            className="px-5 py-2.5 rounded-full text-sm font-medium transition-colors uppercase tracking-wide text-zinc-300"
            style={{
              border: "0.5px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
            Get in touch
          </button>
        </div>

        <button className="md:hidden text-zinc-400">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Hero Section */}
      <main className="px-6 md:px-10 pt-10 pb-24 max-w-[1600px] mx-auto relative">
        {/* Static atmospheric glow blob — behind headline */}
        <div
          className="absolute top-0 left-0 w-[900px] h-[500px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at top left, rgba(125,211,252,0.12) 0%, rgba(56,189,248,0.06) 40%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />

        <div className="mb-12 relative z-10">
          <h1
            className="text-[60px] md:text-[100px] lg:text-[120px] leading-[0.9] font-bold tracking-tighter text-[#7DD3FC] max-w-[1400px]"
            style={{ fontFeatureSettings: "'kern' 1" }}
          >
            Insurance built for the onchain economy.
          </h1>
        </div>

        <div
          className="w-full h-px mb-12 relative z-10"
          style={{ background: "rgba(255,255,255,0.07)" }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <p className="text-xl md:text-2xl text-zinc-400 mb-8 leading-relaxed max-w-xl font-light">
              Regulated crypto insurance for DeFi protocols, exchanges, and digital asset custodians. Backed by institutional capital and governed by the Bermuda Monetary Authority.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-2">
                Explore Coverage <ArrowRight className="w-4 h-4" />
              </button>
              <button
                className="px-8 py-4 rounded-full font-semibold text-white transition-colors"
                style={{
                  border: "0.5px solid rgba(255,255,255,0.15)",
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                }}
              >
                Read the Docs
              </button>
            </div>
          </div>

          {/* Right Column Stats — glassmorphism */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="p-8 flex flex-col justify-between aspect-[4/3] md:aspect-auto"
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "0.5px solid rgba(255,255,255,0.09)",
              }}
            >
              <div>
                <span className="text-zinc-500 font-medium text-sm tracking-widest uppercase">Capacity</span>
              </div>
              <div>
                <div
                  className="text-5xl lg:text-7xl font-bold text-white tracking-tighter mb-2"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  $50M+
                </div>
                <div className="text-zinc-400 text-lg">Coverage per protocol</div>
              </div>
            </div>
            <div className="grid grid-rows-2 gap-4">
              <div
                className="p-6 flex flex-col justify-between"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  border: "0.5px solid rgba(255,255,255,0.09)",
                }}
              >
                <span className="text-zinc-500 font-medium text-sm tracking-widest uppercase mb-4">Regulation</span>
                <div
                  className="text-3xl lg:text-4xl font-bold text-white tracking-tight"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  BMA Regulated
                </div>
              </div>
              <div
                className="p-6 flex flex-col justify-between"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  border: "0.5px solid rgba(255,255,255,0.09)",
                }}
              >
                <span className="text-zinc-500 font-medium text-sm tracking-widest uppercase mb-4">Products</span>
                <div
                  className="text-3xl lg:text-4xl font-bold text-white tracking-tight"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  4 Comprehensive Lines
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Protocols Grid */}
      <section
        className="px-6 md:px-10 py-24 border-y"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <h2
              className="text-3xl md:text-5xl font-bold tracking-tight text-white"
              style={{ fontFeatureSettings: "'kern' 1" }}
            >
              Coverage across<br />leading networks
            </h2>
            <p className="text-zinc-400 max-w-sm text-lg">We support multi-chain deployments and cross-chain messaging protocols.</p>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "0.5px solid rgba(255,255,255,0.06)",
            }}
          >
            {["Ethereum", "Solana", "Arbitrum", "Avalanche", "Base", "Polygon", "Optimism", "Sui"].map((chain) => (
              <div
                key={chain}
                className="aspect-[2/1] flex items-center justify-center p-6 group transition-colors"
                style={{ background: "#0d0d0d" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#111")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#0d0d0d")}
              >
                <span
                  className="text-2xl font-bold tracking-tight text-zinc-600 group-hover:text-white transition-colors"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  {chain}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lines of Business */}
      <section id="lines" className="px-6 md:px-10 py-32">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-xl font-medium text-white mb-12 flex items-center gap-4">
            <span className="w-12 h-px bg-zinc-700"></span>
            Lines of Business
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Featured Line — glassmorphism with sky accent */}
            <div
              className="md:col-span-3 lg:col-span-2 p-10 md:p-16 relative overflow-hidden group"
              style={{
                background: "rgba(125,211,252,0.04)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "0.5px solid rgba(125,211,252,0.15)",
              }}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Shield className="w-64 h-64 text-sky-300" />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div
                  className="inline-block px-3 py-1 text-sky-400 text-xs font-bold uppercase tracking-wider mb-8 w-fit"
                  style={{
                    background: "rgba(125,211,252,0.1)",
                    border: "0.5px solid rgba(125,211,252,0.2)",
                  }}
                >
                  Flagship Product
                </div>
                <div>
                  <h3
                    className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6"
                    style={{ fontFeatureSettings: "'kern' 1" }}
                  >
                    Deposit Insurance
                  </h3>
                  <p className="text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed">
                    Protecting institutional deposits in smart contracts, exchanges, and custodians against hacks, exploits, and technical failures.
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 text-sky-400 font-semibold hover:text-sky-300 transition-colors">
                    View coverage details <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {[
                {
                  title: "D&O Insurance",
                  body: "Directors and Officers liability coverage specifically tailored for DAO contributors and web3 founders.",
                },
                {
                  title: "Slashing Insurance",
                  body: "Protection for validators and staking providers against unintended slashing penalties.",
                },
              ].map(({ title, body }, i) => (
                <div
                  key={i}
                  className="p-8 flex-1 flex flex-col justify-between group transition-all"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: "0.5px solid rgba(255,255,255,0.08)",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)")}
                >
                  <h3
                    className="text-2xl font-bold text-white tracking-tight mb-4"
                    style={{ fontFeatureSettings: "'kern' 1" }}
                  >
                    {title}
                  </h3>
                  <p className="text-zinc-400 mb-8">{body}</p>
                  <a href="#" className="inline-flex items-center gap-2 text-white font-medium group-hover:text-sky-400 transition-colors text-sm">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>

            {/* Crime Insurance — full-width card */}
            <div
              className="md:col-span-3 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group transition-all"
              style={{
                background: "rgba(255,255,255,0.02)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "0.5px solid rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)")}
            >
              <div>
                <h3
                  className="text-2xl font-bold text-white tracking-tight mb-3"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  Crime Insurance
                </h3>
                <p className="text-zinc-400 max-w-2xl">
                  First-party coverage protecting digital assets against theft, hacks, and unauthorized transfers from cold and hot storage environments.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-white font-medium group-hover:text-sky-400 transition-colors text-sm flex-shrink-0">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section
        className="px-6 md:px-10 py-32 border-y"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
            {[
              {
                icon: ShieldCheck,
                title: "Regulated Entity",
                body: "Licensed and regulated by the Bermuda Monetary Authority. We operate with full capital reserves and institutional compliance standards.",
              },
              {
                icon: Activity,
                title: "Quantitative Risk",
                body: "Our underwriting is driven by proprietary onchain risk models, monitoring real-time protocol health and smart contract exposures.",
              },
              {
                icon: FileText,
                title: "Clear Claims",
                body: "Deterministic payout triggers defined in smart contracts ensure fast, unambiguous claim settlements when specific loss events occur.",
              },
            ].map(({ icon: Icon, title, body }, i) => (
              <div key={i}>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-8"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "0.5px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                  }}
                >
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>
                <h3
                  className="text-2xl font-bold text-white mb-4 tracking-tight"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  {title}
                </h3>
                <p className="text-zinc-400 text-lg leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="px-6 md:px-10 py-32 max-w-[1200px] mx-auto">
        <div className="mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
            style={{ fontFeatureSettings: "'kern' 1" }}
          >
            Open Roles
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl">Join a team of actuaries, engineers, and risk experts building the safety net for web3.</p>
        </div>

        <div
          className="overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.02)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "0.5px solid rgba(255,255,255,0.08)",
          }}
        >
          {[
            { role: "Senior Risk Actuary", dept: "Underwriting", loc: "Remote (US/UK)", type: "Full-time" },
            { role: "Smart Contract Engineer", dept: "Engineering", loc: "Remote", type: "Full-time" },
            { role: "Quantitative Researcher", dept: "Risk", loc: "New York / Remote", type: "Full-time" },
            { role: "Compliance Officer", dept: "Legal", loc: "Bermuda", type: "Full-time" },
          ].map((job, idx) => (
            <a
              key={idx}
              href="#"
              className="flex flex-col sm:flex-row sm:items-center justify-between p-6 md:p-8 transition-colors group"
              style={{
                borderTop: idx > 0 ? "0.5px solid rgba(255,255,255,0.07)" : undefined,
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "")}
            >
              <div>
                <h3
                  className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors mb-2 tracking-tight"
                  style={{ fontFeatureSettings: "'kern' 1" }}
                >
                  {job.role}
                </h3>
                <div className="flex items-center gap-4 text-zinc-500 text-sm">
                  <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> {job.dept}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.loc}</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center gap-4">
                <span className="text-zinc-400 text-sm hidden sm:block">{job.type}</span>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center group-hover:border-sky-500/50 group-hover:bg-sky-500/10 transition-colors"
                  style={{ border: "0.5px solid rgba(255,255,255,0.1)" }}
                >
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-sky-400" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-10 py-32 mb-12">
        <div
          className="max-w-[1600px] mx-auto p-12 md:p-24 text-center"
          style={{
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "0.5px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2
            className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8"
            style={{ fontFeatureSettings: "'kern' 1" }}
          >
            Secure your protocol.
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Get comprehensive coverage backed by regulated institutional capital. Speak with our underwriting team today.
          </p>
          <button className="px-8 py-4 rounded-full bg-sky-400 text-[#0d0d0d] font-bold text-lg hover:bg-sky-300 transition-colors">
            Contact Underwriting
          </button>
        </div>
      </section>

      <ChainproofFooter
        bgClass="bg-[#0a0a0a]"
        borderClass="border-white/[0.06]"
        textClass="text-zinc-500"
        linkClass="text-zinc-500 hover:text-white transition-colors"
        logoClass="text-zinc-400"
      />
    </div>
  );
}
