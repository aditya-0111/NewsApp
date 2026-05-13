import {Article, ArticlesResponse} from '../types';

// Using NewsAPI (free tier) - users replace with their own key
const API_KEY = '0b6909ab24904fc09e39d8f18bca1368';
const BASE_URL = 'https://newsapi.org/v2';
const PAGE_SIZE = 15;

export const newsApi = {
  /**
   * Fetch top headlines with pagination support.
   * Falls back gracefully when offline (caller catches).
   */
  fetchTopHeadlines: async (
    page: number = 1,
    query?: string,
  ): Promise<ArticlesResponse> => {
    const params = new URLSearchParams({
      apiKey: API_KEY,
      pageSize: String(PAGE_SIZE),
      page: String(page),
      language: 'en',
    });

    if (query && query.trim()) {
      // Use /everything for search queries, /top-headlines for browsing
      params.append('q', query.trim());
      const url = `${BASE_URL}/everything?${params}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } else {
      params.append('country', 'us');
      const url = `${BASE_URL}/top-headlines?${params}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      return response.json();
    }
  },
};

export {PAGE_SIZE};
