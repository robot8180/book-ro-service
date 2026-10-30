import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import SlidingCTA from "./SlidingCTA";
import Tracker from "./Tracker";
export default function Layout() {
  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center bg-fixed text-foreground font-sans"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url('https://24x7roservice.co.in/images/water-bg.jpg')",
      }}
    >
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <SlidingCTA />
      <Tracker />
    </div>
  );
}
