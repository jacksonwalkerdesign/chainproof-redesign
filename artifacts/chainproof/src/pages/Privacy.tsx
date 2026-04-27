import React from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const lastUpdated = "January 1, 2024";

const sections = [
  {
    id: "introduction",
    heading: "Introduction",
    content: [
      "This disclosure and privacy policy (\u201cPrivacy Policy\u201d) governs the manner in which the Site and Chainproof Digital Asset Insurance Ltd. (\u201cChainproof\u201d) collects, uses, maintains and discloses information collected from you as a visitor, user, applicant, client, or any other person accessing the Site. Capitalized terms not defined herein shall have the meanings set forth in the Terms of Use.",
    ],
  },
  {
    id: "information-collected",
    heading: "Information Collected",
    content: [
      "We may collect/store/distribute information submitted by you, including but not limited to any information through which we can identify you as an individual (\u201cPersonal Data\u201d), as further described below. The Personal Data we collect about you when you use or access our Site includes the following:",
    ],
    list: [
      "Your contact details \u2014 your name, address, telephone number, and email address.",
      "Your electronic identification data \u2014 such as IP address, connection time, and browser type.",
      "Information relating to your use of our Site \u2014 such as the pages you visit and how you navigate the Site.",
      "Any other information you voluntarily provide to us through the Site.",
    ],
  },
  {
    id: "how-collected",
    heading: "How Information Is Collected",
    content: [
      "Collection of your information and Personal Data may be gathered by (but not limited to) the following methods:",
      "We may obtain information and Personal Data about you from Internet page forms or by other means you may volunteer, transmit, or make available information. We may also collect information and Personal Data about how you and visitors of our Site uniquely surf or browse our Site (this may include but not limited to, the originating server of you as a visitor/user/applicant).",
      "We may use cookies (a cookie is software that a Web server can store on your PC and use to identify you should you visit the web site again) to track how you use our Site. It is possible that the information submitted or collected or made accessible from you may be Personal Data.",
    ],
  },
  {
    id: "purposes",
    heading: "Purposes and Use of Gathered and Submitted Information",
    content: [
      "Chainproof collects and uses the information submitted by you or made accessible to us via the Site, including but not limited to your Personal Data, for the purposes below or for purposes on a lawful basis. By submitting or making accessible such information to us via the Site you consent to our use of that information for the same purposes. To the extent we already hold information about you, we may also use that information for the same purposes.",
      "We may use your information, including but not limited to your Personal Data, to enable performing any agreements entered into between you and us, and to provide you with the information and services that you request, including managing and handling your requests, inquiries or complaints.",
      "We may use your information, including but not limited to your Personal Data, to send you marketing communications (such as newsletters, promotions, offerings, news, or service updates) via email, messaging, telephonic, or other electronic means, but we will do so subject to your consent. You can withdraw your consent at any time.",
      "If you are an existing client, we may use your information, including but not limited to your Personal Data, for the purpose of advertising our services, products, offerings, programs, and protocols that may be of interest to you based on our services that you have previously used.",
      "We may use your information, including but not limited to your Personal Data, to comply with a legal obligation to which we are subject (such as maintaining appropriate business records, conducting due diligence, know your client identification, anti-money laundering, counter-terrorism, or other processes), complying or cooperating with requests by governmental or law enforcement agencies, regulatory bodies, or other bodies having oversight or prudential jurisdiction or as otherwise required by law.",
    ],
  },
  {
    id: "links",
    heading: "Links",
    content: [
      "Links listed on the Site are for informational purposes only; any use of those links are solely at the user\u2019s discretion and are their own sole responsibility. We offer no warranty or acceptance of responsibility for any and all actions and interactions between users from our site and the linked sites.",
    ],
  },
  {
    id: "disclosure",
    heading: "Information Disclosure / Nonaffiliated Third Parties",
    content: [
      "We may disclose your information to our service providers, partners and other third parties. For the purposes and in the circumstances as described above, we may also use and disclose your Personal Data with third parties. We may also disclose your Personal Data in response to a legal process as well as the transfer or sale of personally identifiable information pursuant to the sale of our business or assets. If we transfer ownership of the Site to an unrelated company we will notify you by email or by general notice on our Site.",
    ],
  },
  {
    id: "cross-border",
    heading: "Cross-Border Transfers of Your Personal Data",
    content: [
      "Chainproof is a Bermuda-based company operating internationally. To fulfill our contractual and regulatory obligations, your Personal Data may be transferred to, stored, and processed in countries other than your country of residence. We take appropriate safeguards to ensure that your Personal Data remains protected in accordance with this Privacy Policy regardless of where it is processed.",
    ],
  },
  {
    id: "opt-out",
    heading: "Privacy Notice and Opt Out",
    content: [
      "As required by United States Federal Trade Commission (\u201cFTC\u201d) regulation: By acknowledging receipt of this Privacy Policy, you also consent to receive your periodic notice of the Privacy Policy via this web site. By acknowledging receipt of this Privacy Policy, you also consent to receive your opt out notice and opportunity to opt out, as required by FTC regulation, via this web site.",
      "We may disclose Personal Data about you to nonaffiliated third parties, as previously described in this Privacy Policy. You have the right to opt out of this disclosure at any time before or after you submit Personal Data. If you wish to opt out, please email us at inquiries@chainproof.co.",
    ],
  },
  {
    id: "security",
    heading: "Security",
    content: [
      "Your information provided by or made accessible by you, including but not limited to Personal Data, to the extent maintained on our systems is protected using reasonable steps to deter against the loss, misuse and alteration of the information to the extent under our control. Due to the nature of the Internet, computer networks, systems and other factors, we cannot guarantee that the information submitted to, maintained on, or transmitted from our systems or the Site will be completely secure.",
    ],
  },
  {
    id: "retention",
    heading: "Personal Data Retention",
    content: [
      "We retain your Personal Data for as long as required to satisfy the purpose for which it was collected and used unless a longer period is necessary for our legal obligations or to defend a legal claim.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to This Policy",
    content: [
      "We may adjust and make changes to our Privacy Policy at any time. When making changes to this Privacy Policy, we will revise the last updated date at the top of this Privacy Policy. If changes are significant, the changes made will be posted prominently on our website for a reasonable period of time.",
    ],
  },
  {
    id: "contact",
    heading: "Contact Us",
    content: [
      "For questions or comments regarding this Privacy Policy, or to exercise your data rights, please contact us at inquiries@chainproof.co.",
    ],
  },
];

function LegalSection({ section }: { section: typeof sections[0] }) {
  return (
    <div id={section.id} className="scroll-mt-28 mb-12">
      <h2 className="text-xl font-semibold text-white mb-4 tracking-tight">
        {section.heading}
      </h2>
      {section.content.map((p, i) => (
        <p key={i} className="text-gray-300 leading-relaxed mb-4 text-[15px]">
          {p}
        </p>
      ))}
      {section.list && (
        <ul className="mt-2 mb-4 space-y-2 pl-4">
          {section.list.map((item, i) => (
            <li key={i} className="text-gray-300 text-[15px] leading-relaxed relative pl-4">
              <span className="absolute left-0 top-[0.6em] w-1 h-1 rounded-full bg-gray-500 inline-block" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20 flex flex-col">
      <Nav />

      <main className="flex-1 pt-36 pb-24 px-4">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-16 pb-10" style={{ borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}>
            <p className="font-mono text-[10px] tracking-widest uppercase text-gray-500 mb-5">Legal</p>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-5">
              Privacy Policy
            </h1>
            <p className="text-gray-500 text-sm">Last updated: {lastUpdated}</p>
          </div>

          {sections.map((section) => (
            <LegalSection key={section.id} section={section} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
