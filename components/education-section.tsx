const qualifications = [
  {
    number: "01",
    institution: "BYU-Idaho",
    qualification: "Associate of Applied Science in Software Development.",
  },
  {
    number: "02",
    institution: "BYU-Pathway Worldwide",
    qualification: "Certificate in Web and Computer Programming.",
  },
];

export function EducationSection() {
  return (
    <section
      className="education-section page-wrap"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="education-heading">
        <p className="eyebrow education-eyebrow">Education</p>
        <h2 className="education-title" id="education-title">
          Education &amp; <span>learning.</span>
        </h2>
      </div>

      <div className="education-grid">
        {qualifications.map((item, index) => (
          <article
            className="education-card"
            key={item.number}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <span className="education-card-number">{item.number}</span>
            <div className="education-card-copy">
              <p className="eyebrow">Qualification</p>
              <h3>{item.institution}</h3>
              <p className="education-qualification">{item.qualification}</p>
            </div>
            <span className="education-card-spark" aria-hidden="true">
              ✳
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
