import axios from 'axios';
import { Drama, Episode } from '@/types';

const API_BASE_URL = 'https://api.sansekai.my.id/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const dramaService = {
  getLatest: async (): Promise<Drama[]> => {
    const response = await api.get('/dramabox/latest');
    return response.data;
  },

  getTrending: async (): Promise<Drama[]> => {
    const response = await api.get('/dramabox/trending');
    return response.data;
  },

  search: async (query: string): Promise<Drama[]> => {
    const response = await api.get('/dramabox/search', {
      params: { query },
    });
    return response.data;
  },

  getDetail: async (bookId: string): Promise<Drama> => {
    const response = await api.get('/dramabox/detail', {
      params: { bookId },
    });
    return response.data.data.book;
  },

  getEpisodes: async (bookId: string): Promise<Episode[]> => {
    const response = await api.get('/dramabox/allepisode', {
      params: { bookId },
    });
    return response.data;
  },
  
  getPopularSearch: async (): Promise<string[]> => {
      const response = await api.get('/dramabox/populersearch');
      return response.data;
  }
};
