import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

export default function DataRequest() {
  const { t, lang } = useLanguage();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = `${t("data.title")} | JRJ Research`;
  }, [lang, t]);

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Participant data request: ${data.get("requestType")}`);
    const body = encodeURIComponent(`Email: ${data.get("email")}\nCountry: ${data.get("country")}\nRequest: ${data.get("requestType")}`);
    window.location.href = `mailto:operations@jrjresearch.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main className="standard-page" id="top">
      <section className="section contact client-contact">
        <div className="section-heading"><p className="eyebrow">{t("data.eyebrow")}</p><h1>{t("data.title")}</h1><p>{t("data.copy")}</p></div>
        <form className="contact-form" onSubmit={submit}>
          <label className="full"><span>{t("enroll.email")}</span><input type="email" name="email" required autoComplete="email" /></label>
          <label><span>{t("enroll.country")}</span><input name="country" required /></label>
          <label><span>{t("data.type")}</span><select name="requestType" required><option value="access">{t("data.access")}</option><option value="correct">{t("data.correct")}</option><option value="delete">{t("data.delete")}</option><option value="withdraw">{t("data.withdraw")}</option></select></label>
          <button className="button primary full" type="submit">{t("data.submit")}</button>
          {sent && <p className="form-status" role="status">{t("data.ready")}</p>}
        </form>
      </section>
    </main>
  );
}
