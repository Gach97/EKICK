import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Button, Card } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockUserProfile, mockEvents } from '../utils/mockData';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState('events');

  const profile = user ? { ...mockUserProfile, username: user.username } : mockUserProfile;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    coverPhoto: {
      width: '100%',
      height: 150,
      backgroundColor: colors.secondary,
    },
    profileSection: {
      backgroundColor: colors.secondary,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.lg,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginTop: -50,
      borderWidth: 4,
      borderColor: colors.secondary,
      marginBottom: spacing.md,
      ...shadows.lg,
    },
    username: {
      ...typography.h4,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    bio: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    stats: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      width: '100%',
      marginBottom: spacing.lg,
      paddingBottom: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    stat: {
      alignItems: 'center',
    },
    statNumber: {
      ...typography.h4,
      color: colors.accent,
    },
    statLabel: {
      ...typography.labelSmall,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    buttons: {
      flexDirection: 'row',
      gap: spacing.md,
      width: '100%',
    },
    button: {
      flex: 1,
    },
    tabBar: {
      flexDirection: 'row',
      backgroundColor: colors.secondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingHorizontal: spacing.lg,
    },
    tab: {
      paddingVertical: spacing.md,
      marginRight: spacing.lg,
      borderBottomWidth: 2,
      borderBottomColor: 'transparent',
      flex: 1,
      alignItems: 'center',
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
    content: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    gridItem: {
      width: (width - spacing.lg * 2 - spacing.md) / 2,
      height: 180,
      marginRight: spacing.md,
      marginBottom: spacing.md,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      backgroundColor: colors.secondary,
      ...shadows.sm,
    },
    gridImage: {
      width: '100%',
      height: '100%',
    },
    eventCard: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      marginBottom: spacing.lg,
      ...shadows.sm,
    },
    eventImage: {
      width: '100%',
      height: 120,
    },
    eventContent: {
      padding: spacing.md,
    },
    eventTitle: {
      ...typography.labelLarge,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    eventMeta: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
  });

  const renderGridItem = (events) => {
    const itemWidth = (width - spacing.lg * 2 - spacing.md) / 2;
    return (
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {events.slice(0, 4).map((event, idx) => (
          <View key={idx} style={styles.gridItem}>
            <Image source={{ uri: event.image }} style={styles.gridImage} />
          </View>
        ))}
      </View>
    );
  };

  const renderContent = () => {
    switch (selectedTab) {
      case 'events':
        return (
          <View>
            {mockEvents.slice(0, 2).map((event) => (
              <TouchableOpacity key={event.id} style={styles.eventCard} onPress={() => navigation?.navigate('EventDetails', { event })}>
                <Image source={{ uri: event.image }} style={styles.eventImage} />
                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventMeta}>{event.startDate} • {event.goingCount} going</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'favorites':
        return renderGridItem(mockEvents);
      case 'media':
        return renderGridItem(mockEvents);
      case 'reviews':
        return (
          <View>
            <Card style={{ padding: spacing.lg }}>
              <Text style={{ ...typography.labelLarge, color: colors.text, marginBottom: spacing.md }}>
                5 ⭐ Sunset Electronic Music Festival
              </Text>
              <Text style={{ ...typography.bodySmall, color: colors.text, marginBottom: spacing.md }}>
                Amazing event! The energy was incredible and the DJs were world-class.
              </Text>
              <Text style={{ ...typography.caption, color: colors.textSecondary }}>Posted Jan 10, 2025</Text>
            </Card>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Cover Photo */}
        <View style={styles.coverPhoto} />

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <Image source={{ uri: profile.avatar }} style={styles.avatar} />
          <Text style={styles.username}>@{profile.username}</Text>
          <Text style={styles.bio}>{profile.bio}</Text>

          <View style={styles.stats}>
            <TouchableOpacity style={styles.stat}>
              <Text style={styles.statNumber}>{profile.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.stat}>
              <Text style={styles.statNumber}>{profile.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{profile.eventsAttended}</Text>
              <Text style={styles.statLabel}>Events</Text>
            </View>
          </View>

          <View style={styles.buttons}>
            <View style={styles.button}>
              <Button title="Edit Profile" variant="primary" onPress={() => {}} />
            </View>
            <View style={styles.button}>
              <Button title="Settings" variant="outline" onPress={() => navigation?.navigate('Settings')} />
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          {['events', 'favorites', 'media', 'reviews'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.tabActive]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <View style={styles.content}>{renderContent()}</View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
