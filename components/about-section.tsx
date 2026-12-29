const highlights = [
  {
    number: "01",
    title: "Always Learning",
    description:
      "Continuously developing my programming knowledge and technical skills.",
  },
  {
    number: "02",
    title: "Problem Solver",
    description:
      "Enjoying challenges and finding practical solutions through code.",
  },
  {
    number: "03",
    title: "Building with Purpose",
    description:
      "Creating useful applications with attention to functionality and user experience.",
  },
];

export function AboutSection() {
  return (
    <section className="about-section page-wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="eyebrow about-eyebrow">Get to know me</p>
        <h2 className="about-title" id="about-title">
          More than just <span>writing code.</span>
        </h2>
        <div className="about-body">
          <p>
            I&apos;m Prayer Marangwanda, a junior software developer passionate
            about creating practical digital solutions.
          </p>
          <p>
            My journey in software development has given me experience in
            building web applications, developing APIs, working with databases
            and collaborating on software projects.
          </p>
          <p>
            I enjoy breaking down problems, learning new technologies and
            turning ideas into functional applications. I believe that becoming
            a great developer is a continuous journey of learning, building and
            improving.
          </p>
          <p>
            I&apos;m excited to grow professionally, contribute to meaningful
            projects and make a positive impact through technology.
          </p>
        </div>
      </div>

      <div className="about-highlights" aria-label="What guides my work">
        {highlights.map((highlight, index) => (
          <article
            className="about-highlight"
            key={highlight.number}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <span className="highlight-number">{highlight.number}</span>
            <div className="highlight-content">
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </div>
            <span className="highlight-spark" aria-hidden="true">
              ✳
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
