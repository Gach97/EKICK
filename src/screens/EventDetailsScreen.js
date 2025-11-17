import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Animated,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Button, Card, Rating, Badge, Chip } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockEvents, mockForumThreads, mockUploadedMedia } from '../utils/mockData';

const { width } = Dimensions.get('window');

const EventDetailsScreen = ({ route, navigation }) => {
  const { colors } = useTheme();
  const event = route?.params?.event || mockEvents[0];
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');
  const scrollY = new Animated.Value(0);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    heroImage: {
      width: '100%',
      height: 300,
    },
    header: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      zIndex: 10,
    },
    headerButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: 'rgba(255,255,255,0.9)',
      justifyContent: 'center',
      alignItems: 'center',
      ...shadows.md,
    },
    organiserOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
    },
    organiserAvatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: spacing.md,
    },
    organiserInfo: {
      flex: 1,
    },
    organiserName: {
      ...typography.labelLarge,
      color: '#fff',
    },
    organiserVerified: {
      color: '#fff',
      fontSize: 12,
      marginTop: 2,
    },
    quickActionBar: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.secondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    quickActionButton: {
      flex: 1,
      paddingVertical: spacing.md,
      marginHorizontal: spacing.sm,
      borderRadius: borderRadius.md,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    quickActionText: {
      ...typography.labelMedium,
      color: '#fff',
      marginTop: spacing.xs,
    },
    tabBar: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.lg,
      backgroundColor: colors.secondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    tab: {
      paddingVertical: spacing.md,
      marginRight: spacing.lg,
      borderBottomWidth: 2,
      borderBottomColor: 'transparent',
    },
    tabActive: {
      borderBottomColor: colors.accent,
    },
    tabText: {
      ...typography.labelMedium,
      color: colors.textSecondary,
    },
    tabTextActive: {
      color: colors.accent,
    },
    contentSection: {
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
      marginTop: spacing.lg,
    },
    eventTitle: {
      ...typography.h3,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    category: {
      ...typography.labelMedium,
      color: colors.accent,
      marginBottom: spacing.md,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
      paddingVertical: spacing.sm,
    },
    infoIcon: {
      fontSize: 18,
      marginRight: spacing.md,
      width: 24,
    },
    infoText: {
      ...typography.bodySmall,
      color: colors.text,
      flex: 1,
    },
    infoLink: {
      ...typography.bodySmall,
      color: colors.accent,
      fontWeight: '600',
    },
    ticketCard: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      ...shadows.sm,
    },
    ticketType: {
      ...typography.labelLarge,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    ticketPrice: {
      ...typography.h4,
      color: colors.accent,
    },
    ticketAvailability: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      marginTop: spacing.sm,
    },
    descriptionText: {
      ...typography.bodyMedium,
      color: colors.text,
      lineHeight: 24,
      marginBottom: spacing.md,
    },
    expandButton: {
      ...typography.labelMedium,
      color: colors.accent,
      marginTop: spacing.md,
    },
    mediaGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: spacing.lg,
    },
    mediaItem: {
      width: '48%',
      height: 150,
      borderRadius: borderRadius.md,
      marginRight: '4%',
      marginBottom: spacing.md,
      overflow: 'hidden',
    },
    reviewCard: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      ...shadows.sm,
    },
    reviewHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    reviewAvatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: spacing.md,
    },
    reviewAuthor: {
      ...typography.labelLarge,
      color: colors.text,
    },
    reviewDate: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: 2,
    },
    reviewText: {
      ...typography.bodySmall,
      color: colors.text,
      marginBottom: spacing.md,
    },
    commentPreview: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      padding: spacing.md,
      marginBottom: spacing.md,
    },
    commentCount: {
      ...typography.labelMedium,
      color: colors.accent,
    },
    bottomBar: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      backgroundColor: colors.secondary,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView scrollEventThrottle={16} onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}>
        {/* Hero Image */}
        <View style={{ position: 'relative' }}>
          <Image source={{ uri: event.image }} style={styles.heroImage} />
          <View style={styles.header}>
            <TouchableOpacity style={styles.headerButton} onPress={() => navigation?.goBack()}>
              <Text style={{ fontSize: 20 }}>←</Text>
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', gap: spacing.md }}>
              <TouchableOpacity style={styles.headerButton}>
                <Text style={{ fontSize: 18 }}>↗</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton} onPress={() => setIsFavorite(!isFavorite)}>
                <Text style={{ fontSize: 18 }}>{isFavorite ? '♥' : '♡'}</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.organiserOverlay}>
            <Image source={{ uri: event.organizer.avatar }} style={styles.organiserAvatar} />
            <View style={styles.organiserInfo}>
              <Text style={styles.organiserName}>{event.organizer.name}</Text>
              {event.organizer.verified && <Text style={styles.organiserVerified}>✓ Verified</Text>}
            </View>
          </View>
        </View>

        {/* Quick Action Bar */}
        <View style={styles.quickActionBar}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={{ fontSize: 18 }}>📷</Text>
            <Text style={styles.quickActionText}>Media</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={{ fontSize: 18 }}>💬</Text>
            <Text style={styles.quickActionText}>Forum</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Text style={{ fontSize: 18 }}>⭐</Text>
            <Text style={styles.quickActionText}>Reviews</Text>
          </TouchableOpacity>
        </View>

        {/* Event Header */}
        <View style={styles.contentSection}>
          <Text style={styles.category}>{event.category}</Text>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📅</Text>
            <Text style={styles.infoText}>
              {event.startDate} at {event.startTime}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.infoText}>{event.location.venue}</Text>
              <Text style={styles.infoLink}>Get Directions</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>👥</Text>
            <Text style={styles.infoText}>
              {event.interestedCount.toLocaleString()} interested, {event.goingCount.toLocaleString()} going
            </Text>
          </View>
        </View>

        {/* Tickets Section */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>Get Tickets</Text>
          {event.ticketTypes.map((ticket) => (
            <View key={ticket.id} style={styles.ticketCard}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View>
                  <Text style={styles.ticketType}>{ticket.name}</Text>
                  <Text style={styles.ticketPrice}>${ticket.price}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.ticketAvailability}>
                    {ticket.available > 0 ? `${ticket.available} left` : 'Sold Out'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
          <Button title="Get Tickets" onPress={() => {}} />
        </View>

        {/* About Section */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.descriptionText}>{event.description}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md }}>
            {event.tags.map((tag, idx) => (
              <Chip key={idx} label={tag} variant="outlined" />
            ))}
          </View>
        </View>

        {/* Media Gallery */}
        {event.galleryImages.length > 0 && (
          <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>Media Gallery</Text>
            <View style={styles.mediaGrid}>
              {event.galleryImages.map((image, idx) => (
                <TouchableOpacity key={idx} style={styles.mediaItem}>
                  <Image source={{ uri: image }} style={{ width: '100%', height: '100%' }} />
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.mediaItem}>
                <View
                  style={{
                    flex: 1,
                    backgroundColor: colors.secondary,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 32 }}>+</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Organizer Info */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>Organizer</Text>
          <Card style={{ padding: spacing.lg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg }}>
              <Image source={{ uri: event.organizer.avatar }} style={{ width: 60, height: 60, borderRadius: 30, marginRight: spacing.lg }} />
              <View style={{ flex: 1 }}>
                <Text style={{ ...typography.labelLarge, color: colors.text }}>
                  {event.organizer.name}
                </Text>
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.xs }}>
                  {event.organizer.followers.toLocaleString()} followers
                </Text>
              </View>
            </View>
            <Button title="Follow" variant="outline" size="sm" onPress={() => {}} />
          </Card>
        </View>

        {/* Reviews */}
        <View style={styles.contentSection}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
            <Text style={styles.sectionTitle}>Reviews</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg }}>
            <Rating rating={event.rating} size="lg" />
            <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginLeft: spacing.md }}>
              ({event.reviewCount} reviews)
            </Text>
          </View>
          {event.reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image source={{ uri: review.avatar }} style={styles.reviewAvatar} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewAuthor}>{review.author}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
              </View>
              <Rating rating={review.rating} size="md" style={{ marginBottom: spacing.md }} />
              <Text style={styles.reviewText}>{review.text}</Text>
              <Text style={{ ...typography.caption, color: colors.textSecondary }}>👍 {review.helpful} found helpful</Text>
            </View>
          ))}
          <Button title="See All Reviews" variant="outline" onPress={() => {}} />
        </View>

        {/* Discussion Preview */}
        <View style={styles.contentSection}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
            <Text style={styles.sectionTitle}>Discussion</Text>
          </View>
          {mockForumThreads.slice(0, 2).map((thread) => (
            <View key={thread.id} style={styles.commentPreview}>
              <Text style={{ ...typography.labelMedium, color: colors.text, marginBottom: spacing.sm }}>
                {thread.title}
              </Text>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginBottom: spacing.md }}>
                {thread.content}
              </Text>
              <Text style={styles.commentCount}>💬 {thread.replyCount} replies</Text>
            </View>
          ))}
          <Button title="Join Discussion" variant="outline" onPress={() => {}} />
        </View>

        <View style={{ height: spacing.xl }} />
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <Button title="Get Tickets" onPress={() => {}} />
      </View>
    </View>
  );
};

export default EventDetailsScreen;
