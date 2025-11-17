import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Badge, Rating, Chip } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockEvents, mockCategories, mockTopOrganizers } from '../utils/mockData';

const { width } = Dimensions.get('window');

const FeaturedCarousel = ({ events, onEventPress }) => {
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.xl,
    },
    carouselCard: {
      width: width - spacing.lg * 2,
      height: 280,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      marginRight: spacing.lg,
      ...shadows.lg,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'flex-end',
      padding: spacing.lg,
    },
    content: {
      zIndex: 2,
    },
    badge: {
      alignSelf: 'flex-start',
      marginBottom: spacing.md,
    },
    title: {
      ...typography.h4,
      color: '#fff',
      marginBottom: spacing.sm,
    },
    info: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      color: '#fff',
      fontSize: 12,
    },
    heart: {
      fontSize: 24,
      color: '#fff',
    },
    indicators: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: spacing.md,
    },
    indicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginHorizontal: 4,
      backgroundColor: '#ccc',
    },
    indicatorActive: {
      backgroundColor: colors.accent,
      width: 24,
    },
  });

  const featuredEvents = events.filter((e) => e.featured);

  return (
    <View style={styles.container}>
      <FlatList
        data={featuredEvents}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / (width - spacing.lg * 2));
          setActiveIndex(Math.min(index, featuredEvents.length - 1));
        }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.carouselCard}
            onPress={() => onEventPress(item)}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.overlay}>
              <View style={styles.content}>
                <Badge text="Featured" style={styles.badge} />
                <Text style={styles.title}>{item.title}</Text>
                <View style={styles.info}>
                  <Text style={styles.infoItem}>📅 {item.startDate}</Text>
                  <Text style={styles.infoItem}>📍 {item.location.distance}km away</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.infoItem}>⏰ {item.startTime}</Text>
                  <TouchableOpacity>
                    <Text style={styles.heart}>♡</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingLeft: spacing.lg }}
      />
      <View style={styles.indicators}>
        {featuredEvents.map((_, index) => (
          <View
            key={index}
            style={[styles.indicator, index === activeIndex && styles.indicatorActive]}
          />
        ))}
      </View>
    </View>
  );
};

const EventSection = ({ title, seeAllLink, data, renderItem, horizontal = true }) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    section: {
      marginBottom: spacing.xl,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.md,
    },
    title: {
      ...typography.h5,
      color: colors.text,
    },
    seeAll: {
      ...typography.labelMedium,
      color: colors.accent,
    },
  });

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {seeAllLink && <TouchableOpacity><Text style={styles.seeAll}>{seeAllLink}</Text></TouchableOpacity>}
      </View>
      {horizontal ? (
        <FlatList
          data={data}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingLeft: spacing.lg }}
        />
      ) : (
        data.map((item) => <View key={item.id}>{renderItem({ item })}</View>)
      )}
    </View>
  );
};

const EventCard = ({ item, onPress, size = 'md' }) => {
  const { colors } = useTheme();

  if (size === 'compact') {
    const styles = StyleSheet.create({
      card: {
        width: 140,
        marginRight: spacing.lg,
      },
      image: {
        width: '100%',
        height: 140,
        borderRadius: borderRadius.md,
      },
      title: {
        ...typography.bodySmall,
        color: colors.text,
        marginTop: spacing.sm,
        fontWeight: '600',
      },
      meta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.sm,
        fontSize: 11,
        color: colors.textSecondary,
      },
    });

    return (
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.meta}>
          <Text style={{ color: colors.textSecondary, fontSize: 11 }}>📅 {item.startDate}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: colors.textSecondary, fontSize: 11, marginRight: 4 }}>
              👥 {item.goingCount}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  const styles = StyleSheet.create({
    card: {
      width: '100%',
      marginHorizontal: spacing.lg,
      marginBottom: spacing.lg,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: borderRadius.lg,
    },
    content: {
      backgroundColor: colors.secondary,
      padding: spacing.md,
      borderBottomLeftRadius: borderRadius.lg,
      borderBottomRightRadius: borderRadius.lg,
      ...shadows.md,
    },
    title: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: spacing.sm,
      color: colors.textSecondary,
    },
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginBottom: spacing.sm }}>
          📅 {item.startDate} • ⏰ {item.startTime}
        </Text>
        <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginBottom: spacing.md }}>
          📍 {item.location.venue}
        </Text>
        <View style={styles.meta}>
          <Text style={{ fontSize: 12, color: colors.textSecondary }}>
            👥 {item.goingCount} going
          </Text>
          {item.ticketTypes[0].available > 0 ? (
            <Text style={{ fontSize: 12, color: '#27ae60', fontWeight: '600' }}>Available</Text>
          ) : (
            <Text style={{ fontSize: 12, color: '#e74c3c', fontWeight: '600' }}>Sold Out</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const OrganizerCard = ({ item, onPress }) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    card: {
      width: 140,
      marginRight: spacing.lg,
      alignItems: 'center',
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      marginBottom: spacing.md,
    },
    name: {
      ...typography.bodySmall,
      color: colors.text,
      fontWeight: '600',
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    followers: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    badge: {
      position: 'absolute',
      top: 0,
      right: 0,
      fontSize: 14,
    },
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={{ position: 'relative' }}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        {item.verified && <Text style={styles.badge}>✓</Text>}
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.followers}>{item.followers.toLocaleString()} followers</Text>
    </TouchableOpacity>
  );
};

export const HomeScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    headerSection: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.xl,
      backgroundColor: colors.secondary,
    },
    greeting: {
      ...typography.h3,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    subGreeting: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    headerActions: {
      flexDirection: 'row',
      marginTop: spacing.md,
    },
    headerButton: {
      marginRight: spacing.md,
      fontSize: 20,
    },
  });

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      scrollEventThrottle={16}
    >
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={styles.greeting}>{getGreeting()}, {user?.username || 'Guest'}</Text>
        <Text style={styles.subGreeting}>Discover your next amazing event</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={{ fontSize: 20 }}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={{ fontSize: 20 }}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured Carousel */}
      <FeaturedCarousel
        events={mockEvents}
        onEventPress={(event) => navigation?.navigate('EventDetails', { event })}
      />

      {/* Happening This Week */}
      <EventSection
        title="Happening This Week"
        seeAllLink="See All"
        data={mockEvents.slice(0, 3)}
        renderItem={({ item }) => (
          <EventCard
            item={item}
            size="compact"
            onPress={() => navigation?.navigate('EventDetails', { event: item })}
          />
        )}
      />

      {/* Popular Categories */}
      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.xl }}>
        <Text style={{ ...typography.h5, color: colors.text, marginBottom: spacing.md }}>
          Popular Categories
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {mockCategories.map((category) => (
            <Chip key={category.id} label={`${category.icon} ${category.name}`} />
          ))}
        </View>
      </View>

      {/* Recommended For You */}
      <EventSection
        title="Recommended For You"
        seeAllLink="View All"
        data={mockEvents.slice(0, 2)}
        horizontal={false}
        renderItem={({ item }) => (
          <EventCard
            item={item}
            onPress={() => navigation?.navigate('EventDetails', { event: item })}
          />
        )}
      />

      {/* Top Organizers */}
      <View style={{ marginBottom: spacing.xl }}>
        <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.md }}>
          <Text style={{ ...typography.h5, color: colors.text }}>Top Organizers</Text>
        </View>
        <FlatList
          data={mockTopOrganizers}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OrganizerCard item={item} onPress={() => {}} />
          )}
          contentContainerStyle={{ paddingLeft: spacing.lg }}
        />
      </View>

      <View style={{ height: spacing.xl }} />
    </ScrollView>
  );
};
