import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Button, Card, Badge } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockUserTickets } from '../utils/mockData';

const TicketsScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const filterTickets = (tab) => {
    if (tab === 'upcoming') return mockUserTickets.filter((t) => t.status === 'active');
    if (tab === 'past') return mockUserTickets.filter((t) => t.status === 'completed');
    return [];
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      backgroundColor: colors.secondary,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    title: {
      ...typography.h4,
      color: colors.text,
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
    contentPadding: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    ticketCard: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      marginBottom: spacing.lg,
      ...shadows.md,
    },
    ticketImage: {
      width: '100%',
      height: 180,
    },
    ticketContent: {
      padding: spacing.lg,
    },
    eventTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
    },
    ticketType: {
      backgroundColor: colors.accent,
      color: '#fff',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      alignSelf: 'flex-start',
      marginBottom: spacing.md,
      ...typography.labelSmall,
    },
    eventMeta: {
      marginBottom: spacing.md,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    metaIcon: {
      fontSize: 16,
      marginRight: spacing.md,
      width: 20,
    },
    metaText: {
      ...typography.bodySmall,
      color: colors.text,
    },
    metaTextSecondary: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    actions: {
      flexDirection: 'row',
      gap: spacing.md,
      marginTop: spacing.lg,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: spacing.lg,
    },
    actionButton: {
      flex: 1,
    },
    qrSection: {
      marginTop: spacing.md,
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    showQRButton: {
      ...typography.labelMedium,
      color: colors.accent,
      padding: spacing.md,
      textAlign: 'center',
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: spacing.xl,
      paddingHorizontal: spacing.lg,
    },
    emptyIcon: {
      fontSize: 64,
      marginBottom: spacing.lg,
    },
    emptyText: {
      ...typography.bodyMedium,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
  });

  const currentTickets = filterTickets(selectedTab);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tickets</Text>
        <TouchableOpacity>
          <Text style={{ fontSize: 18 }}>📱</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        {['upcoming', 'past', 'cancelled'].map((tab) => (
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

      <ScrollView style={styles.contentPadding}>
        {currentTickets.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎟️</Text>
            <Text style={styles.emptyText}>No {selectedTab} tickets yet</Text>
            <Button title="Discover Events" variant="primary" onPress={() => navigation?.navigate('Discover')} />
          </View>
        ) : (
          currentTickets.map((ticket) => (
            <View key={ticket.id} style={styles.ticketCard}>
              <Image source={{ uri: ticket.eventImage }} style={styles.ticketImage} />
              <View style={styles.ticketContent}>
                <Text style={styles.eventTitle}>{ticket.eventTitle}</Text>
                <Text style={styles.ticketType}>{ticket.ticketType}</Text>

                <View style={styles.eventMeta}>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaIcon}>📅</Text>
                    <Text style={styles.metaText}>{ticket.eventDate}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaIcon}>⏰</Text>
                    <Text style={styles.metaText}>{ticket.eventTime}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaIcon}>📍</Text>
                    <Text style={styles.metaText}>{ticket.venue}</Text>
                  </View>
                </View>

                {ticket.status === 'active' && (
                  <View style={styles.qrSection}>
                    <TouchableOpacity>
                      <Text style={styles.showQRButton}>Show QR Code</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <View style={styles.actions}>
                  <View style={styles.actionButton}>
                    <Button title="Details" variant="outline" size="sm" onPress={() => {}} />
                  </View>
                  <View style={styles.actionButton}>
                    <Button title="Wallet" variant="secondary" size="sm" onPress={() => {}} />
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default TicketsScreen;
