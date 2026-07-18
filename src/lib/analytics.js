export function track(event, details = {}) {
  if (localStorage.getItem("jrj-analytics-consent") !== "accepted") return;

  window.dispatchEvent(
    new CustomEvent("jrj:analytics", {
      detail: { event, ...details },
    })
  );

  if (typeof window.gtag === "function") {
    window.gtag("event", event, details);
  }
}
