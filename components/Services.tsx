const services = [
  { title: ["Search engine", "optimization"], theme: "light", art: "search" },
  { title: ["Pay-per-click", "advertising"], theme: "green", art: "click" },
];

function ServiceArt({ type }: { type: string }) {
  return <div className={`service-art art-${type}`} aria-hidden="true"><span className="art-window" /><span className="art-circle" /><span className="art-line one" /><span className="art-line two" /><span className="art-spark">✦</span></div>;
}

export default function Services() {
  return (
    <section className="section container-custom" id="services">
      <div className="section-heading"><h2>Services</h2><p>At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p></div>
      <div className="service-grid">
        {services.map((service) => (
          <article className={`service-card ${service.theme}`} key={service.title.join(" ")}>
            <div className="service-content">
              <h3>{service.title.map((line) => <span key={line}>{line}</span>)}</h3>
              <a href="#contact" className="learn-more" aria-label={`Learn more about ${service.title.join(" ")}`}><span className="arrow">↗</span><span>Learn more</span></a>
            </div>
            <ServiceArt type={service.art} />
          </article>
        ))}
      </div>
    </section>
  );
}
