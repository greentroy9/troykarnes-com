import Image from "next/image";
import Link from "next/link";
import Site from "@/components/site/Site";
import Strip from "@/components/site/Strip";
import testimonials from "@/data/testimonials.json";

export const metadata = {
  title: "The Hero's Draft",
  description:
    "Become the author your life has been building toward. Book coaching through the EPIC process, with feedback on every chapter.",
};

const plate = testimonials.find((t) => t.slot === "heros-draft-plate");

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

const support = [
  {
    name: "Author’s Hours",
    body: "Weekly blocks so you can write alongside other authors. Sharing the time and space with other writers builds the creation muscles. Many writers will put down 1,000 words in these sessions.",
  },
  {
    name: "The Notes",
    body: "Continual feedback and encouragement will elevate and expedite the process. Bi-weekly sessions ensure you get the guidance to maintain momentum through every phase.",
  },
  {
    name: "The Margins",
    body: "Between our calls, you still have my support. I’ll make notes on your work, reply by email, and leave voice messages so you don’t feel in the dark between our time together.",
  },
];

const journey = [
  {
    fig: "9–12 mo",
    cap: "Timeline",
    body: "Most Hero’s Drafts finish in this window, but I’m flexible project-to-project.",
  },
  {
    fig: "$9,500",
    cap: "Starting Investment",
    body: "Includes Author’s Hours, bi-weekly calls for notes, and asynchronous feedback.",
  },
  {
    fig: "↺",
    cap: "Peace of Mind",
    body: "A project review call ensures we’re a good fit. There’s a 7-day refundable window when we start. Authors may pause up to 60 days during our work.",
  },
];

export default function HerosDraft() {
  return (
    <Site>
      <section className="ihero tall">
        <div className="bg">
          <Image
            src="/images/troy-foothills-wide.jpg"
            alt="Troy Karnes in the Colorado foothills"
            width={2400}
            height={1600}
            sizes="100vw"
            priority
            style={{ objectPosition: "center 20%" }}
          />
        </div>
        <div className="scrim"></div>
        <div className="wrap">
          <div className="copy">
            <div className="lbl">Book coaching</div>
            <h1>The Hero&rsquo;s Draft</h1>
            <p className="deck">
              Become the author your life has been building toward.
            </p>
            <Link href="/begin" className="cta">
              Apply Here &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap prose">
          <p className="lead">Writing a book requires more than writing.</p>
          <p>
            It takes defining your idea, figuring out exactly who it&rsquo;s
            for, and structuring tens of thousands of words to connect the two
            in a compelling way. Most people give up because they try to do it
            alone. Every hero needs a guide. I support you through the process,
            give you feedback on every chapter, and hold a writing lab so you
            can create a healthy writing habit.
          </p>
        </div>
      </section>

      <Strip
        src="/images/Mountain-Nevada.jpeg"
        alt="A desert mountain catching the last light above the highway"
        width={1594}
        height={1015}
        position="center 60%"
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

      <Strip
        src="/images/Road to Nowhere.jpeg"
        alt="An open road running toward distant hills"
        width={1546}
        height={2286}
        position="center 86%"
      />

      <section className="support">
        <div className="wrap">
          <div className="lbl">Support</div>
          <h2>How I show up for you</h2>
          <div className="trio">
            {support.map((s) => (
              <div className="sup" key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Strip
        src="/images/sunrise-home.jpg"
        alt="An orange and purple sunrise behind bare trees"
        width={2400}
        height={1409}
        position="center 60%"
      />

      <section className="journey">
        <div className="wrap">
          <div className="lbl">The Journey</div>
          <div className="trio">
            {journey.map((j) => (
              <div className="stat" key={j.cap}>
                <div className="fig">{j.fig}</div>
                <div className="cap">{j.cap}</div>
                <p>{j.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="plate">
        <div className="bg">
          <Image
            src="/images/troy-mountains.jpg"
            alt="Troy Karnes in the Colorado mountains"
            width={2000}
            height={3001}
            sizes="100vw"
          />
        </div>
        <div className="sc"></div>
        <div className="wrap">
          <div className="lbl">Words from clients</div>
          <blockquote>
            &ldquo;{plate.excerpt || plate.quote}&rdquo;
          </blockquote>
          {(plate.name || plate.title) && (
            <div className="attrib">
              {[plate.name, plate.title].filter(Boolean).join(", ")}
            </div>
          )}
        </div>
      </section>

      <section className="close">
        <div className="wrap">
          <div className="lbl">Next</div>
          <p>Ready to write your Hero&rsquo;s Draft?</p>
          <p className="sub">
            Click below to tell me more about your project.
          </p>
          <Link href="/begin">Apply Here</Link>
        </div>
      </section>
    </Site>
  );
}
