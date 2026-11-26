import { Poppins } from "../../../../components/ui/Text";
import { motion } from "framer-motion";
import {
  Globe,
  Instagram,
  LucideLinkedin,
  Mail,
  MessageSquare,
  YoutubeIcon,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { useContactInfo } from "../../../contact/useContactInfo";
import {
  formatContactHandle,
  formatContactTitle,
} from "../../../contact/contactHelpers";

const CARD_META = {
  whatsapp: {
    icon: MessageSquare,
    cta: "Chat Sekarang",
    spotlightColor: "rgba(34, 197, 94, 0.4)",
  },
  wa: {
    icon: MessageSquare,
    cta: "Chat Sekarang",
    spotlightColor: "rgba(34, 197, 94, 0.4)",
  },
  email: {
    icon: Mail,
    cta: "Kirim Email",
    spotlightColor: "rgba(234, 179, 8, 0.4)",
  },
  gmail: {
    icon: Mail,
    cta: "Kirim Email",
    spotlightColor: "rgba(234, 179, 8, 0.4)",
  },
  instagram: {
    icon: Instagram,
    cta: "Follow Kami",
    spotlightColor: "rgba(23, 71, 193, 0.4)",
  },
  youtube: {
    icon: YoutubeIcon,
    cta: "Tonton Channel",
    spotlightColor: "rgba(239, 68, 68, 0.4)",
  },
  linkedin: {
    icon: LucideLinkedin,
    cta: "Terhubung di LinkedIn",
    spotlightColor: "rgba(14, 165, 233, 0.4)",
  },
};

const APP_STORE_KEYS = new Set(["google_play", "playstore", "app_store", "appstore"]);

export default function ContactSection() {
  const { items, loading } = useContactInfo();

  const contactItems = items.filter(
    (item) => !APP_STORE_KEYS.has(item.key) && item.group !== "app_store"
  );

  const gridColsClass =
    contactItems.length === 1
      ? "max-w-md mx-auto grid-cols-1"
      : contactItems.length === 2
        ? "max-w-3xl mx-auto grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Hubungi Kami
          </h2>
          <Poppins className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            Buka peluang baru dalam belajar, berjejaring, dan berkolaborasi.
            Klik untuk terhubung dengan HIMTI UMT!
          </Poppins>
        </motion.div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={`contact-skeleton-${idx}`}
                aria-hidden="true"
                className="h-56 rounded-3xl bg-neutral-200 animate-pulse"
              />
            ))}
          </div>
        ) : contactItems.length === 0 ? (
          <Poppins className="mt-12 text-gray-500">
            Informasi kontak belum tersedia saat ini.
          </Poppins>
        ) : (
          <div className={`mt-12 grid gap-8 ${gridColsClass}`}>
            {contactItems.map((item) => {
              const meta = CARD_META[item.key] || {
                icon: Globe,
                cta: "Buka Tautan",
                spotlightColor: "rgba(59, 130, 246, 0.4)",
              };
              const Icon = meta.icon;
              const title = formatContactTitle(item.key);
              const handle = formatContactHandle(item.key, item.value);

              return (
                <a
                  key={item.id || item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-500"
                >
                  <SpotlightCard
                    spotlightColor={meta.spotlightColor}
                    className="p-6"
                  >
                    <div className="relative z-10 h-full flex flex-col justify-between text-white">
                      <div>
                        <Icon size={28} aria-hidden="true" />
                        <h3 className="mt-4 text-xl font-bold">{title}</h3>
                        <Poppins className="mt-1 text-gray-100 break-words">
                          {handle}
                        </Poppins>
                      </div>
                      <div className="mt-6 w-full opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300">
                        <span className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-gray-900 shadow-sm">
                          {meta.cta}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
