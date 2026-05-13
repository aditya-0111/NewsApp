import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors, Typography, Spacing} from '../utils/theme';

export function OfflineBanner() {
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>📡  No internet connection — showing cached content</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: Colors.warning,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  text: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: '#fff',
    textAlign: 'center',
  },
});
