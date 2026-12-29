import { ArrowRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from './HeroSection';
import { FeaturesSection } from './FeaturesSection';
import { FooterSection } from './FooterSection';
import ComponentCategoriesSection from './ComponentCategoriesSection';
import { BlocksSpotlightSection } from './BlocksSpotlightSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ComponentCategoriesSection />
      <BlocksSpotlightSection />
      <FeaturesSection />

      {/* Bottom CTA band */}
      <section className="docs-width pb-16 pt-2 sm:pb-20" aria-labelledby="home-cta-heading">
        <div className="docs-cta-band px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="docs-dot-grid-fade pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative mx-auto max-w-xl">
            <p className="docs-eyebrow justify-center">Get shipping</p>
            <h2
              id="home-cta-heading"
              className="mt-3 text-2xl font-bold tracking-[-0.03em] text-foreground [text-wrap:balance] sm:text-4xl"
            >
              Build cleaner interfaces faster
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
              Install Kalki UI in one command, drop in scoped styles, and ship cohesive React screens in minutes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link to="/get-started" className="docs-action docs-action-primary group">
                Start building
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link to="/components-showcase" className="docs-action docs-action-secondary">
                Open live showcase
              </Link>
              <a
                href="https://github.com/RaviTejaLadi/kalki-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="docs-action docs-action-secondary"
              >
                <Github size={15} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
