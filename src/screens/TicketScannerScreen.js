import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  FlatList,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Button, Card } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';

const { width, height } = Dimensions.get('window');

const scannerHeight = 300;

const TicketScannerScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [scans, setScans] = useState([
    {
      id: '1',
      name: 'John Smith',
      ticketType: 'VIP',
      status: 'valid',
      time: '14:32',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      ticketType: 'General',
      status: 'valid',
      time: '14:28',
    },
  ]);
  const [showResult, setShowResult] = useState(false);
  const [resultStatus, setResultStatus] = useState('valid'); // valid, already_scanned, invalid
  const [resultData, setResultData] = useState(null);
  const scaleAnim = new Animated.Value(1);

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
    },
    scannerContainer: {
      backgroundColor: '#000',
      height: scannerHeight,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    },
    scannerFrame: {
      width: 250,
      height: 250,
      borderWidth: 2,
      borderColor: colors.accent,
      borderRadius: borderRadius.md,
      position: 'relative',
    },
    corner: {
      width: 30,
      height: 30,
      position: 'absolute',
      borderColor: colors.accent,
      borderWidth: 2,
    },
    cornerTL: {
      top: -2,
      left: -2,
      borderRightWidth: 0,
      borderBottomWidth: 0,
    },
    cornerTR: {
      top: -2,
      right: -2,
      borderLeftWidth: 0,
      borderBottomWidth: 0,
    },
    cornerBL: {
      bottom: -2,
      left: -2,
      borderRightWidth: 0,
      borderTopWidth: 0,
    },
    cornerBR: {
      bottom: -2,
      right: -2,
      borderLeftWidth: 0,
      borderTopWidth: 0,
    },
    scanLine: {
      position: 'absolute',
      width: '100%',
      height: 2,
      backgroundColor: colors.accent,
      top: '50%',
      opacity: 0.7,
    },
    scannerLabel: {
      color: '#fff',
      ...typography.bodySmall,
      marginTop: spacing.lg,
      textAlign: 'center',
    },
    controlsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      backgroundColor: colors.secondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    controlButton: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      alignItems: 'center',
    },
    controlButtonText: {
      ...typography.labelMedium,
      color: colors.accent,
    },
    resultOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.9)',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 100,
    },
    resultCard: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.xl,
      padding: spacing.xl,
      alignItems: 'center',
      width: width - spacing.lg * 2,
    },
    resultIcon: {
      fontSize: 64,
      marginBottom: spacing.lg,
    },
    resultStatus: {
      ...typography.h3,
      color: colors.text,
      marginBottom: spacing.md,
      textAlign: 'center',
    },
    resultName: {
      ...typography.h4,
      color: colors.accent,
      marginBottom: spacing.md,
    },
    resultType: {
      ...typography.bodyMedium,
      color: colors.textSecondary,
      marginBottom: spacing.xl,
    },
    resultTime: {
      ...typography.labelLarge,
      color: colors.text,
      marginTop: spacing.xl,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTopWidth: spacing.lg,
    },
    scanHistory: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    historyHeader: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      backgroundColor: colors.secondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    historyTitle: {
      ...typography.h5,
      color: colors.text,
      marginBottom: spacing.md,
    },
    stats: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    stat: {
      alignItems: 'center',
    },
    statValue: {
      ...typography.h4,
      color: colors.accent,
    },
    statLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    scanItem: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    scanName: {
      flex: 1,
    },
    scanNameText: {
      ...typography.labelMedium,
      color: colors.text,
    },
    scanType: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    scanTime: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      marginRight: spacing.md,
    },
    statusBadge: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.round,
      backgroundColor: '#27ae60',
    },
    statusText: {
      color: '#fff',
      ...typography.labelSmall,
    },
  });

  const handleSimulatedScan = (status = 'valid') => {
    setResultStatus(status);
    setResultData({
      name: 'John Doe',
      ticketType: 'VIP',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setShowResult(true);

    // Auto-dismiss result after 3 seconds
    setTimeout(() => {
      setShowResult(false);
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={{ marginBottom: spacing.md }}>
          <Text style={{ fontSize: 18 }}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan Tickets</Text>
        <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.md }}>
          Event: Sunset Electronic Music Festival
        </Text>
      </View>

      {/* Scanner Area */}
      <View style={styles.scannerContainer}>
        <View style={styles.scannerFrame}>
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />
          <Animated.View style={styles.scanLine} />
        </View>
        <Text style={styles.scannerLabel}>Position QR code within frame</Text>

        {/* Result Overlay */}
        {showResult && (
          <View style={styles.resultOverlay}>
            <View style={styles.resultCard}>
              <Text style={styles.resultIcon}>
                {resultStatus === 'valid' ? '✓' : resultStatus === 'already_scanned' ? '⚠️' : '✗'}
              </Text>
              <Text style={styles.resultStatus}>
                {resultStatus === 'valid' ? 'Valid Ticket' : resultStatus === 'already_scanned' ? 'Already Scanned' : 'Invalid'}
              </Text>
              {resultData && (
                <>
                  <Text style={styles.resultName}>{resultData.name}</Text>
                  <Text style={styles.resultType}>{resultData.ticketType}</Text>
                  <Text style={styles.resultTime}>{resultData.time}</Text>
                </>
              )}
            </View>
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.controlButton} onPress={() => handleSimulatedScan('valid')}>
          <Text style={styles.controlButtonText}>⚡ Flashlight</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={() => handleSimulatedScan('valid')}>
          <Text style={styles.controlButtonText}>📝 Manual Entry</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={() => handleSimulatedScan('valid')}>
          <Text style={styles.controlButtonText}>⬆️ History</Text>
        </TouchableOpacity>
      </View>

      {/* Scan History */}
      <View style={styles.scanHistory}>
        <View style={styles.historyHeader}>
          <Text style={styles.historyTitle}>Scans Today</Text>
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{scans.length}</Text>
              <Text style={styles.statLabel}>Checked In</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>1000</Text>
              <Text style={styles.statLabel}>Total Tickets</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{((scans.length / 1000) * 100).toFixed(1)}%</Text>
              <Text style={styles.statLabel}>Progress</Text>
            </View>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }}>
          {scans.map((scan) => (
            <View key={scan.id} style={styles.scanItem}>
              <View style={styles.scanName}>
                <Text style={styles.scanNameText}>{scan.name}</Text>
                <Text style={styles.scanType}>{scan.ticketType}</Text>
              </View>
              <Text style={styles.scanTime}>{scan.time}</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>✓</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Demo Action Button */}
      <View style={{ padding: spacing.lg, backgroundColor: colors.secondary, borderTopWidth: 1, borderTopColor: colors.border }}>
        <Button
          title="🎫 Simulate Scan"
          variant="primary"
          onPress={() => {
            handleSimulatedScan('valid');
            setScans([
              { id: String(scans.length + 1), name: 'New Attendee', ticketType: 'Standard', status: 'valid', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
              ...scans,
            ]);
          }}
        />
      </View>
    </View>
  );
};

export default TicketScannerScreen;
