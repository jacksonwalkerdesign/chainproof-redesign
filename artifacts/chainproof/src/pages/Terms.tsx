import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function Terms() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col selection:bg-white/20">
      <Nav />

      <main className="flex-1 pt-36 pb-24 px-6">
        <div className="max-w-[800px] mx-auto">

          <div className="mb-12">
            <motion.p
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4DDAFF] mb-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
            >
              Legal
            </motion.p>
            <motion.h1
              className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-4"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
            >
              Terms of Use
            </motion.h1>
            <motion.p
              className="text-sm text-gray-500"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: "easeOut" }}
            >
              Last updated: 2024
            </motion.p>
          </div>

          <div
            className="prose-legal"
            style={{
              color: "rgba(220,225,235,0.85)",
              lineHeight: "1.8",
              fontSize: "15px",
            }}
          >

            <h2 style={{ marginTop: 0, borderTop: "none", paddingTop: 0 }}>Agreement to Terms</h2>
            <p>
              These terms of use ("Terms of Use") constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you" or "your") and Chainproof Digital Asset Insurance Ltd., including our directors, officers, employees, affiliates, and designees ("Chainproof", "we", "us", or "our"), concerning your access to and use of the <a href="https://chainproof.co">https://chainproof.co</a> website as well as its content, information, materials, and any other services, products, protocols, platforms, reports, information, materials, media form, media channel, mobile website or mobile application related, linked, accessible via, or otherwise connected thereto (collectively, the "Site"). You agree that by accessing or using the Site, you have read, understood, and agreed to be bound by all of these Terms of Use. If you do not agree with all of these terms of use, then you are expressly prohibited from accessing or using the Site and you must immediately discontinue access to or use of the Site.
            </p>
            <p>
              Supplemental terms and conditions or documents that may be posted on the Site from time to time are hereby expressly incorporated herein by reference. We reserve the right, in our sole discretion, to make changes or modifications to these Terms of Use at any time and for any reason. We will alert you about any changes by updating the "Last updated" date of these Terms of Use, and you waive any right to receive specific notice of each such change. It is your responsibility to periodically review these Terms of Use to stay informed of updates. You will be subject to, and will be deemed to have been made aware of and to have accepted, the changes in any revised Terms of Use by your continued use of the Site after the date such revised Terms of Use are posted.
            </p>
            <p>
              The information provided on the Site is not intended for distribution to or use by any person or entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or which would subject us to any registration requirement within such jurisdiction or country. Accordingly, those persons who choose to access the Site from other locations do so on their own initiative and are solely responsible for compliance with local laws and any laws applicable to them.
            </p>
            <p>
              All users who are minors in the jurisdiction in which they reside (generally under the age of 18) must have the permission of, and be directly supervised by, their parent or guardian to use the Site. If you are a minor, you must have your parent or guardian read and agree to these Terms of Use prior to you using the Site.
            </p>

            <h2>Intellectual Property Rights</h2>
            <p>
              Unless otherwise indicated, the Site is our proprietary property and all software (including source code, reference code, snippets, and architectures), technology, information, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (collectively the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws and various other intellectual property rights and competition laws of the United States, foreign jurisdictions, and international conventions. The Content and the Marks are provided on the Site "AS IS" and "WHERE IS" for your information and personal, non-commercial use only. Except as expressly provided in these Terms of Use, no part of the Site and no Content or Marks may be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express prior written permission.
            </p>
            <p>
              Provided that you are eligible to use the Site, you are granted a limited license to access and use the Site and to download or print a copy of any portion of the Content to which you have properly gained access solely for your personal, non-commercial use in a manner that is not disparaging of or adverse to us, subject to the restrictions in these Terms of Use. We reserve all rights not expressly granted to you in and to the Site, the Content and the Marks.
            </p>

            <h2>User Representations</h2>
            <p>
              By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Use; (4) you are not a minor in the jurisdiction in which you reside, or if a minor, you have received parental permission to use the Site; (5) you will not access or use the Site through automated or non-human means, whether through a bot, script, or otherwise; (6) you will not access or use the Site for any illegal or unauthorized purpose; and (7) your access or use of the Site will not violate any applicable law or regulation. You covenant, represent, and warrant that your use of the Site will not cause us to be in violation of any applicable laws or regulations.
            </p>
            <p>
              If you provide any information that is untrue, inaccurate, not current, or incomplete, we have the immediate right to suspend or terminate your account and refuse any and all current or future access to or use of the Site (or any portion thereof).
            </p>

            <h2>User Registration</h2>
            <p>
              You may be required to register with the Site. You agree to keep your password confidential and will be responsible for all use of your account and password. We reserve the right to remove, reclaim, or change a username you select if we determine, in our sole discretion, that such username is inappropriate, obscene, or otherwise objectionable.
            </p>

            <h2>Prohibited Activities</h2>
            <p>
              You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
            </p>
            <p>
              As a user of the Site, you agree not to: systematically retrieve data or other content from the Site to create or compile, directly or indirectly, a collection, compilation, database, or directory without written permission from us; make any unauthorized use of the Site, including collecting usernames and/or email addresses by electronic or other means; use the Site to advertise or offer to sell goods and services; circumvent, disable, or otherwise interfere with security-related features of the Site; engage in unauthorized framing of or linking to the Site; trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords; make improper use of our support services or submit false reports of abuse or misconduct; engage in any automated use of the system, such as using scripts to send comments or messages; interfere with, disrupt, or create an undue burden on the Site or the networks or services connected to the Site; use the Site in a manner inconsistent with any applicable laws or regulations.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms of Use and your use of the Site are governed by and construed in accordance with the laws of the State of New York applicable to agreements made and to be entirely performed within the State of New York, without regard to its conflict of law principles.
            </p>

            <h2>Dispute Resolution</h2>

            <h3>Informal Negotiations</h3>
            <p>
              To expedite resolution and control the cost of any dispute, controversy, or claim related to these Terms of Use (each a "Dispute" and collectively, the "Disputes") brought by either you or us (individually, a "Party" and collectively, the "Parties"), the Parties agree to first attempt to negotiate any Dispute (except those Disputes expressly provided below) informally for at least thirty (30) days before initiating arbitration. Such informal negotiations commence upon written notice from one Party to the other Party.
            </p>

            <h3>Binding Arbitration</h3>
            <p>
              If the Parties are unable to resolve a Dispute through informal negotiations, the Dispute (except those Disputes expressly excluded below) will be finally and exclusively resolved by binding arbitration. YOU UNDERSTAND THAT WITHOUT THIS PROVISION, YOU WOULD HAVE THE RIGHT TO SUE IN COURT AND HAVE A JURY TRIAL. The arbitration shall be commenced and conducted under the Commercial Arbitration Rules of the American Arbitration Association ("AAA") and, where appropriate, the AAA's Supplementary Procedures for Consumer Related Disputes ("AAA Consumer Rules"), both of which are available at the AAA website www.adr.org. Your arbitration fees and your share of arbitrator compensation shall be governed by the AAA Consumer Rules and, where appropriate, limited by the AAA Consumer Rules. If such costs are determined by the arbitrator to be excessive, we will pay all arbitration fees and expenses. The arbitration may be conducted in person, through the submission of documents, by phone, or online. The arbitrator will make a decision in writing, but need not provide a statement of reasons unless requested by either Party. The arbitrator must follow applicable law, and any award may be challenged if the arbitrator fails to do so. Except where otherwise required by the applicable AAA rules or applicable law, the arbitration will take place in the United States in Delaware.
            </p>
            <p>
              If for any reason, a Dispute proceeds in court rather than arbitration, the Dispute shall be commenced or prosecuted in the state and federal courts located in the United States in Delaware, and the Parties hereby consent to, and waive all defenses of lack of personal jurisdiction, and forum non conveniens with respect to venue and jurisdiction in such state and federal courts.
            </p>
            <p>
              In no event shall any Dispute brought by either Party related in any way to the Site be commenced more than one (1) year after the cause of action arose. If this provision is found to be illegal or unenforceable, then neither Party will elect to arbitrate any Dispute falling within that portion of this provision found to be illegal or unenforceable and such Dispute shall be decided by a court of competent jurisdiction within the courts listed for jurisdiction above, and the Parties agree to submit to the personal jurisdiction of that court.
            </p>

            <h3>Restrictions</h3>
            <p>
              The Parties agree that any arbitration shall be limited to the Dispute between the Parties individually. To the full extent permitted by law, (a) no arbitration shall be joined with any other proceeding; (b) there is no right or authority for any Dispute to be arbitrated on a class-action basis or to utilize class action procedures; and (c) there is no right or authority for any Dispute to be brought in a purported representative capacity on behalf of the general public or any other persons.
            </p>

            <h3>Exceptions to Informal Negotiations and Arbitration</h3>
            <p>
              The Parties agree that the following Disputes are not subject to the above provisions concerning informal negotiations and binding arbitration: (a) any Disputes seeking to enforce or protect, or concerning the validity of, any of the intellectual property rights of a Party; (b) any Dispute related to, or arising from, allegations of theft, piracy, invasion of privacy, or unauthorized use; and (c) any claim for injunctive relief.
            </p>

            <h2>Corrections</h2>
            <p>
              There may be information on the Site that contains typographical errors, inaccuracies, or omissions, including descriptions, pricing, availability, and various other information. We reserve the right to correct any errors, inaccuracies, or omissions and to change or update the information on the Site at any time, without prior notice.
            </p>

            <h2>Disclaimer</h2>
            <p>
              The site is provided on an as-is, where-is, and as-available basis. You agree that your access and/or use of the Site, including but not limited to all content, data, information, materials, products, and services available through the Site, is at your own risk. To the fullest extent permitted by applicable law, we disclaim all warranties, express or implied, in connection with the Site and your use thereof, including, without limitation, the implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We make no warranties or representations about the accuracy or completeness of the Site's content or the content of any websites linked to the Site, and we will not assume any liability or responsibility for any errors, mistakes, or inaccuracies of content and materials, personal injury or property damage, of any nature whatsoever, resulting from your access to and use of the Site, any unauthorized access to or use of our secure servers and/or any and all personal information and/or financial information stored therein, any interruption or cessation of transmission to or from the Site, and any bugs, viruses, trojan horses, or the like which may be transmitted to or through the Site by any third party.
            </p>

            <h2>Indemnification</h2>
            <p>
              You agree to defend, indemnify, and hold us harmless, including our subsidiaries, affiliates, and all of our respective officers, agents, partners, and employees, from and against any loss, damage, liability, claim, or demand, including reasonable attorneys' fees and expenses, made by any third party due to or arising out of: (1) your use of the Site; (2) breach of these Terms of Use; (3) any breach of your representations and warranties set forth in these Terms of Use; (4) your violation of the rights of a third party, including but not limited to intellectual property rights; or (5) any overt harmful act toward any other user of the Site with whom you connected via the Site.
            </p>

            <h2>Contact Us</h2>
            <p>
              For questions about these Terms of Use, please contact us at{" "}
              <a href="mailto:info@chainproof.co">info@chainproof.co</a>.
            </p>

          </div>
        </div>
      </main>

      <Footer />

      <style>{`
        .prose-legal h2 {
          color: #ffffff;
          font-size: 1.1rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
          padding-top: 2rem;
          border-top: 0.5px solid rgba(255,255,255,0.07);
        }
        .prose-legal h3 {
          color: rgba(255,255,255,0.85);
          font-size: 0.95rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .prose-legal p {
          margin-bottom: 1rem;
        }
        .prose-legal ol, .prose-legal ul {
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose-legal ol { list-style-type: decimal; }
        .prose-legal ul { list-style-type: disc; }
        .prose-legal li {
          margin-bottom: 0.75rem;
        }
        .prose-legal a {
          color: #4DDAFF;
          text-decoration: none;
        }
        .prose-legal a:hover {
          text-decoration: underline;
        }
        .prose-legal strong {
          color: rgba(255,255,255,0.9);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
