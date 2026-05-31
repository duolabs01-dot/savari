import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { auditQuestions, processSteps } from "@/lib/site";

export default function ProcessPage() {
  return (
    <main>
      <section className="page-hero page-shell">
        <Reveal className="eyebrow">Process</Reveal>
        <Reveal>
          <h1>Listen deeply, diagnose the leak, then build the fastest useful fix.</h1>
        </Reveal>
        <Reveal>
          <p>
            The process is intentionally calm. Prospects get clarity before they spend money, and
            paying clients get a written roadmap before anything is built.
          </p>
        </Reveal>
      </section>

      <section className="section page-shell">
        <div className="timeline">
          {processSteps.map((step) => (
            <Reveal className="timeline-step" key={step.label}>
              <span>{step.label}</span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="page-shell two-column">
          <Reveal>
            <span className="section-kicker">The audit script</span>
            <h2>The five questions that open the conversation.</h2>
            <p>
              These questions come directly from the source audit document. They remove pressure,
              surface pain, and create the opening for a specific solution.
            </p>
          </Reveal>
          <Reveal className="question-list">
            {auditQuestions.map((question, index) => (
              <div className="question-item" key={question}>
                <span>{index + 1}</span>
                <p>{question}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section page-shell">
        <Reveal className="quote-panel">
          <Quote size={30} />
          <p>
            Specificity beats enthusiasm. Saves 40 hours a month beats AI is amazing.
          </p>
          <span>Operating principle from the Savari audit playbook</span>
        </Reveal>
      </section>

      <section className="cta-band">
        <div className="page-shell cta-content">
          <Reveal>
            <h2>Ready to find the first leak?</h2>
            <p>The free audit is a conversation, not a sales pitch.</p>
          </Reveal>
          <Reveal>
            <Link className="button button--primary" href="/book">
              Book my audit <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
