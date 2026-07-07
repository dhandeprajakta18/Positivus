import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero container-custom" id="about">
      <div className="hero-copy">
        <h1>Navigating the digital landscape for success</h1>
        <p>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
        <a className="dark-button" href="#contact">Book a consultation</a>
      </div>
      <div className="hero-art">
        <Image src="/images/hero.png" alt="A megaphone surrounded by digital marketing symbols" width={681} height={597} priority sizes="(max-width: 760px) 90vw, 48vw" />
      </div>
    </section>
  );
}
