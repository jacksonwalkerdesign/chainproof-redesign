import React from "react";
import logo from "@/assets/logo.svg";

const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Team", href: "/team" },
  { label: "Careers", href: "/careers" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  function handleLegalLink(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (href === "/privacy" || href === "/terms") {
      e.preventDefault();
      window.scrollTo(0, 0);
      window.location.assign(href);
    }
  }

  return (
    <footer className="border-t border-white/[0.06] py-12 px-6 bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          <div className="flex items-center">
            <a href="/">
              <img src={logo} alt="Chainproof" className="h-5 w-auto opacity-70" />
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-xs font-medium">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLegalLink(e, href)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} Chainproof Insurance Ltd. All rights reserved.</p>
          <p className="mt-1 text-xs opacity-70">
            Chainproof Insurance Ltd is regulated by the Bermuda Monetary Authority.
          </p>
        </div>
      </div>
    </footer>
  );
}
