import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <span>&copy; {new Date().getFullYear()} Troy Karnes</span>
        <nav>
          <Link href="/heros-draft">Hero&rsquo;s Draft</Link>
          <Link href="/ghostwriting">Ghostwriting</Link>
          <Link href="/about">About</Link>
          <Link href="/writing">My Work</Link>
          <a
            href="https://haltblog.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            HALT Blog
          </a>
        </nav>
      </div>
    </footer>
  );
}
