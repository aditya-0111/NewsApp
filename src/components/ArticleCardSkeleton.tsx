import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {Colors, Radius, Spacing} from '../utils/theme';

function SkeletonBox({
  width,
  height,
  style,
  animValue,
}: {
  width: number | string;
  height: number;
  style?: object;
  animValue: Animated.Value;
}) {
  const backgroundColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.shimmer, Colors.shimmerHighlight],
  });

  return (
    <Animated.View
      style={[{width, height, backgroundColor, borderRadius: Radius.sm}, style]}
    />
  );
}

export function ArticleCardSkeleton() {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: false,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);

  return (
    <View style={styles.card}>
      <SkeletonBox width="100%" height={180} animValue={anim} style={styles.image} />
      <View style={styles.body}>
        <SkeletonBox width="40%" height={12} animValue={anim} style={styles.tag} />
        <SkeletonBox width="100%" height={16} animValue={anim} style={styles.line} />
        <SkeletonBox width="85%" height={16} animValue={anim} style={styles.line} />
        <SkeletonBox width="60%" height={12} animValue={anim} style={styles.line} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  image: {
    borderRadius: 0,
  },
  body: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  tag: {
    marginBottom: Spacing.xs,
  },
  line: {
    marginTop: Spacing.xs,
  },
});
