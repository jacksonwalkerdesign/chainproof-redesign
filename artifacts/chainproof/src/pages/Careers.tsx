import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AtmosphericHeader from "@/components/AtmosphericHeader";
import { glassCard } from "@/lib/design";

const openings = [
  { role: "Smart Contract Underwriter", dept: "Risk", loc: "Remote / Global" },
  { role: "Actuary, Digital Assets", dept: "Actuarial", loc: "Remote / US" },
  { role: "Senior Rust Developer", dept: "Engineering", loc: "Remote / Global" },
  { role: "Head of Compliance", dept: "Legal", loc: "Bermuda" },
];

const values = [
  {
    title: "Disciplined underwriting",
    body: "We price risk with precision — not volume. Every policy we write reflects deep technical diligence and sound actuarial judgment.",
  },
  {
    title: "Institutional standards",
    body: "We hold ourselves to the same standards as the incumbents we're disrupting. Regulated, transparent, and built for longevity.",
  },
  {
    title: "Builders welcome",
    body: "The problems we're solving don't have playbooks yet. We need people who are comfortable with ambiguity and energized by building from first principles.",
  },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      <Nav />

      <AtmosphericHeader
        eyebrow="Careers"
        title="Join the team"
        subtitle="We're building the institutional infrastructure for digital asset risk transfer. Come work on hard problems that matter."
      />

      {/* Values */}
      <section className="px-4 py-24 max-w-5xl mx-auto page-enter">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {values.map(({ title, body }, i) => (
            <div key={i} className="p-8 rounded-2xl" style={glassCard}>
              <h3 className="mb-3 text-base font-medium text-white tracking-tight">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Open Roles */}
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white mb-2">Open roles</h2>
          <p className="text-gray-400 text-sm">All roles are open to exceptional candidates globally unless otherwise noted.</p>
        </div>

        <div className="flex flex-col mb-12">
          {openings.map((job, i) => (
            <a
              key={i}
              href="mailto:careers@chainproof.co"
              className="group flex flex-col md:flex-row md:items-center justify-between py-6 -mx-4 px-4 rounded-lg transition-colors hover:bg-white/[0.02]"
              style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
            >
              <div className="mb-2 md:mb-0 flex items-center gap-3">
                <h4 className="text-lg font-medium text-white group-hover:text-[#4DDAFF] transition-colors tracking-tight">
                  {job.role}
                </h4>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-400 font-medium">
                <span className="w-28">{job.dept}</span>
                <span className="w-32 text-right">{job.loc}</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-[#4DDAFF] transition-opacity" />
              </div>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 p-4 rounded-xl w-fit" style={glassCard}>
          <Mail className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-300">
            Don't see a fit? Reach out at{" "}
            <a href="mailto:careers@chainproof.co" className="text-white hover:underline">
              careers@chainproof.co
            </a>
          </span>
        </div>
      </section>

      <Footer />
    </div>
  );
}
