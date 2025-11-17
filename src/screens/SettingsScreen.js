import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useTheme, THEMES, ACCENT_COLORS } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Card, Divider, Button } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';

const SettingsScreen = ({ navigation }) => {
  const { colors, theme, toggleTheme, accentColor, updateAccentColor, isDark } = useTheme();
  const { mode, switchMode } = useAuth();
  const [showAccentPicker, setShowAccentPicker] = useState(false);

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
    itemDescription: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      marginTop: spacing.sm,
    },
    colorPicker: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      flexWrap: 'wrap',
    },
    colorOption: {
      width: '23%',
      aspectRatio: 1,
      borderRadius: borderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.md,
      borderWidth: 3,
      borderColor: 'transparent',
      ...shadows.md,
    },
    colorOptionSelected: {
      borderColor: colors.accent,
    },
    checkmark: {
      color: '#fff',
      fontSize: 20,
      fontWeight: 'bold',
    },
    modeToggle: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.xl,
      ...shadows.sm,
    },
    modeToggleContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    modeLabel: {
      ...typography.labelLarge,
      color: colors.text,
    },
    modeDescription: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    modeSwitch: {
      marginTop: spacing.md,
    },
    linkButton: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      marginVertical: spacing.sm,
    },
    linkText: {
      ...typography.labelMedium,
      color: colors.accent,
    },
    dangerText: {
      ...typography.labelMedium,
      color: '#e74c3c',
    },
    versionText: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: spacing.lg,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings & Preferences</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>

          {/* Theme Toggle */}
          <View style={styles.card}>
            <View style={styles.item}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemLabel}>Dark Theme</Text>
                <Text style={styles.itemDescription}>Switch between dark and light mode</Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#ccc', true: colors.accent }}
                thumbColor={isDark ? colors.accent : '#f0f0f0'}
              />
            </View>

            {/* Accent Color Picker */}
            <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}>
              <Text style={styles.itemLabel}>Accent Color</Text>
              <Text style={[styles.itemDescription, { marginTop: spacing.sm }]}>
                Choose your preferred accent color
              </Text>
            </View>

            <View style={styles.colorPicker}>
              {Object.entries(ACCENT_COLORS).map(([key, color]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color },
                    accentColor === color && styles.colorOptionSelected,
                  ]}
                  onPress={() => updateAccentColor(color)}
                  activeOpacity={0.7}
                >
                  {accentColor === color && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>

            <View style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Font Size</Text>
              <Text style={styles.itemDescription}>Medium</Text>
            </View>
          </View>
        </View>

        {/* Mode Switching */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mode</Text>
          <View style={styles.modeToggle}>
            <View style={styles.modeToggleContent}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modeLabel}>
                  {mode === 'user' ? '👤 User Mode' : '🎭 Organizer Mode'}
                </Text>
                <Text style={styles.modeDescription}>
                  {mode === 'user'
                    ? 'Discover and attend events'
                    : 'Create events and manage ticket sales'}
                </Text>
              </View>
            </View>
            <Button
              title={mode === 'user' ? 'Switch to Organizer' : 'Switch to User'}
              variant="outline"
              size="sm"
              onPress={() => switchMode(mode === 'user' ? 'organizer' : 'user')}
            />
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Edit Profile</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Change Password</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Email Preferences</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Connected Accounts</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.card}>
            <View style={styles.item}>
              <Text style={styles.itemLabel}>Push Notifications</Text>
              <Switch value={true} onValueChange={() => {}} trackColor={{ false: '#ccc', true: colors.accent }} />
            </View>
            <Divider />
            <View style={styles.item}>
              <Text style={styles.itemLabel}>Event Reminders</Text>
              <Switch value={true} onValueChange={() => {}} trackColor={{ false: '#ccc', true: colors.accent }} />
            </View>
            <Divider />
            <View style={styles.item}>
              <Text style={styles.itemLabel}>New Messages</Text>
              <Switch value={true} onValueChange={() => {}} trackColor={{ false: '#ccc', true: colors.accent }} />
            </View>
            <Divider />
            <View style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Promotional</Text>
              <Switch value={false} onValueChange={() => {}} trackColor={{ false: '#ccc', true: colors.accent }} />
            </View>
          </View>
        </View>

        {/* Privacy & Security */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Profile Visibility</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Show Attendance</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Location Sharing</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Two-Factor Authentication</Text>
              <Switch value={false} onValueChange={() => {}} trackColor={{ false: '#ccc', true: colors.accent }} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Help Center</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Contact Support</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemLabel}>Report a Problem</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Rate App</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App</Text>
          <View style={styles.card}>
            <View style={[styles.item, styles.itemLast]}>
              <Text style={styles.itemLabel}>Version</Text>
              <Text style={styles.itemDescription}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <View style={styles.card}>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.dangerText}>Delete Account</Text>
              <Text style={{ fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.versionText}>EKICK v1.0.0</Text>
        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
