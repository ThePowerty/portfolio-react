import React from "react";
import { useTranslation } from "react-i18next";
import "./Skills.css";

const capabilityGroups = [
  {
    id: "apis",
    items: ["Java", "Spring Boot", "Spring Security", "REST", "JWT"],
  },
  {
    id: "data",
    items: ["PostgreSQL", "Spring Data JPA", "Flyway", "Docker Compose"],
  },
  {
    id: "frontend",
    items: ["React", "React Router", "Vite", "CSS"],
  },
];

export const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="skills section" tabIndex={-1}>
      <div className="section-heading" data-section-intro>
        <div>
          <h2 className="section-title">{t("skills.title")}</h2>
        </div>
      </div>
      <div className="capability-list">
        {capabilityGroups.map((group) => (
          <article className="capability" key={group.id}>
            <h3>{t(`skills.${group.id}.title`)}</h3>
            <p>{t(`skills.${group.id}.description`)}</p>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};
