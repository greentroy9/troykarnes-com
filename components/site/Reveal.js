"use client";
import { useEffect } from "react";

// Adds `js` to the .d3 wrapper, then fades each piece in as it arrives.
// Matches the mockup: no motion when the viewer asks for none.
const SEL =
  ".hero .copy, .ihero .copy, .path .top, .st, .support .lbl, .support h2, .sup," +
  ".journey .lbl, .stat, .work .lbl, .work .col, .plate .lbl, .plate blockquote, .plate .attrib," +
  ".book .wrap > div, .news .wrap > *, .close .wrap > *, .stations, .sec .wrap > *";

export default function Reveal({ scopeId }) {
  useEffect(() => {
    const root = document.getElementById(scopeId);
    if (!root) return;
    root.classList.add("js");

    const els = Array.from(root.querySelectorAll(SEL));
    const showAll = () => els.forEach((e) => e.classList.add("is-in"));

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [scopeId]);

  return null;
}
