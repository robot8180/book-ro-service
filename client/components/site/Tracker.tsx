import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { startHeartbeat, trackEvent, trackPageView } from "@/lib/tracking";
import { pushDataLayer } from "@/lib/gtm";

const SCROLL_STEPS = [25, 50, 75, 100];

type ClickKind = "call_click" | "whatsapp_click" | "email_click" | "cta_click";

function describeClick(target: HTMLElement) {
  const el = target.closest<HTMLElement>("a, button, [data-track]");
  if (!el) return null;
  const href = el.getAttribute("href") ?? "";
  const forced = el.dataset.event;
  const kind: ClickKind =
    forced === "call" || href.startsWith("tel:")
      ? "call_click"
      : forced === "whatsapp" || /wa\.me|whatsapp\.com/.test(href)
        ? "whatsapp_click"
        : href.startsWith("mailto:")
          ? "email_click"
          : "cta_click";
  // Name kept for the existing admin dashboard (Supabase) events.
  const name =
    kind === "cta_click" ? (el.tagName === "A" ? "link_click" : "button_click") : kind;
  const label =
    el.dataset.track ||
    el.getAttribute("aria-label") ||
    (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 80) ||
    href ||
    el.tagName.toLowerCase();
  const location = el.closest("header")
    ? "header"
    : el.closest("footer")
      ? "footer"
      : el.closest("[role=dialog]")
        ? "popup"
        : el.className.includes("fixed")
          ? "floating"
          : "page";
  return { kind, name, label, href, location };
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
      pushDataLayer(click.kind, {
        cta_text: click.label,
        cta_url: click.href || undefined,
        cta_location: click.location,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      stopHeartbeat();
    };
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      trackPageView(path, document.title);
      pushDataLayer("virtual_page_view", { page_path: path, page_title: document.title });
    });

    const reached = new Set<number>();
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = (window.scrollY / scrollable) * 100;
      for (const step of SCROLL_STEPS) {
        if (percent >= step && !reached.has(step)) {
          reached.add(step);
          trackEvent("scroll", `${step}%`, path, { depth: step });
          pushDataLayer("scroll_depth", { scroll_percent: step, page_path: path });
        }
      }
    };

    let formStarted = false;
    const onFocusIn = (e: FocusEvent) => {
      if (formStarted || !(e.target instanceof HTMLElement)) return;
      const form = e.target.closest("form");
      if (!form) return;
      formStarted = true;
      const formName = form.id || form.getAttribute("aria-label") || "form";
      trackEvent("form_start", formName, path);
      pushDataLayer("form_start", { form_name: formName, page_path: path });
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
