import { CalendarClock, CheckCircle2 } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";

const promise = [
  "No sales pressure in the first session",
  "One practical automation idea before you leave",
  "Clear next step only if the opportunity is worth it",
];

export default function BookPage() {
  return (
    <main>
      <section className="page-hero page-shell book-hero">
        <Reveal className="eyebrow">
          <CalendarClock size={16} /> Free 20-minute audit
        </Reveal>
        <Reveal>
          <h1>Book a free Savari session and find the first automation opportunity.</h1>
        </Reveal>
        <Reveal>
          <p>
            Bring the workflow that feels messy: slow follow-up, repeated admin, missed calls,
            after-hours enquiries, or anything your team keeps doing manually.
          </p>
        </Reveal>
      </section>

      <section className="section page-shell booking-layout">
        <Reveal className="booking-aside">
          <span className="section-kicker">What happens next</span>
          <h2>A useful conversation, not a pitch.</h2>
          <p>
            Savari will ask five questions, identify one obvious leak, and show one practical fix.
            If the deeper assessment makes sense, you will know exactly why.
          </p>
          <div className="check-list">
            {promise.map((item) => (
              <div className="check-item" key={item}>
                <CheckCircle2 size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="booking-panel">
          <BookingForm />
        </Reveal>
      </section>
    </main>
  );
}
