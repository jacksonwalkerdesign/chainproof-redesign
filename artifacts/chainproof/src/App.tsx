import React, { useState, useEffect } from "react";
import Home from "@/pages/Home";
import Careers from "@/pages/Careers";
import Team from "@/pages/Team";
import Products from "@/pages/Products";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";

function getPath() {
  return window.location.pathname.replace(/\/$/, "") || "/";
}

export default function App() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const handler = () => setPath(getPath());
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  let page: React.ReactNode;
  if (path === "/careers") page = <Careers />;
  else if (path === "/team") page = <Team />;
  else if (path === "/products") page = <Products />;
  else if (path === "/terms") page = <Terms />;
  else if (path === "/privacy") page = <Privacy />;
  else page = <Home />;

  return (
    <>
      {/* Persistent base layer — deep navy gradient so backdrop-filter always has colour to blur through */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          background: "radial-gradient(ellipse 100% 60% at 50% 0%, #0d1b3e 0%, #06101f 55%, #020609 100%)",
          zIndex: 0,
          viewTransitionName: "site-background",
        } as React.CSSProperties}
      />

      {/* Page content — the only element that slides (8px) and fades on route change */}
      <div
        style={{
          viewTransitionName: "page-content",
        } as React.CSSProperties}
      >
        {page}
      </div>
    </>
  );
}
