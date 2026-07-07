import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header container-custom">
      <Link href="/" className="site-logo" aria-label="Positivus home">
        <Image src="/images/logo.png" alt="Positivus" width={178} height={63} priority />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="#about">About us</Link><Link href="#services">Services</Link>
        <Link href="#process">Use Cases</Link><Link href="#pricing">Pricing</Link><Link href="#blog">Blog</Link>
        <Link className="outline-button" href="#contact">Request a quote</Link>
      </nav>
      <button className="menu-button" aria-label="Open navigation menu"><span /><span /><span /></button>
    </header>
  );
}
