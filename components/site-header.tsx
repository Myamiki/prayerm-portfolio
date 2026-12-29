import { ArrowIcon } from "@/components/arrow-icon";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Prayer Marangwanda, home">
        <span className="wordmark-mark" aria-hidden="true">
          P
        </span>
        <span>Prayer Marangwanda</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a className="nav-section-link" href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
        <a className="nav-contact" href="#contact">
          Let&apos;s talk <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  );
}
