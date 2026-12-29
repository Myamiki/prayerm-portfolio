import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export function FeaturedProjectsSection() {
  return (
    <section
      className="projects-section page-wrap"
      id="work"
      aria-labelledby="projects-title"
    >
      <div className="projects-heading">
        <p className="eyebrow projects-eyebrow">My work</p>
        <h2 className="projects-title" id="projects-title">
          Things <span>I&apos;ve built.</span>
        </h2>
        <p className="projects-description">
          Every project is an opportunity to learn, solve problems and turn
          ideas into functional software. Here are some projects I&apos;ve
          worked on during my software development journey.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}
