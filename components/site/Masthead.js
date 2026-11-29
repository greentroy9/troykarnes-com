import Link from "next/link";

// CSS-only menu: the checkbox drives the nav open below 820px. No JS needed.
export default function Masthead() {
  return (
    <header className="mast">
      <div className="wrap">
        <Link href="/" className="wordmark">
          Troy Karnes
        </Link>
        <input type="checkbox" id="navtoggle" className="navtoggle" hidden />
        <label htmlFor="navtoggle" className="burger" aria-label="Open menu">
          <span></span>
          <span></span>
          <span></span>
        </label>
        <nav>
          <Link href="/heros-draft">The Hero&rsquo;s Draft</Link>
          <Link href="/ghostwriting">Ghostwriting</Link>
          <Link href="/about">About</Link>
          <Link href="/writing">My Work</Link>
          <Link href="/begin" className="apply">
            Apply Here &rarr;
          </Link>
        </nav>
      </div>
    </header>
  );
}
