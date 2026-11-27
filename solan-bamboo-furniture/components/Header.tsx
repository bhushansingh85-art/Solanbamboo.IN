import Link from 'next/link';
import { Menu } from 'lucide-react';

function BambooLogoMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* बांस का मुख्य तना (Segmented Bamboo Culm) */}
      <path
        d="M11 3V9M11 9.5V15.5M11 16V21"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* बांस की गाँठें (Nodes) */}
      <path
        d="M8.5 9.25H13.5M8.5 15.75H13.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* दाईं ओर निकलती पत्तियाँ / कोंपल */}
      <path
        d="M11.5 7.5C14.5 5.2 18.2 5.4 20 7.2C17.8 9.2 14.5 9.2 11.5 7.5Z"
        fill="currentColor"
      />
      <path
        d="M11.5 13.5C14.2 11.6 17.4 11.8 19 13.4C17 15.1 14.2 15.1 11.5 13.5Z"
        fill="currentColor"
        fillOpacity="0.75"
      />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <BambooLogoMark />
          </span>
          <span>
            Solan <b>Bamboo</b>
            <small>FURNITURE · CRAFTED NATURALLY</small>
          </span>
        </Link>
        <nav>
          <Link href="/#collection">Collection</Link>
          <Link href="/#story">Our story</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="nav-cta" href="/contact">
          Enquire now <span>↗</span>
        </Link>
        <button className="mobile-menu" aria-label="Menu">
          <Menu />
        </button>
      </div>
    </header>
  );
}
