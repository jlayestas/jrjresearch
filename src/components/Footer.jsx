import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand brand--light" to="/">
            <span className="brand-mark">JRJ</span>
            <span>Research</span>
          </Link>
          <p className="footer-tagline">{t("footer.copy")}</p>
          <a className="footer-email" href="mailto:operations@jrjresearch.com">operations@jrjresearch.com</a>
          <address className="footer-address">
            1309 Coffeen Avenue STE 1200<br />
            Sheridan, Wyoming 82801
          </address>
          <p className="footer-legal">A JRJ Solutions LLC company</p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <p className="footer-col-label">{t("footer.nav")}</p>
            <Link to="/">{t("nav.home")}</Link>
            <Link to="/join">{t("nav.join")}</Link>
            <Link to="/about-us">{t("nav.about")}</Link>
            <Link to="/services">{t("nav.services")}</Link>
            <Link to="/for-research-teams">{t("nav.researchers")}</Link>
          </div>
          <div className="footer-col">
            <p className="footer-col-label">{t("footer.legal")}</p>
            <Link to="/privacy">{t("footer.privacy")}</Link>
            <Link to="/participant-terms">{t("footer.terms")}</Link>
            <Link to="/data-request">{t("footer.data")}</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} JRJ Research. {t("footer.rights")}</span>
      </div>
    </footer>
  );
}
