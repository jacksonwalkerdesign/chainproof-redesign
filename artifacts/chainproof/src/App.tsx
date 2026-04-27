import Home from "@/pages/Home";
import Careers from "@/pages/Careers";
import Team from "@/pages/Team";
import Products from "@/pages/Products";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";

const path = window.location.pathname.replace(/\/$/, "") || "/";

export default function App() {
  if (path === "/careers") return <Careers />;
  if (path === "/team") return <Team />;
  if (path === "/products") return <Products />;
  if (path === "/privacy") return <Privacy />;
  if (path === "/terms") return <Terms />;
  return <Home />;
}
