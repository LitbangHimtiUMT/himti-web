import { useEffect, useRef, useState } from 'react';
import apiClient from '../../../api/apiClient';

export const useSertifikat = () => {
  const [sertifikatId, setSertifikatId] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const pdfUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
    };
  }, []);

  const handleValidation = async (e) => {
    e.preventDefault();
    const code = sertifikatId.trim().toUpperCase();
    if (!code) return;

    setIsLoading(true);
    setResult(null);
    if (pdfUrlRef.current) {
      URL.revokeObjectURL(pdfUrlRef.current);
      pdfUrlRef.current = null;
    }

    try {
      const res = await apiClient.get('/lms/certificates/file', {
        params: { code },
        responseType: 'blob',
      });
      const pdfUrl = URL.createObjectURL(res.data);
      pdfUrlRef.current = pdfUrl;
      const disposition = res.headers['content-disposition'] || '';
      const match = disposition.match(/filename="?([^";]+)"?/);
      setResult({
        valid: true,
        pdfUrl,
        filename: match ? match[1] : `${code}.pdf`,
      });
    } catch (err) {
      if (err?.response?.status === 404) {
        setResult({ valid: false });
      } else {
        setResult({ error: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sertifikatId,
    setSertifikatId,
    result,
    isLoading,
    handleValidation,
  };
};
