import Image from "next/image";
import Site from "@/components/site/Site";
import Strip from "@/components/site/Strip";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata = {
  title: "Apply",
  description:
    "Apply for a book project with Troy Karnes. Tell me about your book, then book a 45-minute project review call.",
};

const FORMSPREE_URL = "https://formspree.io/f/mwvyynwn";

// Where Formspree redirects after a successful submission (in the new tab)
const NEXT_URL = "https://www.troykarnes.com/begin#book";

export default function Begin() {
  return (
    <Site>
      <section className="ihero brief">
        <div className="bg">
          <Image
            src="/images/Moon-Okoboji Moonset Reflection.jpeg"
            alt="Moonlight on a still lake"
            width={3003}
            height={2872}
            sizes="100vw"
            priority
            style={{ objectPosition: "center 18%" }}
          />
        </div>
        <div className="scrim"></div>
        <div className="wrap">
          <div className="copy">
            <div className="lbl">Apply</div>
            <h1>Tell me about your project</h1>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="lead">
            In service to respecting your time (and mine), please tell me a
            little bit about your project.
          </p>
          <p className="intro" style={{ marginTop: 20 }}>
            I have limited capacity and don&rsquo;t want to waste either of our
            time if I&rsquo;m not the right person to give you and your work the
            time and respect it should get.
          </p>

          <ApplicationForm
            formspreeUrl={FORMSPREE_URL}
            nextUrl={NEXT_URL}
            variant="d3"
          />
        </div>
      </section>

      <Strip
        src="/images/Sunrise-Okoboji 1.jpeg"
        alt="A pink and orange sunrise over a dark treeline"
        width={3012}
        height={3029}
        position="center 72%"
      />

      <section className="sec" id="book">
        <div className="wrap">
          <div className="lbl">Then</div>
          <h2>Pick a time</h2>
          <p className="intro">
            Once your application is in, pick a 45-minute slot below.
            I&rsquo;ll have read through your answers before we talk.
          </p>
          <iframe
            src="https://tidycal.com/troydkarnes/intro-call?embed=true"
            title="Book a project review call with Troy Karnes"
            style={{
              border: 0,
              width: "100%",
              minHeight: 800,
              marginTop: "clamp(24px,3vw,40px)",
              background: "var(--bone)",
            }}
            scrolling="no"
          />
          {/* The embed is a third party in an iframe, so a content blocker, a
              privacy setting or a bad connection can leave it blank with no
              error. This link is the way out: booking never dead-ends. */}
          <a
            href="https://tidycal.com/troydkarnes/intro-call"
            target="_blank"
            rel="noopener noreferrer"
            className="after"
          >
            Open the calendar in a new tab &rarr;
          </a>
        </div>
      </section>
    </Site>
  );
}
