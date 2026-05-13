import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Animated} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {Colors, Typography} from '../utils/theme';
import {useAppDispatch} from '../hooks/redux';
import {hydrateFromStorage, fetchArticles} from '../store/slices/newsSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({navigation}: Props) {
  const dispatch = useAppDispatch();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    // Animate logo in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    const init = async () => {
      // 1. Hydrate from local storage (instant)
      await dispatch(hydrateFromStorage());

      // 2. Kick off fresh network fetch (non-blocking for navigation)
      dispatch(fetchArticles(''));

      // 3. Short splash delay for UX
      await new Promise(resolve => setTimeout(resolve, 1400));

      navigation.replace('Home');
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoWrapper,
          {opacity: fadeAnim, transform: [{scale: scaleAnim}]},
        ]}>
        <View style={styles.logoBox}>
          <Text style={styles.logoEmoji}>📰</Text>
        </View>
        <Text style={styles.appName}>NewsApp</Text>
        <Text style={styles.tagline}>Stay informed, stay ahead</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    gap: 12,
  },
  logoBox: {
    width: 100,
    height: 100,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  logoEmoji: {
    fontSize: 52,
  },
  appName: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textOnDark,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
  },
});
