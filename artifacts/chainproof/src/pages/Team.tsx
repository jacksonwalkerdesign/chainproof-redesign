import React from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AtmosphericHeader from "@/components/AtmosphericHeader";
import { glassCard } from "@/lib/design";

import donHo from "@/assets/team/don-ho.png";
import richardMa from "@/assets/team/richard-ma.png";
import josephXu from "@/assets/team/joseph-xu.png";
import kacperBak from "@/assets/team/kacper-bak.png";
import krishnaSriram from "@/assets/team/krishna-sriram.png";
import tylerKraus from "@/assets/team/tyler-kraus.png";
import benjaminSmith from "@/assets/team/benjamin-smith.png";
import leahWills from "@/assets/team/leah-wills.png";
import isabelleFichtl from "@/assets/team/isabelle-fichtl.png";

const team = [
  {
    name: "Don Ho",
    role: "Chief Executive Officer",
    initials: "DH",
    photo: donHo,
    bio: "Leads Chainproof's strategy, product, and regulatory relationships as the company builds out institutional-grade insurance capacity for digital assets.",
  },
  {
    name: "Richard Ma",
    role: "President",
    initials: "RM",
    photo: richardMa,
    bio: "Oversees business development and institutional partnerships. Previously co-founded Quantstamp, a leading smart contract auditing firm.",
  },
  {
    name: "Joseph Xu, PhD",
    role: "Chief Technology Officer",
    initials: "JX",
    photo: josephXu,
    bio: "Leads the engineering and data science teams building Chainproof's onchain risk models and underwriting infrastructure.",
  },
  {
    name: "Kacper Bąk, PhD",
    role: "Chief Information Security Officer",
    initials: "KB",
    photo: kacperBak,
    bio: "Oversees the security architecture of Chainproof's internal systems and smart contract risk assessment methodologies.",
  },
  {
    name: "Krishna Sriram",
    role: "Strategy Officer",
    initials: "KS",
    photo: krishnaSriram,
    bio: "Drives strategic initiatives and market expansion, with a focus on positioning Chainproof within institutional and regulatory frameworks.",
  },
  {
    name: "Tyler Kraus, MBA",
    role: "Compliance Officer",
    initials: "TK",
    photo: tylerKraus,
    bio: "Manages Chainproof's regulatory compliance program across Bermuda and international jurisdictions, working closely with the BMA.",
  },
  {
    name: "Benjamin Smith",
    role: "Underwriting Officer",
    initials: "BS",
    photo: benjaminSmith,
    bio: "Leads underwriting strategy and policy structuring for Chainproof's full suite of digital asset insurance products.",
  },
  {
    name: "Leah Wills Pocrnich, MBA",
    role: "Chief of Staff",
    initials: "LP",
    photo: leahWills,
    bio: "Coordinates cross-functional operations and executive priorities, ensuring disciplined execution across the organization.",
  },
  {
    name: "Isabelle Fichtl",
    role: "Operations Specialist",
    initials: "IF",
    photo: isabelleFichtl,
    bio: "Supports day-to-day operations and client-facing processes, maintaining Chainproof's high standards for institutional service.",
  },
];

function TeamAvatar({
  initials,
  photo,
  name,
}: {
  initials: string;
  photo: string;
  name: string;
}) {
  return (
    <div className="relative w-[76px] h-[76px] mb-5 shrink-0">
      {/* Full-circle glass background — initials visible as a subtle ring layer */}
      <div
        className="absolute inset-0 rounded-full flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(68,111,225,0.32) 0%, rgba(20,50,160,0.20) 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.14), 0 0 0 1px rgba(100,150,255,0.5), 0 0 0 2px rgba(68,111,225,0.12)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <span
          className="text-4xl font-black text-white/[0.12] group-hover:text-white/[0.24] transition-colors duration-300 select-none leading-none"
          style={{ letterSpacing: "-0.04em" }}
        >
          {initials}
        </span>
      </div>

      {/* Circular photo — centered, slightly inset so the ring shows */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-[64px] h-[64px] rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-[1.06]"
          style={{
            boxShadow:
              "0 4px 20px rgba(0,0,0,0.65), 0 1px 0 rgba(255,255,255,0.06) inset",
          }}
        >
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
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

      <section className="px-4 py-24 page-enter">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {team.map(({ name, role, initials, photo, bio }) => (
              <div
                key={name}
                className="group p-8 rounded-2xl flex flex-col items-center text-center transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  boxShadow: "0 0 0 0.5px rgba(255,255,255,0.08)",
                  backdropFilter: "blur(50px)",
                  WebkitBackdropFilter: "blur(50px)",
                  isolation: "isolate",
                  overflow: "hidden",
                }}
              >
                <TeamAvatar initials={initials} photo={photo} name={name} />
                <h3 className="text-base font-semibold text-white tracking-tight mb-1">
                  {name}
                </h3>
                <p className="text-[11px] font-semibold text-[#4DDAFF] mb-4 uppercase tracking-[0.12em]">
                  {role}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
