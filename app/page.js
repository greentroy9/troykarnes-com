import Image from "next/image";
import Link from "next/link";
import Site from "@/components/site/Site";
import Strip from "@/components/site/Strip";
import SubstackSubscribe from "@/components/SubstackSubscribe";
import testimonials from "@/data/testimonials.json";

const plate = testimonials.find((t) => t.slot === "home-plate");

const epic = [
  {
    letter: "E",
    name: "Edge",
    body: "Every great book grows from a strong positioning statement. This statement intentionally speaks to a chosen audience hungry for your ideas. We finish this phase with a sharp reader profile and an answer to “what is your book about?”",
  },
  {
    letter: "P",
    name: "Plot",
    body: "I give the same advice to anyone starting on a book project: spend 3x more time on the table of contents than you want to. Spend the time here and the writing phase gets dramatically easier. We finish this phase with a table of contents and summaries for each chapter.",
  },
  {
    letter: "I",
    name: "Infrastructure",
    body: "Every hour we spend building your book’s infrastructure will save you many more staring at a blank screen. When we finish this phase, you will have detailed outlines of every chapter, notes on the evidence you intend to use, and the stories you’ll use to bring the chapter to life for your reader.",
  },
  {
    letter: "C",
    name: "Compose",
    body: "Time to type. You have all your materials prepared and your ideas honed. Now we work and put them all down on the page. With weekly access to writing sessions (Author’s Hours), developmental calls, and feedback on every chapter, you’ll have the support to stick with it and finish your Hero’s Draft.",
  },
];

export default function Home() {
  return (
    <Site>
      <section className="hero">
        <div className="bg">
          <Image
            src="/images/troy-adobe-wall.jpg"
            alt="Troy Karnes against an adobe wall"
            width={2400}
            height={1600}
            sizes="100vw"
            priority
          />
        </div>
        <div className="scrim"></div>
        <div className="wrap">
          <div className="copy">
            <h1>
              Your journey to a <em>Hero Draft</em> starts here.
            </h1>
            <p className="deck">
              Most people start books and don&rsquo;t finish.
              <br />
              I&rsquo;m the guide to make sure you do.
            </p>
            <Link href="/heros-draft" className="cta">
              The Hero&rsquo;s Draft &rarr;
            </Link>
          </div>
        </div>
      </section>

      <Strip
        src="/images/Road to Nowhere.jpeg"
        alt="An open road running toward distant hills"
        width={1546}
        height={2286}
        position="center 86%"
      />

      <section className="path">
        <div className="wrap">
          <div className="top">
            <div className="lbl">The Method</div>
            <h2>The EPIC Process</h2>
            <p className="intro">
              Move from idea to finished manuscript in four phases.
            </p>
          </div>
          <div className="stations">
            {epic.map((p) => (
              <div className="st" key={p.letter}>
                <div className="dot">{p.letter}</div>
                <h3>{p.name}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="work">
        <div className="wrap">
          <div className="lbl">Two ways to work together</div>
          <div className="grid">
            <div className="col">
              <h2>The Hero&rsquo;s Draft</h2>
              <p>
                81% of people believe they have a book in them, but most never
                write it. I help you finish your Hero Draft through my EPIC
                process. Write the book you&rsquo;ve been thinking about.
              </p>
              <Link href="/heros-draft" className="more">
                The full process
              </Link>
            </div>
            <div className="col">
              <h2>Ghostwriting</h2>
              <p>
                Ask me about a more done-for-you service, where you provide the
                insights and I put words to them.
              </p>
              <Link href="/ghostwriting" className="more">
                Ask me about it
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="plate">
        <div className="bg">
          <Image
            src="/images/troy-red-rocks.jpg"
            alt="Troy Karnes in the Colorado mountains"
            width={2000}
            height={1333}
            sizes="100vw"
          />
        </div>
        <div className="sc"></div>
        <div className="wrap">
          <div className="lbl">Words from clients</div>
          <blockquote>&ldquo;{plate.excerpt || plate.quote}&rdquo;</blockquote>
          {(plate.name || plate.title) && (
            <div className="attrib">
              {[plate.name, plate.title].filter(Boolean).join(", ")}
            </div>
          )}
        </div>
      </section>

      <section className="book">
        <div className="wrap">
          <div>
            <Image
              src="/images/NSB Cover Mock Up.png"
              alt="No Silver Bullets by Troy Karnes, book cover on a desk with reading glasses and a notebook"
              width={1200}
              height={959}
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
          <div>
            <div className="lbl">The book</div>
            <h2>No Silver Bullets</h2>
            <p>
              The issues beneath your biggest challenges are never going away.
              So learn to manage them.
            </p>
            <p>
              Nobody makes good decisions when they&rsquo;re Hungry, Angry,
              Lonely, or Tired. Learn how to manage them from someone who fought
              rare cancer while getting sober.
            </p>
            <div className="links">
              <a
                href="https://buy.stripe.com/cNi00kgxY75zeF0cXg9k400"
                target="_blank"
                rel="noopener noreferrer"
                className="buy"
              >
                Buy Directly &rarr;
              </a>
              <a
                href="https://www.audible.com/pd/No-Silver-Bullets-Audiobook/B0G3BVDN83"
                target="_blank"
                rel="noopener noreferrer"
                className="sub"
              >
                Audible
              </a>
              <Link href="/writing" className="sub">
                Read more
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="news">
        <div className="wrap">
          <div>
            <div className="lbl">The newsletter</div>
            <h2>HALT Blog</h2>
            <p>
              Honest (and sometimes embarrassing) stories and insights about how
              to manage challenges we all face.
            </p>
          </div>
          <SubstackSubscribe variant="d3" />
        </div>
      </section>

      <section className="close">
        <div className="wrap">
          <div className="lbl">Next</div>
          <p>Ready to go write that book?</p>
          <p className="sub">Let&rsquo;s have a conversation about it.</p>
          <Link href="/begin">Apply Here</Link>
        </div>
      </section>
    </Site>
  );
}
