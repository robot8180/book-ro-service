import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { startHeartbeat, trackEvent, trackPageView } from "@/lib/tracking";

const SCROLL_STEPS = [25, 50, 75, 100];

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
  const path = location.pathname;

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
    const frame = requestAnimationFrame(() => trackPageView(path, document.title));

    const reached = new Set<number>();
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = (window.scrollY / scrollable) * 100;
      for (const step of SCROLL_STEPS) {
        if (percent >= step && !reached.has(step)) {
          reached.add(step);
          trackEvent("scroll", `${step}%`, path, { depth: step });
        }
      }
    };

    let formStarted = false;
    const onFocusIn = (e: FocusEvent) => {
      if (formStarted || !(e.target instanceof HTMLElement)) return;
      const form = e.target.closest("form");
      if (!form) return;
      formStarted = true;
      trackEvent("form_start", form.id || form.getAttribute("aria-label") || "form", path);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [path]);

  return null;
}
