import apiClient from '../../axios/api/config';

const normalizeError = (error, fallback) => {
  const data = error?.response?.data;
  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return {
      success: false,
      message: data.message || fallback,
      errors: data.errors,
    };
  }
  if (typeof data?.message === 'string') {
    return { success: false, message: data.message };
  }
  if (error instanceof Error) {
    return { success: false, message: error.message };
  }
  return { success: false, message: fallback };
};

export const listDocumentsAPI = async (params) => {
  try {
    const response = await apiClient.get('/documents', { params });
    return response.data;
  } catch (error) {
    return normalizeError(error, 'Failed to load documents');
  }
};

export const getDocumentDashboardAPI = async () => {
  try {
    const response = await apiClient.get('/documents/dashboard');
    return response.data;
  } catch (error) {
    return normalizeError(error, 'Failed to load dashboard');
  }
};

export const createDocumentAPI = async (payload) => {
  try {
    const response = await apiClient.post('/documents', payload);
    return response.data;
  } catch (error) {
    return normalizeError(error, 'Failed to create document');
  }
};

export const updateDocumentAPI = async (id, payload) => {
  try {
    const response = await apiClient.put(`/documents/${id}`, payload);
    return response.data;
  } catch (error) {
    return normalizeError(error, 'Failed to update document');
  }
};

export const deleteDocumentAPI = async (id) => {
  try {
    const response = await apiClient.delete(`/documents/${id}`);
    return response.data;
  } catch (error) {
    return normalizeError(error, 'Failed to delete document');
  }
};
