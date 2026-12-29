import { SkillIcon, type SkillName } from "@/components/skill-icon";

const categories: {
  number: string;
  title: string;
  skills: SkillName[];
}[] = [
  {
    number: "01",
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "TypeScript"],
  },
  {
    number: "02",
    title: "Backend Development",
    skills: ["Python", "C#", "Node.js", "Express.js", "REST APIs"],
  },
  {
    number: "03",
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    number: "04",
    title: "Development Tools",
    skills: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Swagger",
      "Jest",
      "Vercel",
      "Netlify",
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      className="skills-section page-wrap"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="skills-heading">
        <p className="eyebrow skills-eyebrow">My toolkit</p>
        <h2 className="skills-title" id="skills-title">
          Technologies <span>I work with.</span>
        </h2>
        <p className="skills-description">
          Tools and technologies I&apos;ve explored and used while building
          applications, developing projects and strengthening my software
          development skills.
        </p>
      </div>

      <div className="skills-grid">
        {categories.map((category, index) => (
          <article
            className="skill-category"
            key={category.number}
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <div className="skill-category-heading">
              <span className="skill-category-number">{category.number}</span>
              <h3>{category.title}</h3>
            </div>
            <ul className="skill-list">
              {category.skills.map((skill) => (
                <li className="skill-item" key={skill}>
                  <SkillIcon name={skill} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
