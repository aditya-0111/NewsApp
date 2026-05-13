import {configureStore} from '@reduxjs/toolkit';
import newsReducer from './slices/newsSlice';

export const store = configureStore({
  reducer: {
    news: newsReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      // Article objects are serializable; suppress false positives
      serializableCheck: {
        ignoredActions: ['news/hydrateFromStorage/fulfilled'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
