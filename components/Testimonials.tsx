"use client";
import { useState } from "react";

const testimonials = [
  ["John Smith", "Marketing Director at XYZ Corp", "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."],
  ["Jane Doe", "Operations Director at Green Inc.", "Positivus gave our team a clear digital strategy and executed it beautifully. We finally understand what drives our growth, and the results have exceeded our expectations."],
  ["Michael Brown", "Founder at Northstar", "They combine thoughtful strategy with quick, reliable delivery. The communication is excellent and every campaign feels connected to our wider business goals."],
  ["Emily Davis", "Brand Manager at Pulse", "From the first workshop onward, the Positivus team felt like an extension of ours. Their work is smart, creative, and grounded in real data."],
  ["David Wilson", "CEO at Bright Labs", "Our qualified leads have grown steadily, and we now have a marketing system we can build on. That is exactly what we needed."],
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const move = (direction: number) => setActive((active + direction + testimonials.length) % testimonials.length);
  return (
    <section className="section container-custom testimonials-section">
      <div className="section-heading"><h2>Testimonials</h2><p>Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services</p></div>
      <div className="testimonial-panel">
        <div className="testimonial-track">
          {[-1, 0, 1].map((offset) => {
            const item = testimonials[(active + offset + testimonials.length) % testimonials.length];
            return <article className={`testimonial ${offset === 0 ? "current" : ""}`} key={`${active}-${offset}`}><blockquote>“{item[2]}”</blockquote><div><strong>{item[0]}</strong><span>{item[1]}</span></div></article>;
          })}
        </div>
        <div className="testimonial-controls"><button onClick={() => move(-1)} aria-label="Previous testimonial">←</button><div>{testimonials.map((_, index) => <button key={index} onClick={() => setActive(index)} className={index === active ? "active" : ""} aria-label={`Show testimonial ${index + 1}`}>✦</button>)}</div><button onClick={() => move(1)} aria-label="Next testimonial">→</button></div>
      </div>
    </section>
  );
}
