import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

export default function CookieBanner() {
  const { t } = useLanguage();
  const [dismissed, setDismissed] = useState(
    () => Boolean(localStorage.getItem("jrj-analytics-consent"))
  );

  if (dismissed) return null;

  function accept() {
    localStorage.setItem("jrj-analytics-consent", "accepted");
    setDismissed(true);
  }

  function reject() {
    localStorage.setItem("jrj-analytics-consent", "rejected");
    setDismissed(true);
  }

  return (
    <div className="cookie-banner">
      <p>{t("cookie.copy")}</p>
      <div className="cookie-actions">
        <button type="button" className="button small secondary" onClick={reject}>{t("cookie.reject")}</button>
        <button type="button" className="button small primary" onClick={accept}>{t("cookie.accept")}</button>
      </div>
    </div>
  );
}
