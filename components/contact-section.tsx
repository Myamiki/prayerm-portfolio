import { SkillIcon } from "@/components/skill-icon";

type ContactMethodProps = {
  href: string;
  icon: "email" | "phone" | "github";
  label: string;
  value: string;
  external?: boolean;
};

function ContactMethod({
  href,
  icon,
  label,
  value,
  external = false,
}: ContactMethodProps) {
  return (
    <a
      className="contact-method"
      href={href}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      <span className="contact-method-icon" aria-hidden="true">
        {icon === "github" ? (
          <SkillIcon name="GitHub" />
        ) : icon === "email" ? (
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M7.2 3.8 4.7 5c-.9.4-1.4 1.4-1.2 2.4 1.3 6.3 6.2 11.2 12.5 12.5 1 .2 2-.3 2.4-1.2l1.2-2.5-4.2-2-1.6 2c-2.5-1.1-4.5-3.1-5.6-5.6l2-1.6-2-4.2Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        )}
      </span>
      <span className="contact-method-copy">
        <span className="contact-method-label">{label}</span>
        <span className="contact-method-value">{value}</span>
      </span>
      <span className="contact-method-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export function ContactSection() {
  return (
    <section
      className="contact-section page-wrap"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-intro">
        <p className="eyebrow contact-eyebrow">Get in touch</p>
        <h2 className="contact-title" id="contact-title">
          Let&apos;s talk about <span>what&apos;s next.</span>
        </h2>
        <p className="contact-description">
          Recruiters and employers are welcome to get in touch about junior
          software developer opportunities.
        </p>
      </div>

      <div className="contact-methods" aria-label="Contact options">
        <ContactMethod
          href="mailto:nickysithole94@gmail.com"
          icon="email"
          label="Email Me"
          value="nickysithole94@gmail.com"
        />
        <ContactMethod
          href="tel:+27692128924"
          icon="phone"
          label="Call Me"
          value="+27 69 212 8924"
        />
        <ContactMethod
          external
          href="https://github.com/Myamiki"
          icon="github"
          label="GitHub"
          value="github.com/Myamiki"
        />
      </div>
    </section>
  );
}
