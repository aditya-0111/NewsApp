import React, {memo} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Article} from '../types';
import {timeAgo, truncate} from '../utils/helpers';
import {Colors, Typography, Spacing, Radius} from '../utils/theme';

const {width} = Dimensions.get('window');
const CARD_IMAGE_HEIGHT = 190;

interface Props {
  article: Article;
  onPress: (article: Article) => void;
  isBookmarked: boolean;
  onBookmarkPress: (article: Article) => void;
}

function ArticleCard({article, onPress, isBookmarked, onBookmarkPress}: Props) {
  const sourceName = article.source?.name ?? 'Unknown';
  const title = truncate(article.title, 90);
  const description = truncate(article.description, 110);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.88}
      onPress={() => onPress(article)}>
      {/* Thumbnail */}
      {article.urlToImage ? (
        <Image
          source={{uri: article.urlToImage}}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Text style={styles.placeholderEmoji}>📰</Text>
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        {/* Source tag */}
        <View style={styles.row}>
          <View style={styles.sourceTag}>
            <Text style={styles.sourceText} numberOfLines={1}>
              {sourceName}
            </Text>
          </View>
          <Text style={styles.timeText}>{timeAgo(article.publishedAt)}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={3}>
          {title}
        </Text>

        {/* Description */}
        {!!description && (
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          {article.author ? (
            <Text style={styles.author} numberOfLines={1}>
              {truncate(article.author, 30)}
            </Text>
          ) : (
            <View />
          )}

          <TouchableOpacity
            onPress={() => onBookmarkPress(article)}
            hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
            accessibilityLabel={
              isBookmarked ? 'Remove bookmark' : 'Add bookmark'
            }>
            <Text style={styles.bookmarkIcon}>
              {isBookmarked ? '🔖' : '🏷️'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: CARD_IMAGE_HEIGHT,
  },
  imagePlaceholder: {
    backgroundColor: Colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderEmoji: {
    fontSize: 48,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sourceTag: {
    backgroundColor: Colors.primary + '12',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    maxWidth: width * 0.45,
  },
  sourceText: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.primary,
    letterSpacing: 0.3,
  },
  timeText: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
  },
  title: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    lineHeight: Typography.lineHeightMd,
    letterSpacing: -0.2,
  },
  description: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    lineHeight: Typography.lineHeightBase,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  author: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    flex: 1,
    marginRight: Spacing.sm,
  },
  bookmarkIcon: {
    fontSize: 18,
  },
});

// Memoize to avoid re-renders when other items change
export default memo(ArticleCard, (prev, next) => {
  return (
    prev.article.url === next.article.url &&
    prev.isBookmarked === next.isBookmarked
  );
});
