import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Image, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Button, Card, Chip } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockEvents, mockCategories } from '../utils/mockData';

const { width } = Dimensions.get('window');

const DiscoverScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // list or map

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
    },
    headerTitle: {
      ...typography.h4,
      color: colors.text,
      marginBottom: spacing.md,
    },
    searchBar: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    searchInput: {
      flex: 1,
      ...typography.bodyMedium,
      color: colors.text,
    },
    filterButton: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
    },
    mapPlaceholder: {
      width: '100%',
      height: 300,
      backgroundColor: colors.secondary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    mapText: {
      ...typography.bodyMedium,
      color: colors.textSecondary,
    },
    viewToggle: {
      flexDirection: 'row',
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    toggleButton: {
      flex: 1,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.md,
      alignItems: 'center',
      backgroundColor: colors.secondary,
      borderWidth: 1,
      borderColor: colors.border,
    },
    toggleButtonActive: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    toggleText: {
      ...typography.labelMedium,
      color: colors.text,
    },
    toggleTextActive: {
      color: '#fff',
    },
    categoriesSection: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    categoriesTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
    },
    eventsList: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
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
      height: 180,
    },
    eventContent: {
      padding: spacing.lg,
    },
    eventTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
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
    distance: {
      ...typography.bodySmall,
      color: colors.accent,
      fontWeight: '600',
    },
  });

  const filteredEvents = selectedCategory
    ? mockEvents.filter((e) => e.category === selectedCategory)
    : mockEvents;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover Events</Text>
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <View style={styles.searchBar}>
            <Text style={{ marginRight: spacing.md }}>🔍</Text>
            <Text style={styles.searchInput}>Search events...</Text>
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={{ fontSize: 18 }}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView>
        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={{ fontSize: 48 }}>🗺️</Text>
          <Text style={styles.mapText}>Interactive Map View</Text>
          <Text style={{ ...typography.caption, color: colors.textSecondary, marginTop: spacing.md }}>
            Tap to view events near you
          </Text>
        </View>

        {/* View Toggle */}
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'map' && styles.toggleButtonActive]}
            onPress={() => setViewMode('map')}
          >
            <Text style={[styles.toggleText, viewMode === 'map' && styles.toggleTextActive]}>
              🗺️ Map
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'list' && styles.toggleButtonActive]}
            onPress={() => setViewMode('list')}
          >
            <Text style={[styles.toggleText, viewMode === 'list' && styles.toggleTextActive]}>
              📋 List
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories Filter */}
        <View style={styles.categoriesSection}>
          <Text style={styles.categoriesTitle}>Filter by Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Chip
              label="All Events"
              selected={selectedCategory === null}
              onPress={() => setSelectedCategory(null)}
            />
            {mockCategories.map((cat) => (
              <Chip
                key={cat.id}
                label={`${cat.icon} ${cat.name}`}
                selected={selectedCategory === cat.name}
                onPress={() => setSelectedCategory(cat.name)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Events List */}
        <View style={styles.eventsList}>
          {filteredEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() => navigation?.navigate('EventDetails', { event })}
              activeOpacity={0.8}
            >
              <Image source={{ uri: event.image }} style={styles.eventImage} />
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <View style={styles.eventMeta}>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaIcon}>📅</Text>
                    <Text style={styles.metaText}>{event.startDate}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaIcon}>⏰</Text>
                    <Text style={styles.metaText}>{event.startTime}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaIcon}>📍</Text>
                    <Text style={styles.metaText}>{event.location.venue}</Text>
                    <Text style={styles.distance}>{event.location.distance}km</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default DiscoverScreen;
