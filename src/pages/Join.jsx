import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import ParticipantEnrollment from "../components/ParticipantEnrollment";
import heroImg from "../assets/hero-research-operations.png";

export default function Join() {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.title = t("participant.metaTitle");
  }, [lang, t]);

  return (
    <main id="top">
      <section className="hero participant-hero">
        <div className="hero-media" aria-hidden="true"><img src={heroImg} alt="" /></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="eyebrow">{t("participant.hero.eyebrow")}</p>
          <h1>{t("participant.hero.title")}</h1>
          <p className="hero-copy">{t("participant.hero.copy")}</p>
          <div className="hero-actions">
            <a className="button primary" href="#join">{t("participant.hero.cta")}</a>
            <a className="button ghost" href="#how-it-works">{t("participant.hero.secondary")}</a>
          </div>
          <p className="hero-disclaimer">{t("participant.hero.disclaimer")}</p>
        </div>
      </section>

      <section className="section participant-intro" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">{t("participant.how.eyebrow")}</p>
          <h2>{t("participant.how.title")}</h2>
        </div>
        <div className="service-grid steps-grid">
          {[1, 2, 3].map((number) => (
            <article className="service-card" key={number}>
              <span className="card-icon">0{number}</span>
              <h3>{t(`participant.how.step${number}.title`)}</h3>
              <p>{t(`participant.how.step${number}.copy`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="methods section participant-trust">
        <div className="method-panel">
          <div>
            <p className="eyebrow">{t("participant.trust.eyebrow")}</p>
            <h2>{t("participant.trust.title")}</h2>
            <p className="panel-copy">{t("participant.trust.copy")}</p>
          </div>
          <ul className="method-list">
            <li>{t("participant.trust.item1")}</li>
            <li>{t("participant.trust.item2")}</li>
            <li>{t("participant.trust.item3")}</li>
          </ul>
        </div>
      </section>

      <section className="section enrollment-section" id="join">
        <div className="enrollment-copy">
          <p className="eyebrow">{t("participant.join.eyebrow")}</p>
          <h2>{t("participant.join.title")}</h2>
          <p>{t("participant.join.copy")}</p>
          <div className="privacy-note">
            <strong>{t("participant.join.privateTitle")}</strong>
            <p>{t("participant.join.privateCopy")}</p>
          </div>
        </div>
        <ParticipantEnrollment />
      </section>

      <section className="quote-band client-band">
        <div>
          <p className="eyebrow">{t("participant.client.eyebrow")}</p>
          <h2>{t("participant.client.title")}</h2>
        </div>
        <Link className="button primary" to="/for-research-teams">{t("participant.client.cta")}</Link>
      </section>
    </main>
  );
}
