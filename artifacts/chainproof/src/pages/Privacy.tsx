import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function Privacy() {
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
              Privacy Policy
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

            <p>
              Chainproof Digital Asset Insurance Ltd. considers your privacy very important. This Site is not directed nor intended to be used by any individual or individuals under the age of eighteen (18).
            </p>

            <h2>Information Collected</h2>
            <p>
              We may collect/store/distribute information submitted by you, including but not limited to any information through which we can identify you as an individual ("Personal Data"), as further described below. The Personal Data we collect about you when you use or access our Site includes the following:
            </p>
            <ol>
              <li>
                <strong>Your contact details.</strong> Your name, address, telephone number, email address, Internet Protocol address and any other contact details you provide to us.
              </li>
              <li>
                <strong>Your personal characteristics.</strong> This could include your gender, profession, job title, patterns, marital status (if shown on identification cards) or other personal characteristics that are requested or provided to identify you.
              </li>
              <li>
                <strong>Recording of images, audio, video, text, or messaging footage.</strong> When you enter our buildings or premises or access our Site, you may be recorded by our video, audio, or motion surveillance systems and such recordings may be used for the purposes of safety, operations, training, or our business. You may also be recorded on image, audio, video, text, or messaging footage during events, such as seminars, meet-ups, or "Ask Me Anything" sessions, that we host or sponsor.
              </li>
              <li>
                <strong>Your communication data.</strong> Your requests, any complaints you may have and any other data that we receive if we communicate with you through any channels or otherwise.
              </li>
              <li>
                <strong>Any other personal data.</strong> This includes any personal data that you disclose to us during the course of your contractual relationship with us, either voluntarily or upon request.
              </li>
              <li>
                <strong>"Know Your Client" (or "KYC") or anti-money laundering/counter-terrorism financing information.</strong> Chainproof may be required by applicable law or regulation in certain circumstances to conduct, or work with third party service providers to conduct, "know your client" identification and/or anti-money laundering/counter-terrorism financing procedures.
              </li>
            </ol>

            <h2>Collection Methods</h2>
            <p>
              Collection of your information and Personal Data may be gathered by (but not limited to) the following methods:
            </p>
            <p>
              We may obtain information and Personal Data about you from Internet page forms or by other means you may volunteer, transmit, or make available information. We may also collect information and Personal Data about how you and visitors of our Site uniquely surf or browse our Site (this may include but not limited to, the originating server of you as a visitor/user/applicant).
            </p>
            <p>
              We may use cookies (a cookie is software that a Web server can store on your PC and use to identify you should they visit the web site again) to track how you use our Site. It is possible that the information submitted or collected or made accessible from you may be Personal Data.
            </p>

            <h2>Purposes and Use of Gathered and Submitted Information</h2>
            <p>
              Chainproof collects and uses the information submitted by you or made accessible to us via the Site, including but not limited to your Personal Data, for the purposes below or for purposes on a lawful basis. By submitting or making accessible such information to us via the Site you consent to our use of that information for the same purposes.
            </p>
            <p>
              We may use your information, including but not limited to your Personal Data, to enable performing any agreements entered into between you and us, and to provide you with the information and services that you request, including managing and handling your requests, inquiries or complaints.
            </p>
            <p>
              We may use your information, including but not limited to your Personal Data, to send you marketing communications (such as newsletters, promotions, offerings, news, or service updates) via email, messaging, telephonic, or other electronic means, but we will do so subject to your consent. You can withdraw your consent at any time, as further described below.
            </p>
            <p>
              If you are an existing client, we may use your information, including but not limited to your Personal Data, such as your contact details and your electronic identification data, for the purpose of advertising our services, products, offerings, programs, and protocols that may be of interest to you, making contact with you for marketing or other commercial purposes.
            </p>
            <p>
              We may use your information, including but not limited to your Personal Data, for client administration purposes, such as client service agreements administration, or administration of work done subject to client service agreements.
            </p>
            <p>
              We may use your information, including but not limited to your Personal Data, for analyzing and improving the quality of our Site, to measure or understand the effectiveness of marketing or advertising we serve to you and others and to deliver relevant advertising, to operate and expand our business activities, to develop and improve our services, products, offerings, programs, and protocols, to generate aggregated statistics about the users of our Site, to assist in security and fraud prevention, to administer our Site and for internal operations, including troubleshooting, data analyses, vulnerability assessments, testing, research, and statistical purposes.
            </p>
            <p>
              We may use your information, including but not limited to your Personal Data, to comply with a legal obligation to which we are subject (such as maintaining appropriate business records, conducting due diligence, know your client identification, anti-money laundering, counter-terrorism, or other processes), complying or cooperating with requests by governmental or law enforcement agencies, regulatory bodies, or other bodies having oversight or prudential jurisdiction or as otherwise required by law.
            </p>

            <h2>Links</h2>
            <p>
              Links listed on the Site are for informational purposes only. Any use of those links is solely at the user's discretion and their own sole responsibility. We offer no warranty or acceptance of responsibility for any and all actions and interactions between users from our site and the linked sites.
            </p>

            <h2>Information Disclosure / Nonaffiliated Third Parties</h2>
            <p>
              We may disclose your information to our service providers, partners and other third parties. For the purposes and in the circumstances as described above, we may also use and disclose your Personal Data with third parties. We may also disclose your Personal Data in response to a legal process as well as the transfer or sale of personally identifiable information pursuant to the sale of our business or assets. If we transfer ownership of the Site to an unrelated company we will notify you by email or by general notice on our Site.
            </p>

            <h2>Cross-border Transfers of Your Personal Data</h2>
            <p>
              Please be advised that the Site is hosted in the United States and in other regions throughout the world. If you access the Site from the European Economic Area, Asia, or any other region of the world with laws or other requirements governing personal data collection, use, or disclosure that differ from applicable laws in the United States, then through your continued use of the Site, you acknowledge and agree that you are transferring your information, including but not limited to your Personal Data, outside of your region to the United States or to any other region of the world, and you expressly consent to have your Personal Data transferred to and processed in the United States or any other region of the world.
            </p>

            <h2>Privacy Notice and Opt Out Notice</h2>
            <p>
              As required by United States Federal Trade Commission ("FTC") regulation: By acknowledging receipt of this Privacy Policy, you also consent to receive your periodic notice of the Privacy Policy, via this web site. By acknowledging receipt of this Privacy Policy, you also consent to receive your opt out notice and opportunity to opt out, as required by FTC regulation, via this web site.
            </p>

            <h2>Security</h2>
            <p>
              Your information provided by or made accessible by you, including but not limited to Personal Data, to the extent maintained on our systems is protected using reasonable steps to deter against the loss, misuse and alteration of the information to the extent under our control. Due to the nature of the Internet, computer networks, systems and other factors, we cannot guarantee that the information submitted to, maintained on, or transmitted from our systems or the Site will be completely secure.
            </p>

            <h2>Personal Data Retention</h2>
            <p>
              We retain your Personal Data for as long as required to satisfy the purpose for which it was collected and used unless a longer period is necessary for our legal obligations or to defend a legal claim.
            </p>

            <h2>Notice for Opt Out</h2>
            <p>
              We may disclose Personal Data about you to nonaffiliated third parties, as previously described in this Privacy Policy. You have the right to opt out of this disclosure at any time before or after you submit Personal Data. If you wish to opt out, please email us at{" "}
              <a href="mailto:info@chainproof.co">info@chainproof.co</a>.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may adjust and make changes to our Privacy Policy at any time. When making changes to this Privacy Policy, we will revise the last updated date at the top of this Privacy Policy. If changes are significant, the changes made will be posted prominently on our website for a reasonable period of time.
            </p>

            <h2>Contact</h2>
            <p>
              For questions or requests related to this Privacy Policy, contact us at{" "}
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
        .prose-legal p {
          margin-bottom: 1rem;
        }
        .prose-legal ol {
          padding-left: 1.5rem;
          margin-bottom: 1rem;
          list-style-type: decimal;
        }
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
