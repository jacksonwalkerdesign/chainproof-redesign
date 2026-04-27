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

  if (path === "/careers") return <Careers />;
  if (path === "/team") return <Team />;
  if (path === "/products") return <Products />;
  if (path === "/terms") return <Terms />;
  if (path === "/privacy") return <Privacy />;
  return <Home />;
}
