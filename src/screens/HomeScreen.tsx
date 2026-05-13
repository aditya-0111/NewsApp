import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList, Article} from '../types';
import {useAppDispatch, useAppSelector} from '../hooks/redux';
import {
  fetchArticles,
  fetchMoreArticles,
  toggleBookmark,
  setSearchQuery,
} from '../store/slices/newsSlice';
import {useDebounce} from '../hooks/useDebounce';
import {useAppLifecycle} from '../hooks/useAppLifecycle';
import {useNetworkStatus} from '../hooks/useNetworkStatus';
import ArticleCard from '../components/ArticleCard';
import {ArticleCardSkeleton} from '../components/ArticleCardSkeleton';
import {SearchBar} from '../components/SearchBar';
import {EmptyState} from '../components/EmptyState';
import {OfflineBanner} from '../components/OfflineBanner';
import {Colors, Spacing, Typography} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const SKELETONS = Array.from({length: 5}, (_, i) => String(i));

export function HomeScreen({navigation}: Props) {
  const dispatch = useAppDispatch();

  // Mount global hooks once at the app root proxy (Home is the root after Splash)
  useNetworkStatus();
  useAppLifecycle();

  const {
    articles,
    bookmarks,
    searchQuery,
    currentPage,
    totalResults,
    isLoading,
    isLoadingMore,
    error,
    isOffline,
  } = useAppSelector(s => s.news);

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debouncedQuery = useDebounce(localQuery, 500);
  const bookmarkUrls = useRef<Set<string>>(new Set());

  // Keep bookmark url set in sync for O(1) lookup
  useEffect(() => {
    bookmarkUrls.current = new Set(bookmarks.map(b => b.url));
  }, [bookmarks]);

  // Trigger fetch when debounced query changes
  useEffect(() => {
    dispatch(setSearchQuery(debouncedQuery));
    dispatch(fetchArticles(debouncedQuery));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchArticles(debouncedQuery));
  }, [dispatch, debouncedQuery]);

  const handleLoadMore = useCallback(() => {
    if (isLoadingMore || isLoading) return;
    const hasMore = articles.length < totalResults;
    if (!hasMore) return;
    dispatch(fetchMoreArticles({query: debouncedQuery, page: currentPage + 1}));
  }, [
    dispatch,
    isLoadingMore,
    isLoading,
    articles.length,
    totalResults,
    debouncedQuery,
    currentPage,
  ]);

  const handleArticlePress = useCallback(
    (article: Article) => {
      navigation.navigate('ArticleDetail', {article});
    },
    [navigation],
  );

  const handleBookmarkPress = useCallback(
    (article: Article) => {
      dispatch(toggleBookmark(article));
    },
    [dispatch],
  );

  const handleClearSearch = useCallback(() => {
    setLocalQuery('');
  }, []);

  // ─── Render helpers ────────────────────────────────────────────────────

  const renderItem = useCallback(
    ({item}: {item: Article}) => (
      <ArticleCard
        article={item}
        onPress={handleArticlePress}
        isBookmarked={bookmarkUrls.current.has(item.url)}
        onBookmarkPress={handleBookmarkPress}
      />
    ),
    [handleArticlePress, handleBookmarkPress],
  );

  const keyExtractor = useCallback((item: Article) => item.url, []);

  const renderFooter = useCallback(() => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={Colors.primary} />
        <Text style={styles.footerText}>Loading more…</Text>
      </View>
    );
  }, [isLoadingMore]);

  const renderSkeletons = () => (
    <>
      {SKELETONS.map(key => (
        <ArticleCardSkeleton key={key} />
      ))}
    </>
  );

  const renderContent = () => {
    if (isLoading && articles.length === 0) {
      return <View style={styles.skeletonContainer}>{renderSkeletons()}</View>;
    }

    if (error && articles.length === 0) {
      return (
        <EmptyState
          emoji="⚠️"
          title="Something went wrong"
          subtitle={error}
          actionLabel="Try Again"
          onAction={handleRefresh}
        />
      );
    }

    if (!isLoading && articles.length === 0) {
      return (
        <EmptyState
          emoji="🔍"
          title="No results found"
          subtitle={`We couldn't find anything for "${debouncedQuery}"`}
          actionLabel="Clear Search"
          onAction={handleClearSearch}
        />
      );
    }

    return (
      <FlatList
        data={articles}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={isLoading && articles.length > 0}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        // Performance optimisations
        removeClippedSubviews={true}
        maxToRenderPerBatch={8}
        windowSize={10}
        initialNumToRender={6}
        updateCellsBatchingPeriod={50}
      />
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good day 👋</Text>
            <Text style={styles.headerTitle}>Top Headlines</Text>
          </View>
          <TouchableOpacity
            style={styles.bookmarkBtn}
            onPress={() => navigation.navigate('Bookmarks')}
            accessibilityLabel="View bookmarks">
            <Text style={styles.bookmarkBtnText}>🔖</Text>
            {bookmarks.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {bookmarks.length > 9 ? '9+' : bookmarks.length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchWrapper}>
          <SearchBar
            value={localQuery}
            onChangeText={setLocalQuery}
            onClear={handleClearSearch}
          />
        </View>

        {/* Results count */}
        {!isLoading && articles.length > 0 && (
          <Text style={styles.resultCount}>
            {totalResults.toLocaleString()} articles
            {debouncedQuery ? ` for "${debouncedQuery}"` : ''}
          </Text>
        )}
      </View>

      {/* Offline banner */}
      {isOffline && <OfflineBanner />}

      {/* Content */}
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.background,
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  bookmarkBtn: {
    width: 44,
    height: 44,
    backgroundColor: Colors.surface,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  bookmarkBtnText: {
    fontSize: 20,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: Colors.accent,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: Typography.bold,
    color: '#fff',
  },
  searchWrapper: {
    marginBottom: Spacing.sm,
  },
  resultCount: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
    marginLeft: 4,
  },
  listContent: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  skeletonContainer: {
    paddingTop: Spacing.md,
  },
  footerLoader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.sm,
  },
  footerText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
});
