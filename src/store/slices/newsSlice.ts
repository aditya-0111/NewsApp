import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {NewsState, Article} from '../../types';
import {newsApi} from '../../services/newsApi';
import {storage} from '../../utils/storage';

// ─── Async Thunks ─────────────────────────────────────────────────────────

/**
 * Initialise store from AsyncStorage on app launch.
 * This runs before any network call so the user sees cached content instantly.
 */
export const hydrateFromStorage = createAsyncThunk(
  'news/hydrateFromStorage',
  async () => {
    const [articles, bookmarks, lastQuery, lastFetchedAt] = await Promise.all([
      storage.loadArticles(),
      storage.loadBookmarks(),
      storage.loadLastQuery(),
      storage.loadLastFetched(),
    ]);
    return {articles, bookmarks, lastQuery, lastFetchedAt};
  },
);

/**
 * Fetch the first page of articles (fresh load or new search).
 */
export const fetchArticles = createAsyncThunk(
  'news/fetchArticles',
  async (query: string, {rejectWithValue}) => {
    try {
      const data = await newsApi.fetchTopHeadlines(1, query);
      return {articles: data.articles, totalResults: data.totalResults, query};
    } catch (e: any) {
      return rejectWithValue(e.message ?? 'Failed to fetch articles');
    }
  },
);

/**
 * Load the next page of articles (infinite scroll).
 */
export const fetchMoreArticles = createAsyncThunk(
  'news/fetchMoreArticles',
  async (
    {query, page}: {query: string; page: number},
    {rejectWithValue},
  ) => {
    try {
      const data = await newsApi.fetchTopHeadlines(page, query);
      return {articles: data.articles, page};
    } catch (e: any) {
      return rejectWithValue(e.message ?? 'Failed to load more articles');
    }
  },
);

// ─── Initial State ────────────────────────────────────────────────────────

const initialState: NewsState = {
  articles: [],
  bookmarks: [],
  searchQuery: '',
  currentPage: 1,
  totalResults: 0,
  isLoading: false,
  isLoadingMore: false,
  error: null,
  isOffline: false,
  lastFetchedAt: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },

    setOfflineStatus(state, action: PayloadAction<boolean>) {
      state.isOffline = action.payload;
    },

    toggleBookmark(state, action: PayloadAction<Article>) {
      const article = action.payload;
      const idx = state.bookmarks.findIndex(b => b.url === article.url);
      if (idx >= 0) {
        state.bookmarks.splice(idx, 1);
      } else {
        state.bookmarks.unshift(article);
      }
      // Persist bookmarks side-effect (fire and forget)
      storage.saveBookmarks(state.bookmarks);
    },

    clearError(state) {
      state.error = null;
    },
  },

  extraReducers: builder => {
    // ── hydrateFromStorage ──────────────────────────────────────────────
    builder.addCase(hydrateFromStorage.fulfilled, (state, action) => {
      const {articles, bookmarks, lastQuery, lastFetchedAt} = action.payload;
      if (articles.length > 0) state.articles = articles;
      state.bookmarks = bookmarks;
      state.searchQuery = lastQuery;
      state.lastFetchedAt = lastFetchedAt;
    });

    // ── fetchArticles ───────────────────────────────────────────────────
    builder.addCase(fetchArticles.pending, state => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchArticles.fulfilled, (state, action) => {
      state.isLoading = false;
      state.articles = action.payload.articles;
      state.totalResults = action.payload.totalResults;
      state.currentPage = 1;
      state.lastFetchedAt = new Date().toISOString();
      // Persist to local storage
      storage.saveArticles(action.payload.articles);
      storage.saveLastQuery(action.payload.query);
    });
    builder.addCase(fetchArticles.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // ── fetchMoreArticles ───────────────────────────────────────────────
    builder.addCase(fetchMoreArticles.pending, state => {
      state.isLoadingMore = true;
    });
    builder.addCase(fetchMoreArticles.fulfilled, (state, action) => {
      state.isLoadingMore = false;
      // De-duplicate by url before merging
      const existingUrls = new Set(state.articles.map(a => a.url));
      const newUnique = action.payload.articles.filter(
        a => !existingUrls.has(a.url),
      );
      state.articles = [...state.articles, ...newUnique];
      state.currentPage = action.payload.page;
      storage.saveArticles(state.articles);
    });
    builder.addCase(fetchMoreArticles.rejected, state => {
      state.isLoadingMore = false;
    });
  },
});

export const {setSearchQuery, setOfflineStatus, toggleBookmark, clearError} =
  newsSlice.actions;

export default newsSlice.reducer;
