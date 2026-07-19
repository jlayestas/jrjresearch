import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

const sections = {
  privacy: ["collect", "use", "sharing", "retention", "rights", "contact"],
  terms: ["eligibility", "profile", "invitations", "incentives", "conduct", "contact"],
};

export default function LegalPage({ type }) {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.title = `${t(`legal.${type}.title`)} | JRJ Research`;
  }, [lang, t, type]);

  return (
    <main className="standard-page legal-page" id="top">
      <article className="section legal-content">
        <p className="eyebrow">JRJ Research</p>
        <h1>{t(`legal.${type}.title`)}</h1>
        <p className="legal-updated">{t("legal.updated")}</p>
        <p className="legal-lead">{t(`legal.${type}.intro`)}</p>
        {sections[type].map((section) => (
          <section key={section}>
            <h2>{t(`legal.${type}.${section}.title`)}</h2>
            <p>{t(`legal.${type}.${section}.copy`)}</p>
          </section>
        ))}
        <p><Link className="text-link" to="/data-request">{t("legal.dataRequestLink")}</Link></p>
      </article>
    </main>
  );
}
