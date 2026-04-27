import React from "react";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/logo.svg";
import { navGlass } from "@/lib/design";
import { handleLink } from "@/lib/router";

const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Team", href: "/team" },
  { label: "Careers", href: "/careers" },
];

function getActivePath() {
  if (typeof window === "undefined") return "/";
  return window.location.pathname;
}

export default function Nav() {
  const path = getActivePath();

  return (
    <div
      className="fixed top-6 left-0 right-0 z-[1000] flex justify-center px-4"
      style={{ viewTransitionName: "header-nav" } as React.CSSProperties}
    >
      <nav
        className="flex items-center justify-between w-full max-w-4xl px-4 py-3 rounded-full shadow-2xl"
        style={navGlass}
      >
        <div className="flex items-center pl-2">
          <a href="/" onClick={(e) => handleLink(e, "/")}>
            <img
              src={logo}
              alt="Chainproof"
              className="h-5 w-auto"
              style={{ transform: "translateY(2px)" }}
            />
          </a>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {links.map(({ label, href }) => {
            const isActive =
              href === "/" ? path === "/" : path.startsWith(href);
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLink(e, href)}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center pr-1">
          <a
            href="mailto:inquiries@chainproof.co"
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-black transition-colors bg-white rounded-full hover:bg-gray-100"
          >
            Get in touch <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>
    </div>
  );
}
