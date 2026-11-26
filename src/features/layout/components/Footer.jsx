import { Poppins } from "../../../components/ui/Text";
import {
  Globe,
  Instagram,
  LucideLinkedin,
  Mail,
  MessageSquare,
  YoutubeIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import logoHimti from "../../../core/assets/images/himti-logo.png";
import buttonPlaystore from "../../../core/assets/images/button-playstore.png";
import buttonAppstore from "../../../core/assets/images/button-appstore.png";
import { useContactInfo } from "../../contact/useContactInfo";
import { formatContactTitle } from "../../contact/contactHelpers";

const ICON_CONFIG = {
  email: { icon: Mail, hoverClass: "hover:text-blue-300" },
  gmail: { icon: Mail, hoverClass: "hover:text-blue-300" },
  whatsapp: { icon: MessageSquare, hoverClass: "hover:text-emerald-300" },
  wa: { icon: MessageSquare, hoverClass: "hover:text-emerald-300" },
  instagram: { icon: Instagram, hoverClass: "hover:text-pink-300" },
  youtube: { icon: YoutubeIcon, hoverClass: "hover:text-red-300" },
  linkedin: { icon: LucideLinkedin, hoverClass: "hover:text-sky-300" },
};

const APP_STORE_KEYS = new Set(["google_play", "playstore", "app_store", "appstore"]);

export default function ModernFooter() {
  const { items, loading } = useContactInfo();

  const socialAndContactLinks = items.filter(
    (item) =>
      !APP_STORE_KEYS.has(item.key) &&
      item.group !== "app_store" &&
      (item.group === "social_media" || item.group === "contact" || ICON_CONFIG[item.key])
  );

  const googlePlayItem = items.find(
    (item) => item.key === "google_play" || item.key === "playstore"
  );
  const appStoreItem = items.find(
    (item) => item.key === "app_store" || item.key === "appstore"
  );
  const hasAppLinks = Boolean(googlePlayItem || appStoreItem);

  return (
    <footer className="bg-gradient-to-r from-[#4C76A3] to-[#203D5D] shadow-[#466c8e] text-gray-800">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2">
              <img src={logoHimti} alt="HIMTI" className="h-10" />
              <Poppins className="text-xl font-bold text-white">
                HIMTI UMT
              </Poppins>
            </div>
            <Poppins className="text-gray-100 text-sm leading-relaxed">
              Berkolaborasi, berbagi ilmu, dan mengembangkan potensi teknologi.
            </Poppins>
            <div className="flex flex-wrap gap-2 pt-2 min-h-11">
              {loading ? (
                Array.from({ length: 4 }).map((_, idx) => (
                  <span
                    key={`footer-social-skeleton-${idx}`}
                    aria-hidden="true"
                    className="h-11 w-11 rounded-full bg-white/15 animate-pulse"
                  />
                ))
              ) : (
                socialAndContactLinks.map((item) => {
                  const cfg = ICON_CONFIG[item.key] || {
                    icon: Globe,
                    hoverClass: "hover:text-yellow-300",
                  };
                  const Icon = cfg.icon;
                  const label = formatContactTitle(item.key);
                  return (
                    <a
                      key={item.id || item.key}
                      href={item.href}
                      aria-label={label}
                      title={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-gray-100 transition-colors cursor-pointer hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300 ${cfg.hoverClass}`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </a>
                  );
                })
              )}
            </div>
          </div>

          {/* Space Jarak */}
          <div className="hidden md:block md:col-span-1"></div>

          <div className="md:col-span-2">
            <Poppins className="font-semibold text-white tracking-wider">
              Navigasi
            </Poppins>
            <nav className="mt-4 space-y-3">
              <Link to="/" className="block text-gray-100 hover:text-white">
                Home
              </Link>
              <Link
                to="/tentang"
                className="block text-gray-100 hover:text-white"
              >
                Tentang
              </Link>
              <Link
                to="/dosen"
                className="block text-gray-100 hover:text-white"
              >
                Dosen
              </Link>
            </nav>
          </div>

          <div className="md:col-span-2">
            <Poppins className="font-semibold text-white tracking-wider">
              Kegiatan
            </Poppins>
            <nav className="mt-4 space-y-3">
               <Link
                to="/agenda"
                className="block text-gray-100 hover:text-white"
              >
                Agenda
              </Link>
              <Link
                to="/materi"
                className="block text-gray-100 hover:text-white"
              >
                Materi
              </Link>
              <Link
                to="/tutorial"
                className="block text-gray-100 hover:text-white"
              >
                Tutorial
              </Link>
            </nav>
          </div>

           <div className="md:col-span-2">
            <Poppins className="font-semibold text-white tracking-wider">
              Layanan
            </Poppins>
            <nav className="mt-4 space-y-3">
              <Link
                to="/portal"
                className="block text-gray-100 hover:text-white"
              >
                Portal
              </Link>
              <Link
                to="/sertifikat"
                className="block text-gray-100 hover:text-white"
              >
                Sertifikat
              </Link>
                 <Link
                to="/pendaftaran"
                className="block text-gray-100 hover:text-white"
              >
                Pendaftaran
              </Link>
            </nav>
          </div>
          
          {hasAppLinks && (
            <div className="md:col-span-2">
              <Poppins className="font-semibold text-white tracking-wider">
                Download App
              </Poppins>
              <div className="mt-4 flex flex-col items-start gap-2">
                {googlePlayItem && (
                  <a
                    href={googlePlayItem.href}
                    className="transition-transform hover:scale-105 flex items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={buttonPlaystore}
                      alt="Get it on Google Play"
                      className="h-14"
                    />
                  </a>
                )}
                {appStoreItem && (
                  <a
                    href={appStoreItem.href}
                    className="transition-transform hover:scale-105 flex items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={buttonAppstore}
                      alt="Download on the App Store"
                      className="h-14"
                    />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bagian Copyright yang Direvisi */}
        <div className="mt-12 border-t border-gray-200/20"></div>
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <Poppins className="text-gray-300 mt-4 md:mt-0">
            © {new Date().getFullYear()} HIMTI UMT. All Rights Reserved.
          </Poppins>
          <Poppins className="text-gray-300 mt-4 md:mt-0">
           Made with ❤️ and passion — Litbang HIMTI UMT
          </Poppins>
        </div>
      </div>
    </footer>
  );
}