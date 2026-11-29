"use client";
import { usePathname } from "next/navigation";

// Routes already rebuilt in the new design. They carry their own masthead and
// footer, so the old site chrome must not render on them.
const PORTED = ["/ghostwriting", "/heros-draft", "/about", "/writing", "/begin", "/"];

// Hides the old marketing chrome on journal pages and on redesigned pages.
export default function ChromeGate({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/journal")) return null;
  if (PORTED.includes(pathname)) return null;
  return children;
}
