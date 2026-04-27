import Home from "@/pages/Home";
import Careers from "@/pages/Careers";
import Team from "@/pages/Team";
import Products from "@/pages/Products";

const path = window.location.pathname.replace(/\/$/, "") || "/";

export default function App() {
  if (path === "/careers") return <Careers />;
  if (path === "/team") return <Team />;
  if (path === "/products") return <Products />;
  return <Home />;
}
