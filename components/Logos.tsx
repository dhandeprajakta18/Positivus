import Image from "next/image";

const brands = [
  { src: "/images/amazon.png", alt: "Amazon", width: 181, height: 102 },
  { src: "/images/dribble.png", alt: "Dribbble", width: 160, height: 90 },
  { src: "/images/hubspot.png", alt: "HubSpot", width: 200, height: 79 },
  { src: "/images/notion.png", alt: "Notion", width: 208, height: 99 },
  { src: "/images/netflix.png", alt: "Netflix", width: 178, height: 97 },
  { src: "/images/zoom.png", alt: "Zoom", width: 168, height: 81 },
];

function BrandGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="brand-group" aria-hidden={hidden || undefined}>
      {brands.map((brand) => (
        <div className="brand-logo" key={brand.alt}>
          <Image
            src={brand.src}
            alt={hidden ? "" : brand.alt}
            width={brand.width}
            height={brand.height}
            sizes="(max-width: 760px) 130px, 180px"
          />
        </div>
      ))}
    </div>
  );
}

export default function Logos() {
  return (
    <section className="brand-marquee" aria-label="Companies we work with">
      <div className="brand-track">
        <BrandGroup />
        <BrandGroup hidden />
      </div>
    </section>
  );
}
