import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Button, Card, Badge } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockOrganizerDashboard } from '../utils/mockData';

const { width } = Dimensions.get('window');

const OrganizerDashboardScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [selectedTab, setSelectedTab] = useState('active');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      backgroundColor: colors.secondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerTitle: {
      ...typography.h4,
      color: colors.text,
    },
    modeSwitch: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
    },
    modeSwitchText: {
      ...typography.labelSmall,
      color: colors.accent,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: spacing.xl,
      justifyContent: 'space-between',
    },
    statCard: {
      width: (width - spacing.lg * 2 - spacing.md) / 2,
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      ...shadows.sm,
    },
    statValue: {
      ...typography.displaySmall,
      color: colors.accent,
      marginBottom: spacing.sm,
    },
    statLabel: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    quickActions: {
      flexDirection: 'row',
      gap: spacing.md,
      marginBottom: spacing.xl,
    },
    actionButton: {
      flex: 1,
    },
    sectionTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
      marginTop: spacing.lg,
    },
    tabBar: {
      flexDirection: 'row',
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.sm,
      marginBottom: spacing.lg,
      ...shadows.sm,
    },
    tab: {
      flex: 1,
      paddingVertical: spacing.md,
      alignItems: 'center',
      borderRadius: borderRadius.md,
      backgroundColor: 'transparent',
    },
    tabActive: {
      backgroundColor: colors.accent,
    },
    tabText: {
      ...typography.labelMedium,
      color: colors.textSecondary,
    },
    tabTextActive: {
      color: '#fff',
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
      height: 140,
    },
    eventContent: {
      padding: spacing.lg,
    },
    eventTitle: {
      ...typography.labelLarge,
      color: colors.text,
      marginBottom: spacing.md,
    },
    progressBar: {
      height: 8,
      backgroundColor: colors.primary,
      borderRadius: 4,
      overflow: 'hidden',
      marginBottom: spacing.md,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.accent,
    },
    eventStats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    eventStat: {
      flex: 1,
    },
    statName: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    statValue: {
      ...typography.labelLarge,
      color: colors.text,
    },
    eventRevenue: {
      ...typography.h5,
      color: colors.accent,
      marginBottom: spacing.md,
    },
    activityFeed: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      ...shadows.sm,
    },
    activityItem: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      flexDirection: 'row',
      alignItems: 'center',
    },
    activityItemLast: {
      borderBottomWidth: 0,
    },
    activityIcon: {
      fontSize: 24,
      marginRight: spacing.md,
    },
    activityContent: {
      flex: 1,
    },
    activityMessage: {
      ...typography.bodySmall,
      color: colors.text,
    },
    activityTime: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
  });

  const tabs = selectedTab === 'active' ? mockOrganizerDashboard.events : [];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Organizer Dashboard</Text>
        <TouchableOpacity style={styles.modeSwitch}>
          <Text style={styles.modeSwitchText}>Switch Mode</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Stats Overview */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{mockOrganizerDashboard.totalEvents}</Text>
            <Text style={styles.statLabel}>Total Events</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{mockOrganizerDashboard.totalTicketsSold}</Text>
            <Text style={styles.statLabel}>Tickets Sold</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>${mockOrganizerDashboard.revenueThisMonth}</Text>
            <Text style={styles.statLabel}>Revenue</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{mockOrganizerDashboard.upcomingEventCountdown}</Text>
            <Text style={styles.statLabel}>Until Next</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <View style={styles.actionButton}>
            <Button title="➕ Create Event" variant="primary" onPress={() => {}} />
          </View>
          <View style={styles.actionButton}>
            <Button title="📱 Scan Tickets" variant="secondary" onPress={() => navigation?.navigate('Scanner')} />
          </View>
        </View>

        {/* Events Section */}
        <Text style={styles.sectionTitle}>Events</Text>
        <View style={styles.tabBar}>
          {['active', 'draft', 'past'].map((tab) => (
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

        {/* Events List */}
        {mockOrganizerDashboard.events.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <Image source={{ uri: event.image }} style={styles.eventImage} />
            <View style={styles.eventContent}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginBottom: spacing.md }}>
                📅 {event.date}
              </Text>

              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(event.ticketsSold / event.ticketsTotal) * 100}%` },
                  ]}
                />
              </View>

              <View style={styles.eventStats}>
                <View style={styles.eventStat}>
                  <Text style={styles.statName}>Sold</Text>
                  <Text style={styles.statValue}>
                    {event.ticketsSold}/{event.ticketsTotal}
                  </Text>
                </View>
              </View>

              <Text style={styles.eventRevenue}>${event.revenue.toLocaleString()}</Text>

              <View style={{ flexDirection: 'row', gap: spacing.md }}>
                <TouchableOpacity style={{ flex: 1 }}>
                  <Button title="Edit" variant="secondary" size="sm" onPress={() => {}} />
                </TouchableOpacity>
                <TouchableOpacity style={{ flex: 1 }}>
                  <Button title="Analytics" variant="outline" size="sm" onPress={() => {}} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityFeed}>
          {mockOrganizerDashboard.recentActivity.map((activity, idx) => (
            <View
              key={activity.id}
              style={[styles.activityItem, idx === mockOrganizerDashboard.recentActivity.length - 1 && styles.activityItemLast]}
            >
              <Text style={styles.activityIcon}>
                {activity.type === 'ticket_sale' ? '🎟️' : '⭐'}
              </Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityMessage}>{activity.message}</Text>
                <Text style={styles.activityTime}>{activity.timestamp}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </View>
  );
};

export default OrganizerDashboardScreen;
