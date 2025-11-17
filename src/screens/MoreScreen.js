import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Card, Divider, Button } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';

const MoreScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { signOut } = useAuth();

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
    title: {
      ...typography.h4,
      color: colors.text,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    section: {
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
    },
    card: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      ...shadows.sm,
    },
    item: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    itemLast: {
      borderBottomWidth: 0,
    },
    itemLabel: {
      ...typography.bodyMedium,
      color: colors.text,
    },
    itemIcon: {
      fontSize: 20,
    },
    logoutButton: {
      marginBottom: spacing.xl,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>More</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item} onPress={() => navigation?.navigate('Profile')}>
              <Text style={styles.itemLabel}>My Profile</Text>
              <Text style={styles.itemIcon}>👤</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item} onPress={() => navigation?.navigate('Settings')}>
              <Text style={styles.itemLabel}>Settings</Text>
              <Text style={styles.itemIcon}>⚙️</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Saved Events</Text>
              <Text style={styles.itemIcon}>❤️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Events Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Events</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>My Events</Text>
              <Text style={styles.itemIcon}>📅</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Event History</Text>
              <Text style={styles.itemIcon}>📜</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Reviews</Text>
              <Text style={styles.itemIcon}>⭐</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Help Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Help Center</Text>
              <Text style={styles.itemIcon}>❓</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Contact Us</Text>
              <Text style={styles.itemIcon}>📧</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Report Bug</Text>
              <Text style={styles.itemIcon}>🐛</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>About EKICK</Text>
              <Text style={styles.itemIcon}>ℹ️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Invitations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Social</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Invite Friends</Text>
              <Text style={styles.itemIcon}>👋</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Follow on Social</Text>
              <Text style={styles.itemIcon}>📱</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Share App</Text>
              <Text style={styles.itemIcon}>🔗</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout */}
        <View style={styles.logoutButton}>
          <Button
            title="Sign Out"
            variant="outline"
            onPress={() => {
              signOut();
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default MoreScreen;
