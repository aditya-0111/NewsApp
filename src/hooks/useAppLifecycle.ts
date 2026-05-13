import {useEffect, useRef} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {useAppDispatch, useAppSelector} from './redux';
import {fetchArticles} from '../store/slices/newsSlice';

const REFRESH_THRESHOLD_MS = 5 * 60 * 1000; // 5 minutes

/**
 * Listens to AppState changes. When the app comes back to the foreground
 * after being backgrounded for > REFRESH_THRESHOLD_MS, it triggers a
 * silent background refresh of the article list.
 */
export function useAppLifecycle(): void {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(s => s.news.searchQuery);
  const lastFetchedAt = useAppSelector(s => s.news.lastFetchedAt);
  const isOffline = useAppSelector(s => s.news.isOffline);

  const backgroundedAt = useRef<number | null>(null);

  useEffect(() => {
    const handleAppStateChange = (nextState: AppStateStatus) => {
      if (nextState === 'background' || nextState === 'inactive') {
        backgroundedAt.current = Date.now();
      }

      if (nextState === 'active' && backgroundedAt.current !== null) {
        const elapsed = Date.now() - backgroundedAt.current;
        backgroundedAt.current = null;

        const shouldRefresh =
          !isOffline &&
          (lastFetchedAt === null || elapsed > REFRESH_THRESHOLD_MS);

        if (shouldRefresh) {
          // Silent background refresh — no loading spinner shown
          dispatch(fetchArticles(searchQuery));
        }
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => subscription.remove();
  }, [dispatch, searchQuery, lastFetchedAt, isOffline]);
}
