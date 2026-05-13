// ─── Article ───────────────────────────────────────────────────────────────
export interface Article {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface ArticlesResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}

// ─── Navigation ────────────────────────────────────────────────────────────
export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  ArticleDetail: { article: Article };
  Bookmarks: undefined;
};

// ─── Redux State ────────────────────────────────────────────────────────────
export interface NewsState {
  articles: Article[];
  bookmarks: Article[];
  searchQuery: string;
  currentPage: number;
  totalResults: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  isOffline: boolean;
  lastFetchedAt: string | null;
}

export interface AppState {
  news: NewsState;
}
