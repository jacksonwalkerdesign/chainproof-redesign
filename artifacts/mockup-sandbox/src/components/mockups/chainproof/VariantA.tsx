import React from "react";
import { 
  ShieldCheck, 
  ArrowRight, 
  Building2, 
  Globe, 
  Shield, 
  Lock, 
  Gavel, 
  FileText, 
  Anchor,
  CheckCircle2,
  Menu
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function VariantA() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-slate-50 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-[#0a0f1e]/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-blue-500" strokeWidth={2} />
            <span className="text-xl font-bold tracking-tight uppercase">Chainproof</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-300 uppercase">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">Lines of Business</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
          </div>

          <div className="hidden md:block">
            <Button variant="outline" className="border-slate-700 hover:bg-slate-800 text-white rounded-none uppercase tracking-wider text-xs px-6 py-5">
              Get in touch
            </Button>
          </div>
          
          <button className="md:hidden text-slate-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 md:pt-48 md:pb-32 relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
        
        <div className="container mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-widest uppercase rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Regulated in Bermuda</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[1.1] tracking-tighter mb-8 text-white">
              Insuring the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                Future of Web3
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl leading-relaxed font-light">
              The world's first regulated smart contract insurer. Institutional-grade coverage for DeFi protocols, exchanges, and enterprises navigating the digital frontier.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-[#0a0f1e] hover:bg-slate-200 rounded-none uppercase tracking-wider text-sm px-8 py-6 font-semibold group">
                Get in touch
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-slate-700 hover:bg-slate-800 text-white rounded-none uppercase tracking-wider text-sm px-8 py-6">
                Read our methodology
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-slate-800 bg-[#0d1428]">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-8 text-slate-400 text-sm font-semibold tracking-widest uppercase">
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-blue-500" />
              <span>Institutional Grade</span>
            </div>
            <div className="flex items-center gap-3">
              <Gavel className="w-5 h-5 text-blue-500" />
              <span>Fully Regulated</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-blue-500" />
              <span>Global Coverage</span>
            </div>
            <div className="flex items-center gap-3 hidden md:flex">
              <Shield className="w-5 h-5 text-blue-500" />
              <span>Quant-Driven</span>
            </div>
          </div>
        </div>
      </section>

      {/* Lines of Business */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6">Lines of Business</h2>
            <div className="w-20 h-1 bg-blue-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="border border-slate-800 bg-[#0d1428]/50 p-10 hover:border-slate-600 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 group-hover:bg-blue-500 group-hover:text-[#0a0f1e] transition-colors text-blue-500">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">Deposit Insurance</h3>
              <p className="text-slate-400 leading-relaxed font-light">
                Protecting institutional and retail deposits against smart contract vulnerabilities and protocol insolvency.
              </p>
            </div>

            {/* Card 2 */}
            <div className="border border-slate-800 bg-[#0d1428]/50 p-10 hover:border-slate-600 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 group-hover:bg-blue-500 group-hover:text-[#0a0f1e] transition-colors text-blue-500">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">D&O Insurance</h3>
              <p className="text-slate-400 leading-relaxed font-light">
                Directors and Officers liability coverage specifically tailored for DAOs and Web3 foundation leadership.
              </p>
            </div>

            {/* Card 3 */}
            <div className="border border-slate-800 bg-[#0d1428]/50 p-10 hover:border-slate-600 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 group-hover:bg-blue-500 group-hover:text-[#0a0f1e] transition-colors text-blue-500">
                <Anchor className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">Slashing Insurance</h3>
              <p className="text-slate-400 leading-relaxed font-light">
                Mitigating the financial risks of node operators and validators in Proof of Stake networks.
              </p>
            </div>

            {/* Card 4 */}
            <div className="border border-slate-800 bg-[#0d1428]/50 p-10 hover:border-slate-600 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 group-hover:bg-blue-500 group-hover:text-[#0a0f1e] transition-colors text-blue-500">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">Crime Insurance</h3>
              <p className="text-slate-400 leading-relaxed font-light">
                Comprehensive coverage against internal theft, external hacks, and social engineering for digital asset custodians.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Chainproof */}
      <section className="py-32 px-6 border-t border-slate-800 bg-[#0d1428]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6">Why Chainproof</h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center md:text-left">
              <div className="w-12 h-12 mb-6 mx-auto md:mx-0 text-blue-500">
                <Gavel className="w-full h-full" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-4">Regulatory Clarity</h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Licensed and regulated by the Bermuda Monetary Authority, providing the legal certainty required by institutional actors.
              </p>
            </div>
            
            <div className="text-center md:text-left">
              <div className="w-12 h-12 mb-6 mx-auto md:mx-0 text-blue-500">
                <FileText className="w-full h-full" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-4">Deep Expertise</h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Backed by Quantstamp's years of smart contract auditing experience and traditional reinsurance capital.
              </p>
            </div>
            
            <div className="text-center md:text-left">
              <div className="w-12 h-12 mb-6 mx-auto md:mx-0 text-blue-500">
                <ShieldCheck className="w-full h-full" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-4">Purpose-Built</h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Coverage wordings designed from the ground up for the nuances of decentralized finance and digital assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-32 px-6 border-t border-slate-800">
        <div className="container mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6">Careers</h2>
            <div className="w-20 h-1 bg-blue-500 mb-8" />
            <p className="text-slate-400 text-lg font-light max-w-2xl">
              Join the team building the institutional backbone of Web3 insurance. We are a small, expert team tackling a novel frontier.
            </p>
          </div>

          <div className="space-y-px border border-slate-800">
            {/* Job listing header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-slate-900/50 text-xs font-semibold tracking-widest uppercase text-slate-500">
              <span className="col-span-5">Role</span>
              <span className="col-span-3">Department</span>
              <span className="col-span-2">Location</span>
              <span className="col-span-2"></span>
            </div>

            {[
              { title: "Quantitative Risk Analyst", dept: "Underwriting", location: "Remote / Bermuda" },
              { title: "Smart Contract Auditor", dept: "Technical Risk", location: "Remote" },
              { title: "Insurance Counsel", dept: "Legal & Compliance", location: "Bermuda" },
              { title: "Business Development Lead", dept: "Commercial", location: "Remote / US" },
              { title: "Blockchain Infrastructure Engineer", dept: "Engineering", location: "Remote" },
            ].map((job, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-8 py-7 border-b border-slate-800 bg-[#0d1428]/30 hover:bg-[#0d1428]/80 transition-colors group cursor-pointer">
                <div className="col-span-5">
                  <h3 className="font-semibold text-white uppercase tracking-tight group-hover:text-blue-400 transition-colors">{job.title}</h3>
                </div>
                <div className="col-span-3 text-slate-400 text-sm font-light self-center">{job.dept}</div>
                <div className="col-span-2 text-slate-400 text-sm font-light self-center">{job.location}</div>
                <div className="col-span-2 self-center text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider uppercase text-blue-500 group-hover:text-white transition-colors">
                    Apply <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-slate-500 text-sm font-light">
            Don't see your role? Reach out at{" "}
            <a href="mailto:careers@chainproof.co" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-4">
              careers@chainproof.co
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5" />
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-8">Ready to secure <br className="hidden md:block" />your protocol?</h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-light">
            Contact our underwriting team to discuss custom coverage solutions for your specific risk profile.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-none uppercase tracking-wider text-sm px-10 py-8 font-semibold text-lg transition-colors">
            Contact Underwriting
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-6 bg-[#0a0f1e]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-slate-500" />
              <span className="text-lg font-bold tracking-tight uppercase text-slate-300">Chainproof</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium tracking-wider text-slate-500 uppercase">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
          
          <div className="text-center md:text-left text-slate-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Chainproof Insurance Ltd. All rights reserved.</p>
            <p className="mt-2 text-xs">Chainproof Insurance Ltd is regulated by the Bermuda Monetary Authority.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
