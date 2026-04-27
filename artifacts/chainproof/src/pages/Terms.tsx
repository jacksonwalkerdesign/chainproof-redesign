import React from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const lastUpdated = "January 1, 2024";

const sections = [
  {
    id: "agreement",
    heading: "Agreement to Terms",
    content: [
      "These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity (\u201cyou\u201d) and Chainproof Digital Asset Insurance Ltd. (\u201cChainproof,\u201d \u201cwe,\u201d \u201cus,\u201d or \u201cour\u201d), concerning your access to and use of the https://www.chainproof.co website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the \u201cSite\u201d).",
      "Supplemental terms and conditions or documents that may be posted on the Site from time to time are hereby expressly incorporated herein by reference. We reserve the right, in our sole discretion, to make changes or modifications to these Terms of Use at any time and for any reason. We will alert you about any changes by updating the \u201cLast updated\u201d date of these Terms of Use, and you waive any right to receive specific notice of each such change. It is your responsibility to periodically review these Terms of Use to stay informed of updates. You will be subject to, and will be deemed to have been made aware of and to have accepted, the changes in any revised Terms of Use by your continued use of the Site after the date such revised Terms of Use are posted.",
      "The information provided on the Site is not intended for distribution to or use by any person or entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or which would subject us to any registration requirement within such jurisdiction or country. Accordingly, those persons who choose to access the Site from other locations do so on their own initiative and are solely responsible for compliance with local laws and any laws applicable to them.",
      "All users who are minors in the jurisdiction in which they reside (generally under the age of 18) must have the permission of, and be directly supervised by, their parent or guardian to use the Site. If you are a minor, you must have your parent or guardian read and agree to these Terms of Use prior to you using the Site.",
    ],
  },
  {
    id: "ip-rights",
    heading: "Intellectual Property Rights",
    content: [
      "Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the \u201cContent\u201d) and the trademarks, service marks, and logos contained therein (the \u201cMarks\u201d) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws and various other intellectual property rights and unfair competition laws of the United States, international copyright laws, and international conventions.",
      "Provided that you are eligible to use the Site, you are granted a limited license to access and use the Site and to download or print a copy of any portion of the Content to which you have properly gained access solely for your personal, non-commercial use in a manner that is not disparaging of or adverse to us, subject to the restrictions in these Terms of Use. We reserve all rights not expressly granted to you in and to the Site, the Content and the Marks.",
    ],
  },
  {
    id: "user-representations",
    heading: "User Representations",
    content: [
      "By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Use; (4) you are not under the age of 13; (5) you are not a minor in the jurisdiction in which you reside, or if a minor, you have received parental permission to use the Site; (6) you will not access the Site through automated or non-human means, whether through a bot, script or otherwise; (7) you will not use the Site for any illegal or unauthorized purpose; and (8) your use of the Site will not violate any applicable law or regulation.",
      "If you provide any information that is untrue, inaccurate, not current, or incomplete, we have the immediate right to suspend or terminate your account and refuse any and all current or future access to or use of the Site (or any portion thereof).",
    ],
  },
  {
    id: "user-registration",
    heading: "User Registration",
    content: [
      "You may be required to register with the Site. You agree to keep your password confidential and will be responsible for all use of your account and password. We reserve the right to remove, reclaim, or change a username you select if we determine, in our sole discretion, that such username is inappropriate, obscene, or otherwise objectionable.",
    ],
  },
  {
    id: "prohibited-activities",
    heading: "Prohibited Activities",
    content: [
      "You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.",
      "As a user of the Site, you agree not to:",
    ],
    list: [
      "Systematically retrieve data or other content from the Site to create or compile, directly or indirectly, a collection, compilation, database, or directory without written permission from us.",
      "Make any unauthorized use of the Site, including collecting usernames and/or email addresses of users by electronic or other means for the purpose of sending unsolicited email, or creating user accounts by automated means or under false pretenses.",
      "Use a buying agent or purchasing agent to make purchases on the Site.",
      "Use the Site to advertise or offer to sell goods and services.",
      "Circumvent, disable, or otherwise interfere with security-related features of the Site, including features that prevent or restrict the use or copying of any Content or enforce limitations on the use of the Site and/or the Content contained therein.",
      "Engage in unauthorized framing of or linking to the Site.",
      "Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.",
      "Make improper use of our support services or submit false reports of abuse or misconduct.",
      "Engage in any automated use of the system, such as using scripts to send comments or messages, or using any data mining, robots, or similar data gathering and extraction tools.",
      "Interfere with, disrupt, or create an undue burden on the Site or the networks or services connected to the Site.",
      "Attempt to impersonate another user or person or use the username of another user.",
      "Sell or otherwise transfer your profile.",
      "Use any information obtained from the Site in order to harass, abuse, or harm another person.",
    ],
  },
  {
    id: "user-contributions",
    heading: "User Generated Contributions",
    content: [
      "The Site may invite you to chat, contribute to, or participate in blogs, message boards, online forums, and other functionality, and may provide you with the opportunity to create, submit, post, display, transmit, perform, publish, distribute, or broadcast content and materials to us or on the Site, including but not limited to text, writings, video, audio, photographs, graphics, comments, suggestions, or personal information or other material (collectively, \u201cContributions\u201d).",
      "Contributions may be viewable by other users of the Site and through third-party websites. As such, we do not owe you any obligation to treat any Contributions you transmit as confidential or proprietary. When you create or make available any Contributions, you thereby represent and warrant that your Contributions comply with our guidelines and do not violate any applicable law or regulation.",
    ],
  },
  {
    id: "third-party",
    heading: "Third-Party Websites and Content",
    content: [
      "The Site may contain (or you may be sent via the Site) links to other websites (\u201cThird-Party Websites\u201d) as well as articles, photographs, text, graphics, pictures, designs, music, sound, video, information, applications, software, and other content or items belonging to or originating from third parties (\u201cThird-Party Content\u201d). Such Third-Party Websites and Third-Party Content are not investigated, monitored, or checked for accuracy, appropriateness, or completeness by us, and we are not responsible for any Third-Party Websites accessed through the Site or any Third-Party Content posted on, available through, or installed from the Site.",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing Law",
    content: [
      "These Terms of Use and your use of the Site are governed by and construed in accordance with the laws of the State of New York applicable to agreements made and to be entirely performed within the State of New York, without regard to its conflict of law principles.",
    ],
  },
  {
    id: "dispute-resolution",
    heading: "Dispute Resolution",
    content: [
      "To expedite resolution and control the cost of any dispute, controversy, or claim related to these Terms of Use (each a \u201cDispute\u201d and collectively, the \u201cDisputes\u201d) brought by either you or us (individually, a \u201cParty\u201d and collectively, the \u201cParties\u201d), the Parties agree to first attempt to negotiate any Dispute (except those Disputes expressly provided below) informally for at least thirty (30) days before initiating arbitration. Such informal negotiations commence upon written notice from one Party to the other Party.",
      "If for any reason, a Dispute proceeds in court rather than arbitration, the Dispute shall be commenced or prosecuted in the state and federal courts located in the United States in Delaware, and the Parties hereby consent to, and waive all defenses of lack of personal jurisdiction, and forum non conveniens with respect to venue and jurisdiction in such state and federal courts.",
      "The Parties agree that any arbitration shall be limited to the Dispute between the Parties individually. To the full extent permitted by law, (a) no arbitration shall be joined with any other proceeding; (b) there is no right or authority for any Dispute to be arbitrated on a class-action basis or to utilize class action procedures; and (c) there is no right or authority for any Dispute to be brought in a purported representative capacity on behalf of the general public or any other persons.",
    ],
  },
  {
    id: "corrections",
    heading: "Corrections",
    content: [
      "There may be information on the Site that contains typographical errors, inaccuracies, or omissions, including descriptions, pricing, availability, and various other information. We reserve the right to correct any errors, inaccuracies, or omissions and to change or update the information on the Site at any time, without prior notice.",
    ],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer",
    content: [
      "THE SITE IS PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS. YOU AGREE THAT YOUR USE OF THE SITE AND OUR SERVICES WILL BE AT YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SITE AND YOUR USE THEREOF, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.",
      "We make no warranties or representations about the accuracy or completeness of the Site's content or the content of any websites linked to the Site and we will assume no liability or responsibility for any (1) errors, mistakes, or inaccuracies of content and materials, (2) personal injury or property damage, of any nature whatsoever, resulting from your access to and use of the Site, (3) any unauthorized access to or use of our secure servers and/or any and all personal information and/or financial information stored therein.",
    ],
  },
  {
    id: "limitations",
    heading: "Limitations of Liability",
    content: [
      "IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR USE OF THE SITE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.",
    ],
  },
  {
    id: "data",
    heading: "Data and Electronic Communications",
    content: [
      "We will maintain certain data that you transmit to the Site for the purpose of managing the performance of the Site, as well as data relating to your use of the Site. Although we perform regular routine backups of data, you are solely responsible for all data that you transmit or that relates to any activity you have undertaken using the Site. You agree that we shall have no liability to you for any loss or corruption of any such data, and you hereby waive any right of action against us arising from any such loss or corruption of such data.",
    ],
  },
  {
    id: "contact",
    heading: "Contact Us",
    content: [
      "In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at inquiries@chainproof.co.",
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

export default function Terms() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20 flex flex-col">
      <Nav />

      <main className="flex-1 pt-36 pb-24 px-4">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-16 pb-10" style={{ borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}>
            <p className="font-mono text-[10px] tracking-widest uppercase text-gray-500 mb-5">Legal</p>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-5">
              Terms of Use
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
