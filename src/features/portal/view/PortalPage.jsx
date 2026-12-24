import { Poppins } from "../../../components/ui/Text";
import PortalCard from "../components/PortalCard";
import { platforms } from "../data/platforms";
import himtiLogo from "../../../core/assets/images/himti-logo.png";

// Animasi halaman ini sengaja dibuat sebagai animasi masuk (entrance),
// BUKAN loading yang memblokir: konten langsung bisa dibaca dan diklik,
// logo + kartu hanya muncul berurutan ~700ms. Pengguna yang mengatur
// prefers-reduced-motion tidak mendapat animasi sama sekali
// (lihat aturan di src/index.css).

const PortalPage = () => {
  return (
    <div>
      {/* Hero */}
      <section className="py-16 animate-fade-in-up">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img
            src={himtiLogo}
            alt="HIMTI"
            className="h-20 mx-auto animate-fade-in-up"
          />
          <Poppins className="mt-6 text-white font-semibold bg-gradient-to-r from-[#4C76A3] to-[#203D5D] px-6 py-2 rounded-full tracking-wider uppercase text-sm mx-auto w-fit">
            Portal HIMTI
          </Poppins>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Satu Pintu ke Platform HIMTI
          </h1>
          <Poppins className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Semua layanan HIMTI ada di satu tempat ini. Mau belanja,
            belajar, atau ikut voting, tinggal klik kartunya aja, nanti
            kamu langsung sampai ke layanannya.
          </Poppins>
        </div>
      </section>

      {/* Layanan utama: grid seragam, semua kartu sama tinggi.
          Store tetap dibedakan lewat garis kuning di atas kartu dan
          tombol kuningnya, bukan lagi lewat kartu selebar penuh. */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((platform, index) => (
              <PortalCard
                key={platform.id}
                platform={platform}
                featured={platform.featured}
                style={{ animationDelay: `${100 + index * 120}ms` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Catatan akses */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Poppins className="text-gray-600">
            Tiap layanan di atas punya aturan sendiri soal siapa yang
            bisa masuk. Ada yang terbuka untuk umum, ada yang khusus
            anggota, atau yang sudah diundang. Kalau kamu perlu
            akses ke salah satunya, hubungi pengurus HIMTI aja.
          </Poppins>
        </div>
      </section>
    </div>
  );
};

export default PortalPage;
