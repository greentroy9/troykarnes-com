import Masthead from "./Masthead";
import SiteFooter from "./SiteFooter";
import Reveal from "./Reveal";

// Wraps a redesigned page. Everything the redesign styles lives inside .d3,
// so /journal is never touched by it.
export default function Site({ children }) {
  return (
    <div className="d3" id="d3">
      <Masthead />
      {children}
      <SiteFooter />
      <Reveal scopeId="d3" />
    </div>
  );
}
