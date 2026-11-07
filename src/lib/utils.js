import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function resolveImageUrl(value, fallback = null) {
  if (!value || typeof value !== "string") return fallback;
  if (value.startsWith("https://")) return value;
  if (value.startsWith("http://")) return fallback;
  const base = (API_BASE_URL || "").replace(/\/+$/, "");
  if (value.startsWith("/")) return `${base}${value}`;
  return `${base}/${value}`;
}

export function formatDateLong(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

export function formatDateShort(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function formatTimeWib(value) {
  if (!value) return "";
  return new Date(value).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB";
}
