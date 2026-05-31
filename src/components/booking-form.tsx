"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site";

const sessionOptions = [
  "Phone call",
  "Zoom",
  "WhatsApp video",
  "In person if nearby",
];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = `Free Savari audit request: ${String(data.get("business") ?? "New prospect")}`;
    const body = [
      "Hi Savari,",
      "",
      "I would like to book a free 20-minute audit.",
      "",
      `Name: ${String(data.get("name") ?? "")}`,
      `Business: ${String(data.get("business") ?? "")}`,
      `Email: ${String(data.get("email") ?? "")}`,
      `Phone / WhatsApp: ${String(data.get("phone") ?? "")}`,
      `Industry: ${String(data.get("industry") ?? "")}`,
      `Preferred format: ${String(data.get("format") ?? "")}`,
      `Best time: ${String(data.get("time") ?? "")}`,
      "",
      "What I want to fix:",
      String(data.get("pain") ?? ""),
      "",
      "Thanks.",
    ].join("\n");

    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    window.location.href = href;
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" required type="text" placeholder="Your name" />
        </label>
        <label>
          <span>Business</span>
          <input name="business" required type="text" placeholder="Business name" />
        </label>
      </div>
      <div className="form-grid">
        <label>
          <span>Email</span>
          <input name="email" required type="email" placeholder="you@business.co.za" />
        </label>
        <label>
          <span>Phone / WhatsApp</span>
          <input name="phone" required type="tel" placeholder="+27 ..." />
        </label>
      </div>
      <div className="form-grid">
        <label>
          <span>Industry</span>
          <input name="industry" type="text" placeholder="Estate agency, practice, dealer..." />
        </label>
        <label>
          <span>Preferred format</span>
          <select name="format" defaultValue={sessionOptions[0]}>
            {sessionOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>Best time</span>
        <input name="time" type="text" placeholder="Example: Tue morning, after 15:00, Friday lunch" />
      </label>
      <label>
        <span>The one thing you want to fix</span>
        <textarea
          name="pain"
          required
          placeholder="Tell me where leads, admin, follow-up, or customer communication currently feels messy."
        />
      </label>
      <button className="button button--primary" type="submit">
        Request my free audit <ArrowRight size={18} />
      </button>
      {submitted ? (
        <p className="form-success">
          <CheckCircle2 size={18} /> Your email app is opening with the request ready to send.
        </p>
      ) : null}
    </form>
  );
}
