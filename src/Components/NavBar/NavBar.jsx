import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./NavBar.css";
import resumePdf from "../../assets/resume.pdf";

export const NavBar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const isEnglish = i18n.resolvedLanguage === "en";
  const nextLanguage = isEnglish ? "es" : "en";

  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const switchLanguage = () => {
    const url = new URL(window.location.href);
    if (nextLanguage === "en") url.searchParams.set("lang", nextLanguage);
    else url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
    void i18n.changeLanguage(nextLanguage);
  };

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label={t("nav.label")}>
        <a className="brand" href="#hero" onClick={closeMenu} aria-label={t("nav.home")}>
          <span className="brand-logo">
            <img
              className={isEnglish ? "brand-logo-localized" : undefined}
              src={`${import.meta.env.BASE_URL}marca/logo-fondo-oscuro.png`}
              alt={t("nav.brandAlt")}
              width="330"
              height="67"
            />
            {isEnglish && <span className="brand-tagline">{t("nav.brandRole")}</span>}
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          aria-label={t(isOpen ? "nav.close" : "nav.open")}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-panel ${isOpen ? "is-open" : ""}`} id="main-navigation">
          <ul className="nav-menu">
            <li><a href="#projects" onClick={closeMenu}>{t("nav.projects")}</a></li>
            <li><a href="#skills" onClick={closeMenu}>{t("nav.skills")}</a></li>
            <li><a href="#about" onClick={closeMenu}>{t("nav.about")}</a></li>
            <li><a href="#contact" onClick={closeMenu}>{t("nav.contact")}</a></li>
          </ul>
          <a className="nav-resume" href={resumePdf} target="_blank" rel="noreferrer">
            {t("nav.resume")} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <button className="language-toggle" type="button" aria-label={t("nav.switchLanguage")} onClick={switchLanguage}>
          <span lang={nextLanguage}>{nextLanguage.toUpperCase()}</span>
        </button>
      </nav>
    </header>
  );
};
