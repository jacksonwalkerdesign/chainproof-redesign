import Home from "@/pages/Home";
import Careers from "@/pages/Careers";
import Team from "@/pages/Team";

const path = window.location.pathname.replace(/\/$/, "") || "/";

export default function App() {
  if (path === "/careers") return <Careers />;
  if (path === "/team") return <Team />;
  return <Home />;
}
