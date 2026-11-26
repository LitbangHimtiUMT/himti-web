import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import {
  FALLBACK_CONTACTS,
  normalizeContactHref,
  normalizeGroup,
  normalizeKey,
} from "./contactHelpers";

// Cache per halaman agar Footer dan ContactSection berbagi satu request saja.
let cachedPromise = null;

const fetchContactsOnce = () => {
  if (!cachedPromise) {
    cachedPromise = apiClient
      .get("/contact-info")
      .then((res) => {
        const list = Array.isArray(res.data?.data) ? res.data.data : [];
        return { items: list, isFallback: false };
      })
      .catch(() => {
        cachedPromise = null;
        return { items: FALLBACK_CONTACTS, isFallback: true };
      });
  }
  return cachedPromise;
};

export const useContactInfo = () => {
  const [state, setState] = useState({
    items: [],
    loading: true,
    isFallback: false,
  });

  useEffect(() => {
    let active = true;
    fetchContactsOnce().then(({ items, isFallback }) => {
      if (!active) return;
      const normalized = items
        .map((item) => {
          const key = normalizeKey(item.key);
          const group = normalizeGroup(item.group);
          const href = normalizeContactHref(key, item.value);
          return { ...item, key, group, href };
        })
        .filter((item) => item.key && item.href);

      setState({ items: normalized, loading: false, isFallback });
    });

    return () => {
      active = false;
    };
  }, []);

  return state;
};
