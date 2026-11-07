import { useState, useEffect, useCallback } from 'react';
import { getDosen } from '../api/dosenService';
import { resolveImageUrl } from '../../../lib/utils';
import avatarNetral from '../../../core/assets/images/avatar-netral.jpg';

export const useDosen = () => {
  const [dosen, setDosen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDosen = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getDosen();
      
     const formattedData = result.data.map(item => {
        // avatar default
        const fallbackImage = avatarNetral;

                return {
          id: item.id,
          name: item.name,
          title: item.lesson || "Dosen Teknik Informatika",
          nidn: item.nidn,
          // Sembunyikan NIDN placeholder "seed_xxx" di UI.
          _hasRealNidn: item.nidn && !/^seed_/i.test(item.nidn),
          sintaId: item.sintaId || null,
          image: resolveImageUrl(item.image, fallbackImage),
          email: item.email,
          phone: item.numberPhone,
        };
      });

      setDosen(formattedData);
    } catch (err) {
      setError("Gagal memuat data dosen.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDosen();
  }, [fetchDosen]);

  return { loading, error, dosen, fetchDosen };
};