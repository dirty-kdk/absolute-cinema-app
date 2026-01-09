import { api } from './api';
import type { MovieResponse, MovieDetailed, CreditsResponse } from '@/types/movie';

export const movieService = {
  getPopular: async (page = 1): Promise<MovieResponse> => {
    const { data } = await api.get<MovieResponse>('/movie/popular', { params: { page } });
    return data;
  },

  getMovieDetails: async (id: string): Promise<MovieDetailed> => {
    const { data } = await api.get<MovieDetailed>(`/movie/${id}`);
    return data;
  },

  getMovieCredits: async (id: string): Promise<CreditsResponse> => {
    const { data } = await api.get<CreditsResponse>(`/movie/${id}/credits`);
    return data;
  },

  getRecommendations: async (id: string): Promise<MovieResponse> => {
    const { data } = await api.get<MovieResponse>(`/movie/${id}/recommendations`);
    return data;
  },

  searchMovies: async (query: string, page = 1): Promise<MovieResponse> => {
    const { data } = await api.get<MovieResponse>('/search/movie', { params: { query, page } });
    return data;
  },

  getMoviesByGenre: async (page = 1, genreId?: number): Promise<MovieResponse> => {
    const { data } = await api.get<MovieResponse>('/discover/movie', {
      params: { page, with_genres: genreId, sort_by: 'popularity.desc' }
    });
    return data;
  },

  getGenres: async () => {
    const { data } = await api.get<{ genres: { id: number, name: string }[] }>('/genre/movie/list');
    return data;
  }
};