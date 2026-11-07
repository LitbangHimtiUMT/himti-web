import { useParams, Link } from 'react-router-dom';
import { useAgendaDetail } from '../hooks/useAgendaDetail';
import LoadingStatus from '../../../components/LoadingStatus';
import ErrorStatus from '../../../components/ErrorStatus';
import { StatusError } from '../../../components/StatusDisplay';
import { Poppins } from "../../../components/ui/Text";
import { cn } from "../../../lib/utils";
import { Clock } from "lucide-react";

// Gambar sub-acara baru jadi URL lengkap setelah API PR #8.
// Sampai deploy itu naik ke production, API masih bisa mengembalikan
// nama file mentah — jadi <img> hanya dirender kalau nilainya URL.
const isImageUrl = (value) => typeof value === "string" && value.startsWith("http");

const formatDate = (isoString) => {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
};

const formatTime = (isoString) => {
  if (!isoString) return '';
  return new Date(isoString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
};

const AgendaDetailPage = () => {
  const { id } = useParams();
  const { loading, error, notFound, acara, rundown, fetchDetail } = useAgendaDetail(id);

  if (loading) {
    return <LoadingStatus />;
  }

  if (error) {
    return <ErrorStatus message={error} onRetry={fetchDetail} />;
  }

  if (notFound || !acara) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <StatusError message="Agenda tidak ditemukan." />
          <Link to="/agenda" className="mt-8 inline-block text-blue-800 font-semibold hover:underline">
            Kembali ke Semua Agenda
          </Link>
        </div>
      </section>
    );
  }

  const tags = [
    acara.type === 'COMMON' ? 'Umum' : 'Registration',
    acara.isOpen
      ? 'Pendaftaran Dibuka'
      : (new Date() < new Date(acara.startTime) ? 'Pendaftaran Belum Dimulai' : 'Ditutup'),
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm">
          <Link to="/agenda" className="text-gray-500 hover:text-gray-800">
            Agenda
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-800">{acara.name}</span>
        </div>

        {/* Hero acara */}
        {isImageUrl(acara.image) && (
          <img
            src={acara.image}
            alt={acara.name}
            className="w-full max-h-96 object-cover rounded-xl shadow-lg"
            loading="lazy"
          />
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold",
                tag === "Pendaftaran Dibuka"
                  ? "bg-green-100 text-green-800 animate-pulse"
                  : tag === "Pendaftaran Belum Dimulai"
                  ? "bg-amber-100 text-amber-800"
                  : tag === "Ditutup"
                  ? "bg-rose-100 text-rose-800"
                  : "bg-blue-100 text-blue-800"
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">{acara.name}</h1>

        <div className="mt-4 flex items-center gap-3 text-gray-700">
          <Clock size={18} className="text-yellow-500" />
          <p className="text-sm font-medium">
            {formatDate(acara.startTime)}, {formatTime(acara.startTime)} - {formatTime(acara.endTime)}
          </p>
        </div>

        {acara.description && (
          <Poppins className="mt-6 text-gray-600 leading-relaxed">
            {acara.description}
          </Poppins>
        )}

        {/* Rundown acara (sub-acara) */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-yellow-400 pl-4">
            Rundown Acara
          </h2>

          {rundown.length === 0 ? (
            <p className="text-gray-500">Belum ada rundown untuk acara ini.</p>
          ) : (
            <div className="space-y-6">
              {rundown.map((item) => (
                <article key={item.id} className="flex flex-col sm:flex-row gap-4 bg-white rounded-xl shadow p-4 sm:p-6">
                  {isImageUrl(item.image) && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full sm:w-40 h-40 sm:h-28 object-cover rounded-lg flex-shrink-0"
                      loading="lazy"
                    />
                  )}
                  <div className="flex-grow">
                    <p className="text-sm font-semibold text-yellow-600">
                      {formatTime(item.startTime)} - {formatTime(item.endTime)}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-gray-900">{item.name}</h3>
                    {item.description && (
                      <p className="mt-2 text-gray-600">{item.description}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-16">
          <Link to="/agenda" className="text-blue-800 font-semibold hover:underline">
            Kembali ke Semua Agenda
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AgendaDetailPage;
