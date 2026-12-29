import { ArrowIcon } from "@/components/arrow-icon";
import { HeroArtwork } from "@/components/hero-artwork";

export function HeroSection() {
  return (
    <section className="hero page-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="status-dot" />
          Junior Software Developer
        </p>
        <h1 id="hero-title">
          Thoughtful code.
          <br />
          <span>Meaningful</span> impact.
        </h1>
        <p className="hero-description">
          Hey, I&apos;m <strong>Prayer Marangwanda</strong> — a junior software
          developer learning, building, and bringing useful ideas to life on the
          web.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowIcon />
          </a>
          <a className="text-link" href="#about">
            Get to know me <ArrowIcon diagonal />
          </a>
        </div>
      </div>
      <HeroArtwork />
      <div className="hero-foot">
        <span>DESIGN-MINDED DEVELOPMENT</span>
        <a href="#about">
          SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
