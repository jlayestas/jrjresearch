const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

async function request(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error("API_NOT_CONFIGURED");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || "REQUEST_FAILED");
    error.code = payload.code;
    error.status = response.status;
    throw error;
  }
  return payload;
}

export function enrollParticipant(profile) {
  return request("/api/participants/enroll", {
    method: "POST",
    body: JSON.stringify(profile),
  });
}

export function requestMagicLink(email) {
  return request("/api/auth/magic-link", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}
