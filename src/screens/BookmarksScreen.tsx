import React, {useCallback} from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList, Article} from '../types';
import {useAppDispatch, useAppSelector} from '../hooks/redux';
import {toggleBookmark} from '../store/slices/newsSlice';
import ArticleCard from '../components/ArticleCard';
import {EmptyState} from '../components/EmptyState';
import {Colors, Typography, Spacing} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Bookmarks'>;

export function BookmarksScreen({navigation}: Props) {
  const dispatch = useAppDispatch();
  const bookmarks = useAppSelector(s => s.news.bookmarks);
  const bookmarkUrls = new Set(bookmarks.map(b => b.url));

  const handlePress = useCallback(
    (article: Article) => {
      navigation.navigate('ArticleDetail', {article});
    },
    [navigation],
  );

  const handleToggleBookmark = useCallback(
    (article: Article) => {
      dispatch(toggleBookmark(article));
    },
    [dispatch],
  );

  const keyExtractor = useCallback((item: Article) => item.url, []);

  const renderItem = useCallback(
    ({item}: {item: Article}) => (
      <ArticleCard
        article={item}
        onPress={handlePress}
        isBookmarked={bookmarkUrls.has(item.url)}
        onBookmarkPress={handleToggleBookmark}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [handlePress, handleToggleBookmark, bookmarks],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
          accessibilityLabel="Go back">
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bookmarks</Text>
        <Text style={styles.count}>
          {bookmarks.length} {bookmarks.length === 1 ? 'article' : 'articles'}
        </Text>
      </View>

      {bookmarks.length === 0 ? (
        <EmptyState
          emoji="🔖"
          title="No bookmarks yet"
          subtitle="Tap the bookmark icon on any article to save it for later."
          actionLabel="Browse News"
          onAction={() => navigation.goBack()}
        />
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          removeClippedSubviews={true}
          maxToRenderPerBatch={8}
          windowSize={10}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.background,
  },
  backArrow: {
    fontSize: 24,
    color: Colors.textPrimary,
    fontWeight: Typography.bold,
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  count: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  listContent: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxxl,
  },
});
