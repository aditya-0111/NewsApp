import React, {useCallback} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
  StatusBar,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {useAppDispatch, useAppSelector} from '../hooks/redux';
import {toggleBookmark} from '../store/slices/newsSlice';
import {timeAgo, stripHtml, truncate} from '../utils/helpers';
import {Colors, Typography, Spacing, Radius} from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ArticleDetail'>;

export function ArticleDetailScreen({route, navigation}: Props) {
  const {article} = route.params;
  const dispatch = useAppDispatch();
  const bookmarks = useAppSelector(s => s.news.bookmarks);
  const isBookmarked = bookmarks.some(b => b.url === article.url);

  const cleanContent = stripHtml(article.content);
  const cleanDescription = stripHtml(article.description);

  const handleOpenLink = useCallback(async () => {
    try {
      const supported = await Linking.canOpenURL(article.url);
      if (supported) {
        await Linking.openURL(article.url);
      } else {
        Alert.alert('Error', 'Cannot open this URL.');
      }
    } catch {
      Alert.alert('Error', 'Failed to open the article link.');
    }
  }, [article.url]);

  const handleToggleBookmark = useCallback(() => {
    dispatch(toggleBookmark(article));
  }, [dispatch, article]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Hero Image */}
      <View style={styles.heroContainer}>
        {article.urlToImage ? (
          <Image
            source={{uri: article.urlToImage}}
            style={styles.heroImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.heroImage, styles.heroPlaceholder]}>
            <Text style={styles.heroEmoji}>📰</Text>
          </View>
        )}

        {/* Gradient overlay */}
        <View style={styles.heroOverlay} />

        {/* Back button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Go back">
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        {/* Bookmark button */}
        <TouchableOpacity
          style={styles.bookmarkButton}
          onPress={handleToggleBookmark}
          accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}>
          <Text style={styles.bookmarkIcon}>{isBookmarked ? '🔖' : '🏷️'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Source & time */}
        <View style={styles.meta}>
          <View style={styles.sourceTag}>
            <Text style={styles.sourceText}>
              {article.source?.name ?? 'Unknown Source'}
            </Text>
          </View>
          <Text style={styles.timeText}>{timeAgo(article.publishedAt)}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{article.title}</Text>

        {/* Author */}
        {!!article.author && (
          <Text style={styles.author}>
            By {truncate(article.author, 60)}
          </Text>
        )}

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        {!!cleanDescription && (
          <Text style={styles.description}>{cleanDescription}</Text>
        )}

        {/* Content */}
        {!!cleanContent && (
          <Text style={styles.content}>{cleanContent}</Text>
        )}

        {!cleanContent && !cleanDescription && (
          <Text style={styles.noContent}>
            No preview available. Read the full article below.
          </Text>
        )}

        {/* Read Full Article CTA */}
        <TouchableOpacity style={styles.ctaButton} onPress={handleOpenLink}>
          <Text style={styles.ctaText}>Read Full Article ↗</Text>
        </TouchableOpacity>

        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

const HERO_HEIGHT = 260;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  heroContainer: {
    height: HERO_HEIGHT,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: HERO_HEIGHT,
  },
  heroPlaceholder: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 64,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  backButton: {
    position: 'absolute',
    top: Spacing.xl,
    left: Spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#fff',
    fontWeight: Typography.bold,
  },
  bookmarkButton: {
    position: 'absolute',
    top: Spacing.xl,
    right: Spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkIcon: {
    fontSize: 20,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sourceTag: {
    backgroundColor: Colors.primary + '15',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  sourceText: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.primary,
  },
  timeText: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
  },
  title: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    lineHeight: 32,
    letterSpacing: -0.4,
    marginBottom: Spacing.sm,
  },
  author: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.lg,
  },
  description: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    lineHeight: 24,
    fontWeight: Typography.medium,
    marginBottom: Spacing.lg,
  },
  content: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    lineHeight: 26,
    marginBottom: Spacing.xl,
  },
  noContent: {
    fontSize: Typography.base,
    color: Colors.textTertiary,
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: Spacing.xl,
  },
  ctaButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: Radius.lg,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  ctaText: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.textOnDark,
    letterSpacing: 0.3,
  },
  bottomPad: {
    height: Spacing.xxxl,
  },
});
