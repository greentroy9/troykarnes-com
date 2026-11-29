import Image from "next/image";
import Site from "@/components/site/Site";
import Strip from "@/components/site/Strip";
import ReviewsTrack from "@/components/site/ReviewsTrack";
import SubstackSubscribe from "@/components/SubstackSubscribe";
import { fetchRecentPosts } from "@/lib/substack";
import reviews from "@/data/reviews.json";

export const metadata = {
  title: "My Work",
  description:
    "No Silver Bullets and the HALT Blog. Honest stories and insights about how to manage challenges we all face.",
};

// Rebuild the page hourly so new Substack posts appear without a manual deploy.
export const revalidate = 3600;

export default async function MyWork() {
  const posts = await fetchRecentPosts(4);

  return (
    <Site>
      <section className="ihero">
        <div className="bg">
          <Image
            src="/images/Blue Sky Clouds.jpeg"
            alt="Clouds over a wide blue sky"
            width={3024}
            height={1271}
            sizes="100vw"
            priority
          />
        </div>
        <div className="scrim"></div>
        <div className="wrap">
          <div className="copy">
            <div className="lbl">My work</div>
            <h1>No Silver Bullets</h1>
            <p className="deck">
              The issues beneath your biggest challenges are never going away.
              So learn to manage them.
            </p>
          </div>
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
              priority
            />
          </div>
          <div>
            <div className="lbl">The book</div>
            <p>
              Everyone thinks we should solve problems all the time, and I get
              it. Successful people make a lot of money running into problems,
              solve them, then simplify them for the masses. But in my
              experience, and according to my research, I&rsquo;ve found the
              real problems in our lives will never go away. And, in fact, we
              will end up with better results when we realize nurturing those
              issues instead of playing problem whack-a-mole with our lives.
            </p>
            <p>
              I saw this with some pretty extreme examples of issues I will deal
              with the rest of my life, namely cancer, addiction, raising a son
              on the spectrum, and burnout at work. But everyone else can see
              this as well. Everyone gets hungry, feels emotions, interacts with
              other people, and manages their energy on a daily basis.
            </p>
            <p>
              This book outlines the science, stories, and systems I use to
              nurture these aspects of my life to bring calm in a chaotic world.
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
                Listen on Audible
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="lbl">Reception</div>
          <h2>What readers have said</h2>
          <ReviewsTrack reviews={reviews} />
        </div>
      </section>

      <Strip
        src="/images/Dark Mountain Sillouette.jpeg"
        alt="A dark ridge silhouetted against the last of the light"
        width={2817}
        height={1960}
        position="center 35%"
      />

      <section className="sec">
        <div className="wrap">
          <div className="lbl">From the newsletter</div>
          <h2>HALT Blog</h2>
          <p className="intro">
            Honest (and sometimes embarrassing) stories and insights about how
            to manage challenges we all face.
          </p>
          {posts.length > 0 ? (
            posts.map((post, i) => (
              <a
                className="post"
                key={i}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="date">{post.date}</div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </a>
            ))
          ) : (
            <p className="intro">
              Recent posts couldn&rsquo;t load. Head to the full archive below.
            </p>
          )}
          <a
            href="https://haltblog.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="after"
          >
            See the full archive &rarr;
          </a>
        </div>
      </section>

      <section className="news">
        <div className="wrap">
          <div>
            <div className="lbl">Stay in touch</div>
            <h2>Subscribe to HALT Blog</h2>
            <p>One email when there&rsquo;s something worth saying. Free.</p>
          </div>
          <SubstackSubscribe variant="d3" />
        </div>
      </section>
    </Site>
  );
}
