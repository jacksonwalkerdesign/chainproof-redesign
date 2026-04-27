import React from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AtmosphericHeader from "@/components/AtmosphericHeader";
import { glassCard } from "@/lib/design";

const team = [
  {
    name: "Don Ho",
    role: "Chief Executive Officer",
    initials: "DH",
    bio: "Leads Chainproof's strategy, product, and regulatory relationships as the company builds out institutional-grade insurance capacity for digital assets.",
  },
  {
    name: "Richard Ma",
    role: "President",
    initials: "RM",
    bio: "Oversees business development and institutional partnerships. Previously co-founded Quantstamp, a leading smart contract auditing firm.",
  },
  {
    name: "Joseph Xu, PhD",
    role: "Chief Technology Officer",
    initials: "JX",
    bio: "Leads the engineering and data science teams building Chainproof's onchain risk models and underwriting infrastructure.",
  },
  {
    name: "Kacper Bąk, PhD",
    role: "Chief Information Security Officer",
    initials: "KB",
    bio: "Oversees the security architecture of Chainproof's internal systems and smart contract risk assessment methodologies.",
  },
  {
    name: "Krishna Sriram",
    role: "Strategy Officer",
    initials: "KS",
    bio: "Drives strategic initiatives and market expansion, with a focus on positioning Chainproof within institutional and regulatory frameworks.",
  },
  {
    name: "Tyler Kraus, MBA",
    role: "Compliance Officer",
    initials: "TK",
    bio: "Manages Chainproof's regulatory compliance program across Bermuda and international jurisdictions, working closely with the BMA.",
  },
  {
    name: "Benjamin Smith",
    role: "Underwriting Officer",
    initials: "BS",
    bio: "Leads underwriting strategy and policy structuring for Chainproof's full suite of digital asset insurance products.",
  },
  {
    name: "Leah Wills Pocrnich, MBA",
    role: "Chief of Staff",
    initials: "LP",
    bio: "Coordinates cross-functional operations and executive priorities, ensuring disciplined execution across the organization.",
  },
  {
    name: "Isabelle Fichtl",
    role: "Operations Specialist",
    initials: "IF",
    bio: "Supports day-to-day operations and client-facing processes, maintaining Chainproof's high standards for institutional service.",
  },
];

function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 text-lg font-semibold tracking-wide text-white shrink-0"
      style={{
        background: "linear-gradient(135deg, rgba(68,111,225,0.35) 0%, rgba(40,80,200,0.2) 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 0 0 0 0.5px rgba(68,111,225,0.3)",
      }}
    >
      {initials}
    </div>
  );
}

export default function Team() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      <Nav />

      <AtmosphericHeader
        eyebrow="Team"
        title="The people behind the policy"
        subtitle="A team of insurance veterans, cryptographers, and protocol engineers building the risk infrastructure Web3 needs."
      />

      <section className="px-4 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {team.map(({ name, role, initials, bio }) => (
              <div
                key={name}
                className="group p-8 rounded-2xl flex flex-col transition-colors hover:bg-white/[0.02]"
                style={glassCard}
              >
                <Avatar initials={initials} />
                <h3 className="text-base font-semibold text-white tracking-tight mb-0.5">{name}</h3>
                <p className="text-xs font-medium text-[#4DDAFF] mb-4 uppercase tracking-wider">{role}</p>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
