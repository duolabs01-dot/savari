import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquareText, Sparkles } from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";
import { HeroReveal, Reveal } from "@/components/reveal";
import { industries, painPoints, serviceLadder, siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <main>
      <section className="hero-section">
        <AnimatedBackground />
        <div className="hero-overlay" />
        <div className="hero-content page-shell">
          <HeroReveal className="eyebrow">
            <Sparkles size={16} /> AI automation for South African SMEs
          </HeroReveal>
          <HeroReveal delay={0.08}>
            <h1>Turn missed leads and manual admin into a calmer growth system.</h1>
          </HeroReveal>
          <HeroReveal delay={0.16}>
            <p className="hero-copy">
              Savari helps owner-led businesses respond faster, recover lost revenue, and remove
              repetitive work using practical AI and automation systems.
            </p>
          </HeroReveal>
          <HeroReveal className="hero-actions" delay={0.24}>
            <Link className="button button--primary" href="/book">
              Book the free 20-minute audit <ArrowRight size={18} />
            </Link>
            <Link className="button button--ghost" href="/services">
              See the service ladder
            </Link>
          </HeroReveal>
          <HeroReveal className="hero-proof" delay={0.32}>
            <span>R0 audit</span>
            <span>R2,000 roadmap</span>
            <span>R3,000/month concierge</span>
          </HeroReveal>
        </div>
      </section>

      <section className="section page-shell section--tight">
        <Reveal className="section-heading">
          <span className="section-kicker">The first wins</span>
          <h2>Fix the leaks owners feel every week.</h2>
          <p>
            The offer is built from the Savari audit script: listen first, find one painful
            bottleneck, then show a concrete fix that can pay for itself quickly.
          </p>
        </Reveal>
        <div className="feature-grid">
          {painPoints.map((point) => {
            const Icon = point.icon;
            return (
              <Reveal className="feature-card" key={point.title}>
                <Icon size={24} />
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="band">
        <div className="page-shell split-section">
          <Reveal>
            <span className="section-kicker">Premium, practical, local</span>
            <h2>Not another hype agency. A trusted operator for busy SMEs.</h2>
          </Reveal>
          <Reveal className="insight-panel">
            <div className="insight-row">
              <MessageSquareText size={20} />
              <p>
                WhatsApp-first delivery meets plain-language implementation. Savari uses the tools
                your team can actually adopt.
              </p>
            </div>
            <div className="insight-row">
              <CheckCircle2 size={20} />
              <p>
                Every recommendation is ranked by setup time, monthly cost, and the outcome it
                creates in the business.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section page-shell">
        <Reveal className="section-heading">
          <span className="section-kicker">Service ladder</span>
          <h2>Start free. Build trust. Grow into implementation.</h2>
          <p>
            The path is designed to convert without pressure: useful audit, paid assessment,
            recurring concierge, then high-value automation builds.
          </p>
        </Reveal>
        <div className="ladder">
          {serviceLadder.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal className="ladder-step" delay={index * 0.05} key={service.title}>
                <span className="step-number">0{index + 1}</span>
                <Icon size={22} />
                <h3>{service.title}</h3>
                <strong>{service.price}</strong>
                <p>{service.description}</p>
                <small>{service.duration}</small>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section page-shell">
        <Reveal className="section-heading">
          <span className="section-kicker">Where Savari wins first</span>
          <h2>Industries with urgent pain and fast decisions.</h2>
        </Reveal>
        <div className="industry-grid">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <Reveal className="industry-card" key={industry.title}>
                <Icon size={24} />
                <div>
                  <h3>{industry.title}</h3>
                  <p>{industry.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="cta-band">
        <div className="page-shell cta-content">
          <Reveal>
            <span className="section-kicker">Free first step</span>
            <h2>Bring one messy workflow. Leave with one clear fix.</h2>
            <p>
              In 20 minutes, Savari will identify one practical automation that could save time,
              recover leads, or remove a weekly admin loop.
            </p>
          </Reveal>
          <Reveal>
            <Link className="button button--primary" href="/book">
              Book the free session <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: siteConfig.name,
            url: siteConfig.url,
            email: siteConfig.email,
            slogan: siteConfig.tagline,
            areaServed: "South Africa",
            description: siteConfig.description,
          }),
        }}
      />
    </main>
  );
}
