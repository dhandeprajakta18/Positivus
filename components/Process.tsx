"use client";
import { useState } from "react";

const steps = [
  ["Consultation", "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."],
  ["Research and Strategy Development", "We research your market, audience, and competitors before creating a focused strategy with measurable goals."],
];

export default function Process() {
  const [active, setActive] = useState(0);
  return (
    <section className="section container-custom" id="process">
      <div className="section-heading"><h2>Our Working Process</h2><p>Step-by-Step Guide to Achieving Your Business Goals</p></div>
      <div className="process-list">
        {steps.map(([title, body], index) => {
          const open = active === index;
          return <article className={`process-item ${open ? "open" : ""}`} key={title}>
            <button onClick={() => setActive(open ? -1 : index)} aria-expanded={open}><span className="process-number">{String(index + 1).padStart(2, "0")}</span><span className="process-title">{title}</span><span className="process-toggle">{open ? "−" : "+"}</span></button>
            {open && <p>{body}</p>}
          </article>;
        })}
      </div>
    </section>
  );
}
