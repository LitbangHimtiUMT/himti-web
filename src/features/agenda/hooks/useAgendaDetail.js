import { useState, useEffect, useCallback } from 'react';
import { getAcaraDetail, getSubAcaraByEvent } from '../api/acaraService';

export const useAgendaDetail = (id) => {
  const [acara, setAcara] = useState(null);
  const [rundown, setRundown] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const fetchDetail = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setNotFound(false);
    try {
      const acaraResult = await getAcaraDetail(id);
      if (!acaraResult?.data) {
        setNotFound(true);
        return;
      }
      setAcara(acaraResult.data);
      // Rundown diambil terpisah supaya kalau endpoint ini gagal,
      // halaman detail acaranya tetap tampil (rundown kosong).
      try {
        const rundownResult = await getSubAcaraByEvent(id);
        setRundown(Array.isArray(rundownResult?.data) ? rundownResult.data : []);
      } catch {
        setRundown([]);
      }
    } catch (err) {
      if (err?.response?.status === 404) {
        setNotFound(true);
      } else {
        setError('Gagal memuat detail agenda.');
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return { loading, error, notFound, acara, rundown, fetchDetail };
};
