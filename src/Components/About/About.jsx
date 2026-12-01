import React from "react";
import { useTranslation } from "react-i18next";
import "./About.css";
import profileImg from "../../assets/photo_cv.jpg";

export const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="about section" tabIndex={-1}>
      <div className="about-image" data-section-intro>
        <img src={profileImg} alt="Williams Infanzón" />
        <span>{t("about.location")}</span>
      </div>
      <div className="about-copy" data-section-intro>
        <p className="section-kicker">{t("about.kicker")}</p>
        <h2>{t("about.title")}</h2>
        <p>
          {t("about.approach")}
        </p>
        <p>
          {t("about.goals")}
        </p>
        <div className="about-links">
          <a href="https://es.linkedin.com/in/williams-infanzón" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/thepowerty" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
};
