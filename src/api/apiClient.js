import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// NOTE (Fase 3): the API no longer accepts the legacy header secret
// as authentication (header bypass removed in the API Fase 1 work).
// Requests are authenticated by JWT where required; public reads
// need no header at all. Do not re-add header sending here.
const apiClient = axios.create({
  baseURL: BASE_URL,
});

export default apiClient;