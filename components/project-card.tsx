import { ArrowIcon } from "@/components/arrow-icon";
import { SkillIcon } from "@/components/skill-icon";
import type { Project } from "@/data/projects";

function ProjectArtwork({
  project,
}: {
  project: Pick<Project, "number" | "category" | "visual">;
}) {
  const glyphs: Record<Project["visual"], string> = {
    serviceflow: "S/F",
    sacrament: "S/M",
    wdd130: "W/R",
    "movies-api": "</>",
    sleepoutside: "S/O",
    feast: "L/F",
    cse212: "C#",
  };

  return (
    <div
      className={`project-artwork project-artwork--${project.visual}`}
      aria-hidden="true"
    >
      <div className="project-artwork-orbit artwork-orbit-one" />
      <div className="project-artwork-orbit artwork-orbit-two" />
      <div className="project-artwork-core" />
      <span className="project-artwork-glyph">{glyphs[project.visual]}</span>
      <span className="project-artwork-index">{project.number}</span>
      <span className="project-artwork-caption">CSS illustration · not a screenshot</span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`project-card${project.featured ? " project-card-featured" : ""}`}
    >
      <ProjectArtwork project={project} />
      <div className="project-card-body">
        <p className="eyebrow project-card-category">
          {project.number} / {project.category}
        </p>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-description">{project.description}</p>

        {project.technologies.length > 0 && (
          <ul className="project-technologies" aria-label="Technologies used">
            {project.technologies.map((technology) => (
              <li className="project-technology" key={technology}>
                <SkillIcon name={technology} />
                <span>{technology}</span>
              </li>
            ))}
          </ul>
        )}

        {project.highlights && (
          <div className="project-highlights">
            <h4>Highlights</h4>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-links">
          {project.links.map((link) => (
            <a
              className={`project-link project-link--${link.type}`}
              href={link.href}
              key={link.label}
              aria-label={`${link.label} for ${project.title}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              {link.type === "github" ? (
                <SkillIcon name="GitHub" />
              ) : (
                <ArrowIcon diagonal />
              )}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
