import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import React, { useEffect, useState } from "react";
import SlidingCTA from "./SlidingCTA";
import BookingPrompt from "./BookingPrompt";
export default function Layout() {
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const enabledByParam = params.get("showRibbon") === "1" || params.get("booking") === "1";
    const enabledByStorage = localStorage.getItem("bookingPromoEnabled") === "1";
    setShowBooking(enabledByParam || enabledByStorage);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      {showBooking && <BookingPrompt />}
      <Footer />
      <SlidingCTA />
    </div>
  );
}
