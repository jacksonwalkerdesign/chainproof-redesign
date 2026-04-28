import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Shield, Cpu, Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AtmosphericHeader from "@/components/AtmosphericHeader";
import { glassCard, glassCardElevated } from "@/lib/design";

const products = [
  {
    id: "deposit-insurance",
    icon: Lock,
    title: "Deposit Insurance",
    tagline: "First-loss protection for digital asset deposits",
    featured: true,
    description:
      "Chainproof's flagship product provides institutional grade deposit insurance for stablecoin deposits deployed into audited DeFi protocols, protecting principal against onchain smart contract exploit events. As a licensed and regulated insurer, we bring traditional insurance discipline, underwriting, reserves, and claims management to the onchain economy.",
    details:
      "Coverage is structured as first loss protection, meaning Chainproof absorbs losses directly caused by smart contract exploits before other capital in the stack. Policies are bespoke and written against approved protocols, vaults, and custody arrangements following a formal underwriting process.",
    coveragePoints: [
      "Smart contract exploit resulting in theft of deposited assets",
      "Reentrancy or logic vulnerabilities leading to loss of funds",
      "Unauthorized extraction of assets from insured protocol contracts",
      "Permanent loss of access (\"frozen funds\") caused by smart contract vulnerabilities",
    ],
    eligibility: "DeFi protocols, liquid staking providers, institutional custodians, digital asset funds",
  },
  {
    id: "dao-insurance",
    icon: Shield,
    title: "D&O Insurance",
    tagline: "Directors & Officers liability for digital asset companies",
    featured: false,
    description:
      "Chainproof provides Directors & Officers (D&O) liability insurance for digital asset companies, protecting directors, officers, and senior executives against claims arising from management decisions, governance failures, and regulatory scrutiny. Purpose built for Web3 organisations, our policies address the distinct legal and regulatory risks facing protocol teams, foundations, exchanges, and digital asset businesses.",
    details:
      "Coverage is available on a Primary, Excess, or Side A Difference-in-Conditions (DIC) basis, with institutional-grade policy structures suitable for complex insurance towers and global risk programmes.",
    coveragePoints: [
      "Claims alleging breach of fiduciary duty, mismanagement, or governance failures",
      "Regulatory investigations and enforcement actions by financial authorities",
      "Securities, shareholder, or tokenholder-related claims",
      "Misrepresentation or disclosure-related allegations",
      "Defence costs and legal expenses for covered claims",
    ],
    eligibility: "Crypto exchanges, DeFi protocols, DAOs, digital asset funds, Web3 infrastructure companies",
  },
  {
    id: "slashing-insurance",
    icon: Cpu,
    title: "Slashing Insurance",
    tagline: "Protection for validators and institutional staking providers",
    featured: false,
    description:
      "Chainproof provides Slashing Insurance for validators and institutional staking providers, offering protection against financial loss resulting from protocol enforced slashing penalties. Coverage is designed for professional operators and is underwritten based on validator architecture, client diversity, operational controls, and historical performance.",
    details:
      "Policies indemnify losses arising from validator operational failures, software issues, or security incidents, providing a structured risk transfer solution for institutional staking activities.",
    coveragePoints: [
      "Slashing penalties resulting from validator misconfiguration or operational error",
      "Slashing caused by client software bugs or infrastructure failures",
      "Security incidents leading to slashable validator behaviour",
      "Double-signing or equivocation events caused by insured system failures",
    ],
    eligibility: "Institutional validators, liquid staking protocols, staking-as-a-service providers, digital asset funds",
  },
  {
    id: "crime-insurance",
    icon: Activity,
    title: "Crime Insurance",
    tagline: "Excess crime coverage for digital asset organisations",
    featured: false,
    description:
      "Digital asset organisations face a distinct profile of crime exposures, from social engineering attacks to insider misuse of private keys. Chainproof provides Excess Crime Insurance for digital asset companies, offering additional protection above established primary insurance programmes. Coverage is written strictly on an excess basis, attaching above rated and established primary crime policies, and is designed to provide incremental capacity for institutional clients operating in digital asset custody, treasury, and operational environments.",
    details:
      "Chainproof applies traditional crime underwriting principles, adapted for digital assets, with specialist expertise in assessing onchain loss events, custody structures, and operational controls.",
    coveragePoints: [
      "Employee theft or dishonest acts involving digital assets",
      "Social engineering, business email compromise (BEC), and impersonation fraud (subject to sublimits)",
      "Fraudulent instructions leading to unauthorized transfers",
      "Computer fraud resulting in unauthorized movement of assets",
      "Theft or unauthorized extraction of assets from wallets under the Insured's control",
    ],
    eligibility: "Digital asset companies, DAOs, investment funds, family offices with crypto exposure",
  },
];

export default function Products() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      <Nav />

      <AtmosphericHeader
        eyebrow="Products"
        title="Coverage built for digital asset risk"
        subtitle="Specialist insurance capacity designed from the ground up for the exposures of the onchain economy — underwritten by a Bermuda-regulated insurer."
      />

      <section className="px-4 py-24">
        <div className="max-w-5xl mx-auto space-y-6">
          {products.map(({ id, icon: Icon, title, tagline, featured, description, details, coveragePoints, eligibility }, i) => (
            <motion.div
              id={id}
              key={id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
              className="group relative rounded-2xl overflow-hidden scroll-mt-28"
              style={featured ? glassCardElevated : glassCard}
            >
              {/* Featured accent bar */}
              {featured && (
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: "linear-gradient(90deg, rgba(77,218,255,0) 0%, rgba(77,218,255,0.8) 40%, rgba(77,218,255,0) 100%)" }}
                />
              )}

              <div className="p-10 md:p-12">
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                  <div className="flex items-start gap-5">
                    <div
                      className="p-3.5 rounded-xl shrink-0 mt-0.5"
                      style={featured ? glassCardElevated : glassCard}
                    >
                      <Icon
                        className={`w-6 h-6 ${featured ? "text-[#4DDAFF]" : "text-gray-300"}`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1.5">
                        <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white">
                          {title}
                        </h2>
                        {featured && (
                          <span
                            className="px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#4DDAFF] rounded-full"
                            style={{ background: "rgba(77,218,255,0.12)", border: "0.5px solid rgba(77,218,255,0.3)" }}
                          >
                            Featured
                          </span>
                        )}
                      </div>
                      <p className={`text-sm font-medium ${featured ? "text-[#4DDAFF]" : "text-gray-400"}`}>
                        {tagline}
                      </p>
                    </div>
                  </div>

                  <a
                    href="mailto:inquiries@chainproof.co"
                    className={`cp-btn shrink-0 flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full whitespace-nowrap ${
                      featured
                        ? "cp-btn-cyan bg-[#4DDAFF] text-black"
                        : "cp-btn-glass text-gray-300 hover:text-white"
                    }`}
                    style={featured ? {} : glassCard}
                  >
                    Request a quote <span className="cp-arrow flex items-center"><ArrowRight className="w-3.5 h-3.5" /></span>
                  </a>
                </div>

                {/* Description */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <p className="text-gray-300 leading-relaxed mb-4">{description}</p>
                    <p className="text-gray-400 leading-relaxed text-sm">{details}</p>
                  </div>

                  {/* Coverage points */}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500 mb-4">
                      Covered events
                    </p>
                    <ul className="space-y-3">
                      {coveragePoints.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${featured ? "text-[#4DDAFF]" : "text-gray-500"}`}
                            strokeWidth={1.5}
                          />
                          <span className="text-sm text-gray-300 leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Eligibility footer */}
                <div
                  className="flex flex-wrap items-center gap-2 pt-6"
                  style={{ borderTop: "0.5px solid rgba(255,255,255,0.07)" }}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-500 mr-1">
                    Eligible:
                  </span>
                  {eligibility.split(", ").map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-[11px] text-gray-400 rounded-full"
                      style={{ background: "rgba(255,255,255,0.05)", border: "0.5px solid rgba(255,255,255,0.1)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-24 border-t border-white/[0.06] text-center relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,82,255,0.12) 0%, transparent 60%)" }}
        />
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
            Ready to get covered?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            All policies are bespoke. Contact us to begin the underwriting process.
          </p>
          <a
            href="mailto:inquiries@chainproof.co"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-black bg-[#4DDAFF] rounded-full hover:bg-white transition-colors"
          >
            Start a conversation <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
