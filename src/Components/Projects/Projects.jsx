import React from "react";
import { useTranslation } from "react-i18next";
import "./Projects.css";

const featuredProjects = [
  {
    id: "yomio",
    title: "Yomio",
    stack: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker"],
    repo: "https://github.com/ThePowerty/Yomio",
    technical: "https://github.com/ThePowerty/Yomio/blob/master/docs/backend/README.md",
    live: "https://thepowerty.github.io/Yomio/",
  },
  {
    id: "devkit",
    title: "DevKit",
    stack: ["Angular", "TypeScript", "Web Workers", "Web Crypto"],
    repo: "https://github.com/ThePowerty/devkit",
    live: "https://thepowerty.github.io/devkit/",
  },
  {
    id: "schemaflow",
    title: "SchemaFlow",
    stack: ["Angular", "TypeScript", "PostgreSQL", "IndexedDB"],
    repo: "https://github.com/ThePowerty/schemaflow",
    live: "https://thepowerty.github.io/schemaflow/",
  },
];

const otherProjects = [
  {
    id: "springAuth",
    title: "Spring Auth Initializer",
    repo: "https://github.com/ThePowerty/spring-auth-initializer",
  },
  {
    id: "websocketChat",
    repo: "https://github.com/ThePowerty/chat-web-socket",
  },
  {
    id: "pokedex",
    repo: "https://github.com/ThePowerty/pokedex",
    live: "https://thepowerty.github.io/pokedex/",
  },
];

const ProjectLinks = ({ t, project, title, prominent = false }) => (
  <div className="case-actions">
    {project.live && (
      <a className={prominent ? "button button-primary" : undefined} href={project.live} target="_blank" rel="noreferrer" aria-label={t("projects.demoLabel", { title })}>
        {t("projects.demo")} <span aria-hidden="true">↗</span>
      </a>
    )}
    <a href={project.repo} target="_blank" rel="noreferrer" aria-label={t("projects.repoLabel", { title })}>
      {t("projects.repo")} <span aria-hidden="true">↗</span>
    </a>
    {project.technical && (
      <a href={project.technical} target="_blank" rel="noreferrer">
        {t("projects.technical")} <span aria-hidden="true">↗</span>
      </a>
    )}
  </div>
);

const YomioBlueprint = ({ t }) => (
  <div className="project-blueprint" aria-hidden="true">
    <div className="blueprint-topbar">Yomio / {t("projects.yomio.blueprint")}</div>
    <div className="platform-flow">
      <code>React</code>
      <span>→</span>
      <code>Spring Boot</code>
      <span>→</span>
      <code>PostgreSQL</code>
    </div>
    <p>{t("projects.yomio.flow")}</p>
  </div>
);

export const Projects = () => {
  const { t } = useTranslation();

  return (
    <section id="projects" className="projects section" aria-labelledby="projects-title" tabIndex={-1}>
      <h2 id="projects-title" className="section-title" data-section-intro>{t("projects.title")}</h2>

      <div className="featured-projects">
        {featuredProjects.map((project) => (
          <article className={`case-study${project.id === "yomio" ? " case-study-primary" : ""}`} key={project.id}>
            <div className="case-copy">
              <p className="case-meta">{t(`projects.${project.id}.type`)}</p>
              <h3>{project.title}</h3>
              <p className="case-summary">{t(`projects.${project.id}.summary`)}</p>
              {project.id === "yomio" && <p className="case-detail">{t("projects.yomio.detail")}</p>}
              <ul className="case-stack" aria-label={t("projects.stackLabel", { title: project.title })}>
                {project.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ProjectLinks t={t} project={project} title={project.title} prominent />
            </div>
            {project.id === "yomio" && <YomioBlueprint t={t} />}
          </article>
        ))}
      </div>

      <div className="other-projects">
        <h3>{t("projects.other")}</h3>
        <ul className="other-projects-list">
          {otherProjects.map((project) => {
            const title = project.title ?? t(`projects.${project.id}.title`);
            return (
              <li key={project.id}>
                <div>
                  <h4>{title}</h4>
                  <p>{t(`projects.${project.id}.summary`)}</p>
                </div>
                <ProjectLinks t={t} project={project} title={title} />
              </li>
            );
          })}
        </ul>
        <a className="all-projects" href="https://github.com/ThePowerty" target="_blank" rel="noreferrer">
          {t("projects.all")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
};
