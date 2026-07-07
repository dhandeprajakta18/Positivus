import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`socials ${className}`}>
      <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
      <a href="#" aria-label="Facebook"><FaFacebookF /></a>
      <a href="#" aria-label="Twitter"><FaTwitter /></a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer container-custom">
      <div className="footer-inner">
        <div className="footer-top">
          <Image src="/images/logofooter.png" alt="Positivus" width={190} height={67} />
          <nav><Link href="#about">About us</Link><Link href="#services">Services</Link><Link href="#process">Use Cases</Link><Link href="#pricing">Pricing</Link><Link href="#blog">Blog</Link></nav>
          <SocialLinks className="desktop-socials" />
        </div>
        <div className="footer-middle">
          <address><strong>Contact us:</strong><span>Email: info@positivus.com</span><span>Phone: 555-567-8901</span><span>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</span></address>
          <form className="subscribe"><input type="email" placeholder="Email" aria-label="Email" /><button type="button">Subscribe to news</button></form>
        </div>
        <SocialLinks className="mobile-socials" />
        <div className="footer-bottom"><span>© 2023 Positivus. All Rights Reserved.</span><a href="#">Privacy Policy</a></div>
      </div>
    </footer>
  );
}
