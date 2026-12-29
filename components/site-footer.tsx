import { ArrowIcon } from "@/components/arrow-icon";
import { SkillIcon } from "@/components/skill-icon";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#home">
              <span className="wordmark-mark" aria-hidden="true">
                P
              </span>
              <span>Prayer Marangwanda</span>
            </a>
            <p className="footer-description">
              Junior Software Developer building practical, user-friendly web
              applications.
            </p>
          </div>

          <div className="footer-navigation-wrap">
            <p className="eyebrow footer-eyebrow">Quick links</p>
            <nav className="footer-navigation" aria-label="Footer navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.label}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social">
            <p className="eyebrow footer-eyebrow">Find me on</p>
            <a
              className="footer-github"
              href="https://github.com/Myamiki"
              rel="noopener noreferrer"
              target="_blank"
            >
              <SkillIcon name="GitHub" />
              GitHub
              <ArrowIcon diagonal />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Prayer Marangwanda</p>
        </div>
      </div>
    </footer>
  );
}
