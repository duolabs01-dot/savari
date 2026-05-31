import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { serviceLadder } from "@/lib/site";

const deliverables = [
  "One-page free audit summary after the first call",
  "Written AI and automation roadmap for paid assessments",
  "Priority order based on speed, impact, cost, and owner relief",
  "Implementation support through WhatsApp and two monthly strategy calls",
  "Done-for-you automation builds when a workflow is ready to scale",
];

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero page-shell">
        <Reveal className="eyebrow">Services</Reveal>
        <Reveal>
          <h1>A conversion ladder that gives value before it asks for commitment.</h1>
        </Reveal>
        <Reveal>
          <p>
            Savari sells outcomes, not software: fewer wasted hours, faster lead follow-up,
            calmer operations, and practical AI systems your team can understand.
          </p>
        </Reveal>
      </section>

      <section className="section page-shell">
        <div className="pricing-grid">
          {serviceLadder.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal className="pricing-card" delay={index * 0.05} key={service.title}>
                <div className="pricing-card__top">
                  <Icon size={24} />
                  <span>{service.duration}</span>
                </div>
                <h2>{service.title}</h2>
                <strong>{service.price}</strong>
                <p>{service.description}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="band">
        <div className="page-shell two-column">
          <Reveal>
            <span className="section-kicker">What prospects get</span>
            <h2>A plan they can use, even before they buy implementation.</h2>
            <p>
              This is the trust engine. The paid assessment must feel worth far more than
              R2,000, so it leaves every owner with a concrete written path forward.
            </p>
          </Reveal>
          <Reveal className="check-list">
            {deliverables.map((item) => (
              <div className="check-item" key={item}>
                <CheckCircle2 size={20} />
                <span>{item}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section page-shell service-detail-grid">
        <Reveal className="detail-panel">
          <span className="section-kicker">Signature build</span>
          <h2>Speed-to-lead agent</h2>
          <p>
            For estate agencies, car dealers, and other lead-heavy businesses, Savari can build an
            AI responder that replies in under 60 seconds, qualifies the prospect, and books the
            next step while the team is busy.
          </p>
        </Reveal>
        <Reveal className="detail-panel detail-panel--dark">
          <span className="section-kicker">Recurring engine</span>
          <h2>Concierge implementation</h2>
          <p>
            One priority per month, implemented calmly. This keeps momentum high without forcing
            the owner to become a technical project manager.
          </p>
        </Reveal>
      </section>

      <section className="cta-band">
        <div className="page-shell cta-content">
          <Reveal>
            <h2>Start with the free audit.</h2>
            <p>One conversation, one clear pain point, one practical next step.</p>
          </Reveal>
          <Reveal>
            <Link className="button button--primary" href="/book">
              Book free session <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
