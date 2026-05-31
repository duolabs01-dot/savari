import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { principles } from "@/lib/site";

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero page-shell">
        <Reveal className="eyebrow">About Savari</Reveal>
        <Reveal>
          <h1>A calm AI partner for South African businesses that are ready to move faster.</h1>
        </Reveal>
        <Reveal>
          <p>
            Savari exists to help SMEs discover their true potential by removing the repetitive
            manual work that holds owners back.
          </p>
        </Reveal>
      </section>

      <section className="section page-shell about-grid">
        <Reveal className="about-statement">
          <span className="section-kicker">Mission</span>
          <h2>Less admin. Faster follow-up. More room to grow.</h2>
          <p>
            Most owners know AI can help, but they do not know where to start. Savari makes the
            first step small, useful, and grounded in the realities of South African business.
          </p>
        </Reveal>
        <Reveal className="about-metric">
          <strong>60 sec</strong>
          <span>Target response time for high-intent inbound leads.</span>
        </Reveal>
      </section>

      <section className="band">
        <div className="page-shell">
          <Reveal className="section-heading">
            <span className="section-kicker">Brand principles</span>
            <h2>Premium without the theatre.</h2>
          </Reveal>
          <div className="principle-grid">
            {principles.map((principle) => (
              <Reveal className="principle-card" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="page-shell cta-content">
          <Reveal>
            <h2>Give one workflow twenty minutes.</h2>
            <p>That is enough time to find the first obvious improvement.</p>
          </Reveal>
          <Reveal>
            <Link className="button button--primary" href="/book">
              Book the free session <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
