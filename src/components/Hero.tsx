import Image from "next/image";
import Button from "./Button";
export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="/ridge.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="wrap">
        <div className="eyebrow">Independent climate technology</div>
        <h1>
          Building Technology for a <em>Changing Planet.</em>
        </h1>
        <p>
          TriangeIce Tech explores Earth observation, geospatial intelligence,
          environmental data and artificial intelligence to develop practical
          solutions for environmental challenges.
        </p>
        <div className="actions">
          <Button href="/projects">
            Explore Our Projects <span aria-hidden>→</span>
          </Button>
          <Button href="/collaborate" variant="secondary">
            Collaborate With Us
          </Button>
        </div>
      </div>
    </section>
  );
}
