import React from 'react'
import { useTranslation } from "react-i18next";
import './Contact.css'
import { ContactForm } from '../Form';

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="contact section" tabIndex={-1}>
      <div className="contact-section">
        <div className="contact-left" data-section-intro>
          <p className="section-kicker">{t("contact.kicker")}</p>
          <h2>{t("contact.title")}</h2>
          <p>
            {t("contact.summary")}
          </p>
          <div className="contact-direct">
            <a href="mailto:w.infanzon.98@gmail.com">w.infanzon.98@gmail.com <span aria-hidden="true">↗</span></a>
            <span>{t("contact.availability")}</span>
          </div>
        </div>
        <ContactForm/>
      </div>
    </section>
  )
}
