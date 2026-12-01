import React from 'react'
import { useTranslation } from "react-i18next";
import './Hero.css'
import profileImg from "../../assets/profile.jpg";
import resumePdf from "../../assets/resume.pdf";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="hero" className="hero" tabIndex={-1}>
      <div className="hero-grid page-shell" data-section-intro>
        <div className="hero-copy">
          <p className="hero-eyebrow">{t("hero.location")}</p>
          <h1>
            Williams Infanzón Fernández
            <span>{t("hero.role")}</span>
          </h1>
          <p className="hero-summary">
            {t("hero.summary")}
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              {t("hero.projects")} <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-secondary" href={resumePdf} download>
              {t("hero.resume")} <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <img className="hero-portrait" src={profileImg} alt={t("hero.portrait")} />
      </div>
    </section>
  )
}
