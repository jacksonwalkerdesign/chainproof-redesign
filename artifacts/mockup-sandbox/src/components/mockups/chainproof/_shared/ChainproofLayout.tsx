import React from "react";
import { ShieldCheck, ArrowRight, Menu } from "lucide-react";

export interface ChainproofNavProps {
  bgClass?: string;
  borderClass?: string;
  linkClass?: string;
  ctaClass?: string;
  logoAccentClass?: string;
  navStyle?: React.CSSProperties;
}

export function ChainproofNav({
  bgClass = "bg-[#0a0f1e]/80",
  borderClass = "border-slate-800",
  linkClass = "text-slate-300 hover:text-white uppercase tracking-wide text-xs font-semibold",
  ctaClass = "border-slate-700 hover:bg-slate-800 text-white rounded-none uppercase tracking-wider text-xs px-6 py-2 font-semibold",
  logoAccentClass = "text-blue-500",
  navStyle,
}: ChainproofNavProps) {
  return (
    <nav className={`sticky top-0 z-50 border-b ${borderClass} ${bgClass} backdrop-blur-xl`} style={navStyle}>
      <div className="container mx-auto px-6 h-20 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-2">
          <ShieldCheck className={`w-7 h-7 ${logoAccentClass}`} strokeWidth={2} />
          <span className="text-lg font-bold tracking-tight uppercase text-white">Chainproof</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Home", href: "#home" },
            { label: "Lines of Business", href: "#lines-of-business" },
            { label: "Careers", href: "#careers" },
          ].map((item) => (
            <a key={item.label} href={item.href} className={`transition-colors ${linkClass}`}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className={`border ${ctaClass} flex items-center gap-2`}>
            Get in touch <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <button className="md:hidden text-slate-300 hover:text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}

export interface ChainproofFooterProps {
  bgClass?: string;
  borderClass?: string;
  textClass?: string;
  linkClass?: string;
  logoClass?: string;
}

export function ChainproofFooter({
  bgClass = "bg-[#0a0f1e]",
  borderClass = "border-slate-800",
  textClass = "text-slate-600",
  linkClass = "text-slate-500 hover:text-white transition-colors",
  logoClass = "text-slate-500",
}: ChainproofFooterProps) {
  return (
    <footer className={`border-t ${borderClass} py-12 px-6 ${bgClass}`}>
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          <div className={`flex items-center gap-2 ${logoClass}`}>
            <ShieldCheck className="w-5 h-5" />
            <span className="text-base font-bold tracking-tight uppercase text-slate-300">Chainproof</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
            {["Home", "Lines of Business", "Careers", "Privacy Policy", "Terms"].map((label) => (
              <a key={label} href="#" className={linkClass}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className={`text-sm ${textClass}`}>
          <p>&copy; {new Date().getFullYear()} Chainproof Insurance Ltd. All rights reserved.</p>
          <p className="mt-1 text-xs opacity-70">
            Chainproof Insurance Ltd is regulated by the Bermuda Monetary Authority.
          </p>
        </div>
      </div>
    </footer>
  );
}
