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
      "Chainproof's flagship product provides institutional-grade deposit insurance against smart contract exploits, protocol failures, and custodial insolvency events. As the first regulated insurer to offer DeFi deposit insurance, we bring traditional insurance discipline — underwriting, reserves, and claims management — to the onchain economy.",
    details:
      "Coverage is structured as first-loss protection, meaning Chainproof absorbs losses before any other capital in the stack. Policies are bespoke and written against specific protocols, vaults, and custody arrangements following a formal underwriting process.",
    coveragePoints: [
      "Smart contract exploit and reentrancy losses",
      "Oracle manipulation and price feed failures",
      "Protocol governance attacks",
      "Custodial insolvency or bankruptcy of a qualified custodian",
      "Bridge failures affecting cross-chain deposits",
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
      "Traditional D&O insurance was not designed for the distinct exposure profile of digital asset companies. Chainproof's D&O product is purpose-built for the regulatory, securities, and governance liabilities facing executives, board members, and core contributors at crypto-native organisations.",
    details:
      "Policies cover both Side A (personal liability, direct coverage for individuals) and Side B (corporate indemnification) structures, with extensions for regulatory investigations by financial authorities worldwide.",
    coveragePoints: [
      "SEC, CFTC, and international regulatory investigations",
      "Securities class actions and derivative shareholder suits",
      "DAO governance disputes and treasury actions",
      "Token launch and listing-related claims",
      "Employment practices and wrongful termination in crypto-native contexts",
    ],
    eligibility: "Crypto exchanges, DeFi protocols, DAOs, digital asset funds, Web3 infrastructure companies",
  },
  {
    id: "slashing-insurance",
    icon: Cpu,
    title: "Slashing Insurance",
    tagline: "First-party protection for validators and institutional stakers",
    featured: false,
    description:
      "As institutional staking grows, so does the financial consequence of slashing events. Chainproof provides first-party indemnification for validators and institutional stakers who suffer losses from protocol-enforced penalties — whether caused by client bugs, infrastructure failure, or double-signing events.",
    details:
      "Coverage applies across all major Proof-of-Stake networks and is underwritten based on an assessment of the validator's infrastructure, client diversity, key management practices, and historical performance data.",
    coveragePoints: [
      "Slashing from double-signing or equivocation events",
      "Correlated slashing from client bugs across a validator set",
      "Infrastructure downtime penalties (inactivity leaks)",
      "Third-party staking provider failures",
      "Losses from Ethereum withdrawal queue delays post-slashing",
    ],
    eligibility: "Institutional validators, liquid staking protocols, staking-as-a-service providers, digital asset funds",
  },
  {
    id: "crime-insurance",
    icon: Activity,
    title: "Crime Insurance",
    tagline: "Comprehensive coverage for digital asset theft and fraud",
    featured: false,
    description:
      "Digital asset organisations face a distinct profile of crime exposures — from sophisticated social engineering attacks to insider theft of private keys. Chainproof's crime product provides first-party coverage against the full spectrum of cyber-enabled financial crime targeting digital asset treasuries and operational accounts.",
    details:
      "Unlike traditional crime policies with broad cryptocurrency exclusions, Chainproof's coverage is written specifically for digital asset environments, with claims handling expertise to assess on-chain evidence and quantify losses accurately.",
    coveragePoints: [
      "Internal theft and dishonest employee acts",
      "Social engineering and business email compromise (BEC)",
      "Fraudulent instruction and impersonation attacks",
      "Private key theft via malware or physical compromise",
      "Ransomware and extortion targeting crypto treasuries",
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
