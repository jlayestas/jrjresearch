import { useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import ContactForm from "../components/ContactForm";

export default function ForResearchTeams() {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.title = t("client.metaTitle");
  }, [lang, t]);

  return (
    <main className="standard-page" id="top">
      <section className="section contact client-contact" id="contact">
        <div className="section-heading">
          <p className="eyebrow">{t("client.eyebrow")}</p>
          <h1>{t("client.title")}</h1>
          <p>{t("client.copy")}</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
