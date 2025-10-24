import axios from 'axios';

// Configure axios base URL for CMS backend
const API_BASE_URL = 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API functions for fetching content
export const contentAPI = {
  // Get section content by page and section ID (public route)
  getSection: async (pageId: string, sectionId: string) => {
    try {
      const response = await api.get(`/sections/public/${pageId}/${sectionId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching section ${pageId}/${sectionId}:`, error);
      return null;
    }
  },

  // Get all sections for a page (public route)
  getPageSections: async (pageId: string) => {
    try {
      const response = await api.get(`/sections/public/${pageId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching page sections for ${pageId}:`, error);
      return [];
    }
  },

  // Get media files (public route)
  getMedia: async () => {
    try {
      const response = await api.get('/media/public');
      return response.data;
    } catch (error) {
      console.error('Error fetching media:', error);
      return [];
    }
  },
};

export default api;
