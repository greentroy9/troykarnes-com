import Image from "next/image";
import Site from "@/components/site/Site";
import Strip from "@/components/site/Strip";
import SubstackSubscribe from "@/components/SubstackSubscribe";

export const metadata = {
  title: "About",
  description:
    "Father, husband, cancer survivor, recovering alcoholic, author, speaker, authorship guide, and professional ghostwriter serving executives in tech, finance, human capital, and healthcare.",
};

export default function About() {
  return (
    <Site>
      <section className="ihero deep">
        <div className="bg">
          <Image
            src="/images/troy-above-foothills.jpg"
            alt="Troy Karnes above the Colorado foothills"
            width={2400}
            height={1600}
            sizes="100vw"
            priority
            style={{ objectPosition: "center 27%" }}
          />
        </div>
        <div className="scrim"></div>
        <div className="wrap">
          <div className="copy">
            <div className="lbl">About</div>
            <h1>Troy Karnes</h1>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap prose">
          <p className="lead">
            In short, I&rsquo;m a father, husband, cancer survivor, recovering
            alcoholic, author, speaker, authorship guide, and professional
            ghostwriter serving executives in tech, finance, human capital, and
            healthcare.
          </p>
          <p>
            In the throes of simultaneously battling addiction and big, scary,
            dangerous, rare cancer, I found a form of personal development I
            have yet to match: authorship. We create the book, and in the
            process, it creates a better version of ourselves.
          </p>
          <p>
            Away from the page, I spend time with my amazing, smart, and
            beautiful wife and our two rambunctious boys. Luckily, our house is
            still intact.
          </p>
          <p>
            I also co-founded a nonprofit organization dedicated to raising
            money for cancer research that will surpass $1M in donations this
            year. Fuck Cancer, Stay Positive.
          </p>
        </div>
      </section>

      <Strip
        src="/images/Orange and Green Sevilla Sunset.jpeg"
        alt="Rooftop antennas silhouetted against a pink and orange sunset in Sevilla"
        width={1600}
        height={1058}
        position="center 62%"
      />

      <section className="news">
        <div className="wrap">
          <div>
            <div className="lbl">Stay in touch</div>
            <h2>Subscribe to HALT Blog</h2>
            <p>
              Honest (and sometimes embarrassing) stories and insights about how
              to manage challenges we all face.
            </p>
          </div>
          <SubstackSubscribe variant="d3" />
        </div>
      </section>
    </Site>
  );
}
