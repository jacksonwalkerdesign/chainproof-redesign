import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AtmosphericHeader from "@/components/AtmosphericHeader";
import { glassCard } from "@/lib/design";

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

const responsibilities = [
  "Support day-to-day business operations and internal processes across the company",
  "Assist the underwriting team with policy administration, documentation, and renewals",
  "Coordinate with the insurance manager on financial reporting and regulatory requirements",
  "Assist with regulatory processes, including tracking KPIs and supporting compliance requirements",
  "Organise and coordinate board meetings, including preparation of materials and follow ups",
  "Support back-office functions including document management, vendor coordination, and workflow tracking",
  "Participate in client and broker calls as required",
];

const requirements = [
  "2–4 years of experience in operations, financial services, insurance, or a similar environment",
  "Experience supporting operational processes across teams",
  "Strong organisational skills and attention to detail",
  "Proactive, reliable, and able to manage multiple workflows independently",
  "Comfortable working across time zones in a fast-paced environment",
  "Strong communication skills and ability to coordinate with internal and external stakeholders",
];

const preferred = [
  "Exposure to insurance, financial services, or regulated environments",
  "Interest in digital assets, Web3, or emerging technologies (including AI)",
  "Experience working in a startup or high-growth environment",
  "Post-secondary degree in a related field",
  "Located in Bermuda",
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

      <section className="px-4 py-24 max-w-5xl mx-auto">

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {values.map(({ title, body }, i) => (
            <div key={i} className="p-8 rounded-2xl" style={glassCard}>
              <h3 className="mb-3 text-base font-medium text-white tracking-tight">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Open Roles heading */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white mb-2">Open roles</h2>
          <p className="text-gray-400 text-sm">We are currently hiring for one position.</p>
        </div>

        {/* Job card */}
        <div
          className="rounded-2xl overflow-hidden mb-12"
          style={glassCard}
        >
          {/* Job header */}
          <div
            className="p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
            style={{ borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#4DDAFF] rounded-full"
                  style={{ background: "rgba(77,218,255,0.10)", border: "0.5px solid rgba(77,218,255,0.3)" }}
                >
                  Now Hiring
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-white mb-1">
                Operations &amp; Underwriting Associate
              </h3>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400 font-medium">
                <span>Operations</span>
                <span className="text-gray-600">·</span>
                <span>Bermuda (preferred) / Remote</span>
              </div>
            </div>
            <a
              href="mailto:apply@chainproof.co"
              className="cp-btn cp-btn-cyan shrink-0 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-black bg-[#4DDAFF] rounded-full whitespace-nowrap"
            >
              Apply now <span className="cp-arrow flex items-center"><ArrowRight className="w-4 h-4" /></span>
            </a>
          </div>

          {/* Job body */}
          <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Left: Overview + Responsibilities */}
            <div>
              <p className="text-gray-300 leading-relaxed mb-8">
                Chainproof is a leading digital asset insurance company focused on underwriting
                blockchain-specific risks. We are seeking a highly organised and proactive individual
                to join our team in a hybrid operations role, supporting both business operations and
                underwriting functions.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm mb-10">
                This is a hands-on position within a fast-moving startup environment, offering broad
                exposure across insurance, regulatory, and operational workflows, with opportunities
                for progression as the company grows.
              </p>

              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500 mb-4">
                Key responsibilities
              </p>
              <ul className="space-y-3">
                {responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1 h-1 rounded-full bg-[#4DDAFF] shrink-0" />
                    <span className="text-sm text-gray-300 leading-snug">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Requirements + Preferred */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500 mb-4">
                Experience &amp; requirements
              </p>
              <ul className="space-y-3 mb-10">
                {requirements.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1 h-1 rounded-full bg-white/40 shrink-0" />
                    <span className="text-sm text-gray-300 leading-snug">{r}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500 mb-4">
                Preferred (not required)
              </p>
              <ul className="space-y-3">
                {preferred.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1 h-1 rounded-full bg-white/20 shrink-0" />
                    <span className="text-sm text-gray-400 leading-snug">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Apply footer */}
          <div
            className="px-8 md:px-10 py-6 flex items-center justify-between gap-4"
            style={{ borderTop: "0.5px solid rgba(255,255,255,0.07)" }}
          >
            <p className="text-sm text-gray-400">
              Submit your resume and cover letter to{" "}
              <a href="mailto:apply@chainproof.co" className="text-white hover:underline">
                apply@chainproof.co
              </a>
            </p>
            <a
              href="mailto:apply@chainproof.co"
              className="cp-btn cp-btn-cyan inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-black bg-[#4DDAFF] rounded-full whitespace-nowrap"
            >
              Apply now <span className="cp-arrow flex items-center"><ArrowRight className="w-3.5 h-3.5" /></span>
            </a>
          </div>
        </div>

        {/* General enquiries */}
        <div className="flex items-center gap-3 p-4 rounded-xl w-fit" style={glassCard}>
          <Mail className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-300">
            General enquiries?{" "}
            <a href="mailto:info@chainproof.co" className="text-white hover:underline">
              info@chainproof.co
            </a>
          </span>
        </div>

      </section>

      <Footer />
    </div>
  );
}
