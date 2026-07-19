import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { enrollParticipant } from "../lib/participantApi";
import { track } from "../lib/analytics";

const LATAM_COUNTRIES = [
  "AR", "BO", "BR", "CL", "CO", "CR", "CU", "DO", "EC", "SV",
  "GT", "HT", "HN", "MX", "NI", "PA", "PY", "PE", "PR", "UY", "VE",
];

const initialFields = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  region: "",
  city: "",
  postalCode: "",
  birthYear: "",
  gender: "",
  languages: [],
  education: "",
  employmentStatus: "",
  industry: "",
  jobFunction: "",
  household: "",
  researchFormats: [],
  interests: [],
  preferredLanguage: "",
  adultConfirmed: false,
  panelConsent: false,
  marketingConsent: false,
  whatsappConsent: false,
  website: "",
};

function utmSource() {
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get("utm_source") || "direct",
    medium: params.get("utm_medium") || "",
    campaign: params.get("utm_campaign") || "",
  };
}

export default function ParticipantEnrollment() {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState(1);
  const [fields, setFields] = useState({ ...initialFields, preferredLanguage: lang });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const countryNames = useMemo(() => {
    const locale = lang;
    const names = new Intl.DisplayNames([locale], { type: "region" });
    return LATAM_COUNTRIES.map((code) => [code, names.of(code)]).sort((a, b) =>
      a[1].localeCompare(b[1], locale)
    );
  }, [lang]);

  function change(e) {
    const { name, value, checked, type } = e.target;
    setFields((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  function toggleList(name, value) {
    setFields((current) => ({
      ...current,
      [name]: current[name].includes(value)
        ? current[name].filter((item) => item !== value)
        : [...current[name], value],
    }));
  }

  function next(e) {
    e.preventDefault();
    if (!e.currentTarget.form.reportValidity()) return;
    const nextStep = Math.min(step + 1, 3);
    track("enrollment_step_completed", { step });
    setStep(nextStep);
    setStatus("");
  }

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setStatus("");
    try {
      await enrollParticipant({
        profile: {
          firstName: fields.firstName.trim(),
          lastName: fields.lastName.trim(),
          email: fields.email.trim().toLowerCase(),
          phone: fields.phone.trim() || null,
          country: fields.country,
          region: fields.region.trim(),
          city: fields.city.trim(),
          postalCode: fields.postalCode.trim() || null,
          birthYear: Number(fields.birthYear),
          gender: fields.gender || null,
          languages: fields.languages,
          education: fields.education || null,
          employmentStatus: fields.employmentStatus || null,
          industry: fields.industry.trim() || null,
          jobFunction: fields.jobFunction.trim() || null,
          household: fields.household || null,
          researchFormats: fields.researchFormats,
          interests: fields.interests,
          preferredLanguage: fields.preferredLanguage,
        },
        consent: {
          adultConfirmed: fields.adultConfirmed,
          panelCommunications: fields.panelConsent,
          marketing: fields.marketingConsent,
          whatsapp: fields.whatsappConsent,
          policyVersion: "2026-07-17",
          locale: lang,
        },
        acquisition: utmSource(),
        website: fields.website,
      });
      track("enrollment_submitted", { country: fields.country });
      setStatus("success");
    } catch (error) {
      track("enrollment_error", { code: error.code || error.message });
      setStatus(error.message === "API_NOT_CONFIGURED" ? "unavailable" : "error");
    } finally {
      setSending(false);
    }
  }

  if (status === "success") {
    return (
      <div className="enrollment-card enrollment-success" role="status">
        <span className="success-mark" aria-hidden="true">✓</span>
        <h3>{t("enroll.success.title")}</h3>
        <p>{t("enroll.success.copy")}</p>
      </div>
    );
  }

  const currentYear = new Date().getFullYear();
  const languageOptions = [["es", "Español"], ["pt", "Português"], ["en", "English"]];
  const contactLanguageOptions = [["es", "Español"], ["en", "English"]];
  const formatOptions = ["online", "inPerson", "phone"];
  const interestOptions = ["technology", "food", "finance", "health", "shopping", "travel"];

  return (
    <form className="enrollment-card" onSubmit={submit} onFocus={() => track("enrollment_started")}>
      <div className="enrollment-progress" aria-label={t("enroll.progress") }>
        {[1, 2, 3].map((number) => (
          <span key={number} className={number <= step ? "active" : ""}>{number}</span>
        ))}
      </div>

      {step === 1 && (
        <fieldset>
          <legend>{t("enroll.step1.title")}</legend>
          <p className="step-copy">{t("enroll.step1.copy")}</p>
          <div className="form-grid">
            <label><span>{t("enroll.firstName")}</span><input name="firstName" autoComplete="given-name" required value={fields.firstName} onChange={change} /></label>
            <label><span>{t("enroll.lastName")}</span><input name="lastName" autoComplete="family-name" required value={fields.lastName} onChange={change} /></label>
            <label className="full"><span>{t("enroll.email")}</span><input type="email" name="email" autoComplete="email" required value={fields.email} onChange={change} /></label>
            <label className="full"><span>{t("enroll.phone")}</span><input type="tel" name="phone" autoComplete="tel" value={fields.phone} onChange={change} /></label>
            <label className="honeypot" aria-hidden="true"><span>Website</span><input name="website" tabIndex="-1" autoComplete="off" value={fields.website} onChange={change} /></label>
          </div>
          <button className="button primary full-button" type="button" onClick={next}>{t("enroll.next")}</button>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend>{t("enroll.step2.title")}</legend>
          <p className="step-copy">{t("enroll.step2.copy")}</p>
          <div className="form-grid">
            <label><span>{t("enroll.country")}</span><select name="country" required value={fields.country} onChange={change}><option value="">{t("form.select")}</option>{countryNames.map(([code, name]) => <option key={code} value={code}>{name}</option>)}</select></label>
            <label><span>{t("enroll.region")}</span><input name="region" autoComplete="address-level1" required value={fields.region} onChange={change} /></label>
            <label><span>{t("enroll.city")}</span><input name="city" autoComplete="address-level2" required value={fields.city} onChange={change} /></label>
            <label><span>{t("enroll.postal")}</span><input name="postalCode" autoComplete="postal-code" value={fields.postalCode} onChange={change} /></label>
            <label><span>{t("enroll.birthYear")}</span><input type="number" name="birthYear" min="1900" max={currentYear - 18} required value={fields.birthYear} onChange={change} /></label>
            <label><span>{t("enroll.gender")}</span><select name="gender" value={fields.gender} onChange={change}><option value="">{t("form.optional")}</option><option value="woman">{t("enroll.gender.woman")}</option><option value="man">{t("enroll.gender.man")}</option><option value="nonbinary">{t("enroll.gender.nonbinary")}</option><option value="selfDescribe">{t("enroll.gender.self")}</option><option value="preferNot">{t("enroll.gender.skip")}</option></select></label>
          </div>
          <div className="button-row"><button className="button secondary" type="button" onClick={() => setStep(1)}>{t("enroll.back")}</button><button className="button primary" type="button" onClick={next}>{t("enroll.next")}</button></div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend>{t("enroll.step3.title")}</legend>
          <p className="step-copy">{t("enroll.step3.copy")}</p>
          <div className="form-grid">
            <label><span>{t("enroll.education")}</span><select name="education" value={fields.education} onChange={change}><option value="">{t("form.optional")}</option><option value="secondary">{t("enroll.education.secondary")}</option><option value="technical">{t("enroll.education.technical")}</option><option value="university">{t("enroll.education.university")}</option><option value="postgraduate">{t("enroll.education.postgraduate")}</option></select></label>
            <label><span>{t("enroll.employment")}</span><select name="employmentStatus" value={fields.employmentStatus} onChange={change}><option value="">{t("form.optional")}</option><option value="employed">{t("enroll.employment.employed")}</option><option value="selfEmployed">{t("enroll.employment.self")}</option><option value="student">{t("enroll.employment.student")}</option><option value="notWorking">{t("enroll.employment.notWorking")}</option><option value="retired">{t("enroll.employment.retired")}</option></select></label>
            <label><span>{t("enroll.industry")}</span><input name="industry" value={fields.industry} onChange={change} /></label>
            <label><span>{t("enroll.jobFunction")}</span><input name="jobFunction" value={fields.jobFunction} onChange={change} /></label>
            <label><span>{t("enroll.household")}</span><select name="household" value={fields.household} onChange={change}><option value="">{t("form.optional")}</option><option value="alone">{t("enroll.household.alone")}</option><option value="adults">{t("enroll.household.adults")}</option><option value="children">{t("enroll.household.children")}</option></select></label>
            <label><span>{t("enroll.preferredLanguage")}</span><select name="preferredLanguage" required value={fields.preferredLanguage} onChange={change}>{contactLanguageOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          </div>

          <div className="choice-group"><span>{t("enroll.languages")}</span><div className="choice-grid">{languageOptions.map(([value, label]) => <label key={value}><input type="checkbox" checked={fields.languages.includes(value)} onChange={() => toggleList("languages", value)} />{label}</label>)}</div></div>
          <div className="choice-group"><span>{t("enroll.formats")}</span><div className="choice-grid">{formatOptions.map((value) => <label key={value}><input type="checkbox" checked={fields.researchFormats.includes(value)} onChange={() => toggleList("researchFormats", value)} />{t(`enroll.format.${value}`)}</label>)}</div></div>
          <div className="choice-group"><span>{t("enroll.interests")}</span><div className="choice-grid">{interestOptions.map((value) => <label key={value}><input type="checkbox" checked={fields.interests.includes(value)} onChange={() => toggleList("interests", value)} />{t(`enroll.interest.${value}`)}</label>)}</div></div>

          <div className="consent-list">
            <label><input type="checkbox" name="adultConfirmed" required checked={fields.adultConfirmed} onChange={change} /><span>{t("enroll.consent.adult")}</span></label>
            <label><input type="checkbox" name="panelConsent" required checked={fields.panelConsent} onChange={change} /><span>{t("enroll.consent.panel")} <Link to="/privacy">{t("footer.privacy")}</Link> · <Link to="/participant-terms">{t("footer.terms")}</Link></span></label>
            <label><input type="checkbox" name="marketingConsent" checked={fields.marketingConsent} onChange={change} /><span>{t("enroll.consent.marketing")}</span></label>
            {fields.phone && <label><input type="checkbox" name="whatsappConsent" checked={fields.whatsappConsent} onChange={change} /><span>{t("enroll.consent.whatsapp")}</span></label>}
          </div>

          <div className="button-row"><button className="button secondary" type="button" onClick={() => setStep(2)}>{t("enroll.back")}</button><button className="button primary" type="submit" disabled={sending}>{sending ? t("form.sending") : t("enroll.submit")}</button></div>
        </fieldset>
      )}

      {status && status !== "success" && <p className="form-error" role="alert">{t(`enroll.${status}`)}</p>}
    </form>
  );
}
