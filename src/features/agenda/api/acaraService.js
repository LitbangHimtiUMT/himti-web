import apiClient from "../../../api/apiClient";

export const getAcara = async () => {
  try {
    const response = await apiClient.get('/acara');
    return response.data;
  } catch (error) {
    console.error("Error fetching acara:", error);
    throw error; 
  }
};

export const getAcaraDetail = async (id) => {
  try {
    const response = await apiClient.get(`/acara/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching acara detail:", error);
    throw error;
  }
};

export const getSubAcaraByEvent = async (eventId) => {
  try {
    const response = await apiClient.get('/sub-acara', { params: { eventId } });
    return response.data;
  } catch (error) {
    console.error("Error fetching sub acara:", error);
    throw error;
  }
};