import AsyncStorage from '@react-native-async-storage/async-storage';
import {Article} from '../types';

const KEYS = {
  ARTICLES: '@news_articles',
  BOOKMARKS: '@news_bookmarks',
  LAST_QUERY: '@news_last_query',
  LAST_FETCHED: '@news_last_fetched',
} as const;

export const storage = {
  // ─── Articles cache ──────────────────────────────────────────────────────
  saveArticles: async (articles: Article[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEYS.ARTICLES, JSON.stringify(articles));
      await AsyncStorage.setItem(KEYS.LAST_FETCHED, new Date().toISOString());
    } catch (e) {
      console.warn('[Storage] Failed to save articles:', e);
    }
  },

  loadArticles: async (): Promise<Article[]> => {
    try {
      const data = await AsyncStorage.getItem(KEYS.ARTICLES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('[Storage] Failed to load articles:', e);
      return [];
    }
  },

  loadLastFetched: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(KEYS.LAST_FETCHED);
    } catch {
      return null;
    }
  },

  // ─── Bookmarks ───────────────────────────────────────────────────────────
  saveBookmarks: async (bookmarks: Article[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch (e) {
      console.warn('[Storage] Failed to save bookmarks:', e);
    }
  },

  loadBookmarks: async (): Promise<Article[]> => {
    try {
      const data = await AsyncStorage.getItem(KEYS.BOOKMARKS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('[Storage] Failed to load bookmarks:', e);
      return [];
    }
  },

  // ─── Last search query ───────────────────────────────────────────────────
  saveLastQuery: async (query: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEYS.LAST_QUERY, query);
    } catch {}
  },

  loadLastQuery: async (): Promise<string> => {
    try {
      return (await AsyncStorage.getItem(KEYS.LAST_QUERY)) ?? '';
    } catch {
      return '';
    }
  },

  clearAll: async (): Promise<void> => {
    try {
      await AsyncStorage.multiRemove(Object.values(KEYS));
    } catch {}
  },
};
