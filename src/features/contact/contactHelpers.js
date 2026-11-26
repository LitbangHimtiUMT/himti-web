// Fallback dipakai hanya saat API gagal dihubungi agar Footer/Contact tetap berfungsi.
export const FALLBACK_CONTACTS = [
  { key: "whatsapp", value: "https://wa.me/6285840407463", group: "contact" },
  { key: "email", value: "himti.umt11@gmail.com", group: "contact" },
  { key: "instagram", value: "https://instagram.com/himtiumt", group: "social_media" },
  { key: "youtube", value: "https://www.youtube.com/@hitvumt1042", group: "social_media" },
  { key: "linkedin", value: "https://linkedin.com/company/himtiumt", group: "social_media" },
  {
    key: "google_play",
    value: "https://play.google.com/store/apps/details?id=or.id.himtiumt.himtiapp",
    group: "app_store",
  },
];

const BLOCKED_SCHEME = /^(javascript|data|vbscript):/i;
const ALLOWED_SCHEME = /^(https?:|mailto:|tel:)/i;

export const normalizeKey = (key = "") => String(key).trim().toLowerCase();
export const normalizeGroup = (group = "") =>
  String(group).trim().toLowerCase().replace(/\s+/g, "_");

export const normalizeContactHref = (key, rawValue) => {
  const value = String(rawValue ?? "").trim();
  if (!value || BLOCKED_SCHEME.test(value)) return null;

  const k = normalizeKey(key);
  if (k === "email" || k === "gmail") {
    if (value.toLowerCase().startsWith("mailto:")) return value;
    return value.includes("@") ? `mailto:${value}` : null;
  }

  if (k === "whatsapp" || k === "wa") {
    if (/^https?:\/\//i.test(value)) return value;
    let digits = value.replace(/\D/g, "");
    if (!digits) return null;
    if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
    return `https://wa.me/${digits}`;
  }

  if (ALLOWED_SCHEME.test(value)) return value;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(value)) {
    return `https://${value}`;
  }
  return null;
};

export const formatContactHandle = (key, rawValue) => {
  const value = String(rawValue ?? "").trim();
  if (!value) return "";

  const k = normalizeKey(key);
  if (k === "email" || k === "gmail") {
    return value.replace(/^mailto:/i, "");
  }

  if (k === "whatsapp" || k === "wa") {
    const digits = value.replace(/^https?:\/\/(wa\.me|api\.whatsapp\.com\/send\?phone=)\/?/i, "").replace(/\D/g, "");
    if (digits.startsWith("62") && digits.length >= 10) {
      return `+${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 9)} ${digits.slice(9)}`.trim();
    }
    return value;
  }

  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const segments = url.pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1];
    if (!last) return url.hostname.replace(/^www\./, "");
    if (k === "instagram" || k === "tiktok" || k === "youtube") {
      return last.startsWith("@") ? last : `@${last}`;
    }
    return last;
  } catch {
    return value;
  }
};

export const formatContactTitle = (key) => {
  const labels = {
    whatsapp: "WhatsApp",
    wa: "WhatsApp",
    email: "Email",
    gmail: "Email",
    instagram: "Instagram",
    youtube: "YouTube",
    linkedin: "LinkedIn",
    tiktok: "TikTok",
    github: "GitHub",
    google_play: "Google Play",
    playstore: "Google Play",
    app_store: "App Store",
    appstore: "App Store",
  };
  const k = normalizeKey(key);
  if (labels[k]) return labels[k];
  return k
    .split(/[_-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
};
