import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { startHeartbeat, trackEvent, trackPageView } from "@/lib/tracking";

function describeClick(target: HTMLElement) {
  const el = target.closest<HTMLElement>("a, button, [data-track]");
  if (!el) return null;
  const href = el.getAttribute("href") ?? "";
  const name = href.startsWith("tel:")
    ? "call_click"
    : href.includes("wa.me")
      ? "whatsapp_click"
      : el.tagName === "A"
        ? "link_click"
        : "button_click";
  const label =
    el.dataset.track ||
    el.getAttribute("aria-label") ||
    (el.textContent ?? "").trim().slice(0, 80) ||
    href ||
    el.tagName.toLowerCase();
  return { name, label };
}

export default function Tracker() {
  const location = useLocation();

  useEffect(() => {
    const stopHeartbeat = startHeartbeat();

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof HTMLElement)) return;
      const click = describeClick(e.target);
      if (!click) return;
      trackEvent(click.name, click.label, window.location.pathname);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      stopHeartbeat();
    };
  }, []);

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return null;
}
