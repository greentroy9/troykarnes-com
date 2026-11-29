import Image from "next/image";
import Link from "next/link";
import Site from "@/components/site/Site";
import Strip from "@/components/site/Strip";
import testimonials from "@/data/testimonials.json";

export const metadata = {
  title: "Ghostwriting",
  description:
    "Three times per year I fully ghostwrite a book for a leader. You provide the insights, I put words to them.",
};

const quotes = testimonials.filter((t) => t.slot === "ghostwriting-set");

export default function Ghostwriting() {
  return (
    <Site>
      <section className="ihero">
        <div className="bg">
          <Image
            src="/images/troy-foothills.jpg"
            alt="Troy Karnes in the Colorado foothills"
            width={2400}
            height={1600}
            sizes="100vw"
            priority
            style={{ objectPosition: "center 16%" }}
          />
        </div>
        <div className="scrim"></div>
        <div className="wrap">
          <div className="copy">
            <div className="lbl">Done for you</div>
            <h1>Ghostwriting</h1>
            <p className="deck">
              You provide the insights. I put words to them.
            </p>
            <Link href="/begin" className="cta">
              Apply Here &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap prose">
          <p className="lead">
            Three times per year I will work with a leader to fully ghostwrite
            their book.
          </p>
          <p>
            Typically projects take 9-14 months from start to finish. The
            experience includes private sessions to begin the journey, on-going
            interviews to fully encapsulate your ideas and preserve your voice,
            research as needed, review sessions so you always feel connected to
            the work, and copy-editing with a curated group of professionals.
            Every step is designed to ensure you have an elevated experience and
            walk away with an incredible manuscript.
          </p>
          <p>
            With limited capacity for these experiences, please click below to
            apply for a session where we can discuss your idea.
          </p>
          <Link href="/begin" className="after">
            Apply Here &rarr;
          </Link>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="lbl">Words from clients</div>
          <div className="quotes">
            {quotes.map((t) => (
              <div key={t.id}>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                {(t.name || t.title) && (
                  <div className="who">
                    {[t.name, t.title].filter(Boolean).join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Strip
        src="/images/sunset-orange-blue.jpg"
        alt="A wide orange and deep blue sunset sky"
        position="center 65%"
        width={2400}
        height={1057}
      />
    </Site>
  );
}
