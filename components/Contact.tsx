"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section container-custom" id="contact">
      <div className="section-heading"><h2>Contact Us</h2><p>Connect with Us: Let&apos;s Discuss Your Digital Marketing Needs</p></div>
      <div className="contact-card">
        <form onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <fieldset><label><input type="radio" name="contact-type" defaultChecked /> Say Hi</label><label><input type="radio" name="contact-type" /> Get a Quote</label></fieldset>
          <label>Name<input name="name" placeholder="Name" required /></label>
          <label>Email*<input type="email" name="email" placeholder="Email" required /></label>
          <label>Message*<textarea name="message" placeholder="Message" required /></label>
          <button className="dark-button" type="submit">{sent ? "Message received!" : "Send Message"}</button>
        </form>
        <div className="contact-art" aria-hidden="true"><span className="contact-star">✦</span><span className="contact-star small">✦</span><span className="contact-orbit one" /><span className="contact-orbit two" /><span className="contact-dot" /></div>
      </div>
    </section>
  );
}
