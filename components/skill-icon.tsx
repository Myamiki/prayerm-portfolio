import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJest,
  siJavascript,
  siMongodb,
  siMysql,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siSwagger,
  siTypescript,
  siVercel,
  siVite,
} from "simple-icons";

const brandIcons = {
  HTML: siHtml5,
  CSS: siCss,
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  Python: siPython,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Git: siGit,
  GitHub: siGithub,
  Swagger: siSwagger,
  Jest: siJest,
  Vercel: siVercel,
  Netlify: siNetlify,
  Vite: siVite,
};

type BrandName = keyof typeof brandIcons;
type CustomName = "C#" | "REST APIs" | "Visual Studio Code";
export type SkillName = BrandName | CustomName;

type SkillIconProps = {
  name: SkillName;
};

export function SkillIcon({ name }: SkillIconProps) {
  if (name === "REST APIs") {
    return (
      <svg className="skill-icon skill-icon-api" aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path
          d="M8 7 3.5 12 8 17m8-10 4.5 5-4.5 5M14 5l-4 14"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  if (name === "C#" || name === "Visual Studio Code") {
    return (
      <span className="skill-icon skill-icon-wordmark" aria-hidden="true">
        {name === "C#" ? "C#" : "VS"}
      </span>
    );
  }

  const icon = brandIcons[name];
  const color = icon.hex === "000000" ? "#eeeaf4" : `#${icon.hex}`;

  return (
    <svg className="skill-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d={icon.path} fill={color} />
    </svg>
  );
}
