import {useEffect} from 'react';
import NetInfo from '@react-native-community/netinfo';
import {useAppDispatch} from './redux';
import {setOfflineStatus} from '../store/slices/newsSlice';

/**
 * Subscribes to network state changes and syncs to Redux.
 * Mount once at the root of the app.
 */
export function useNetworkStatus(): void {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const offline = !(state.isConnected && state.isInternetReachable);
      dispatch(setOfflineStatus(offline));
    });

    // Fetch current state immediately
    NetInfo.fetch().then(state => {
      const offline = !(state.isConnected && state.isInternetReachable);
      dispatch(setOfflineStatus(offline));
    });

    return () => unsubscribe();
  }, [dispatch]);
}
