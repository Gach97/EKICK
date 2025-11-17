import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Button, Card, Divider } from '../components';
import { typography, spacing, borderRadius, shadows } from '../utils/typography';
import { mockForumThreads } from '../utils/mockData';

const ForumScreen = ({ route, navigation }) => {
  const { colors } = useTheme();
  const [selectedThread, setSelectedThread] = useState(null);
  const [sortBy, setSortBy] = useState('recent'); // recent, popular, unanswered

  const event = route?.params?.event;
  const threads = mockForumThreads.filter((t) => t.eventId === event?.id);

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
      marginBottom: spacing.sm,
    },
    eventTitle: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    controls: {
      flexDirection: 'row',
      gap: spacing.md,
      marginTop: spacing.md,
    },
    controlButton: {
      flex: 1,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.primary,
      alignItems: 'center',
    },
    controlText: {
      ...typography.labelSmall,
      color: colors.textSecondary,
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
    threadList: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    threadCard: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: colors.accent,
      ...shadows.sm,
    },
    threadPinned: {
      borderLeftColor: '#f39c12',
      backgroundColor: colors.accent,
      opacity: 0.9,
    },
    threadTitle: {
      ...typography.labelLarge,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    threadTitlePinned: {
      color: '#fff',
    },
    authorSection: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    authorAvatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      marginRight: spacing.md,
    },
    authorName: {
      ...typography.labelMedium,
      color: colors.text,
      flex: 1,
    },
    authorNamePinned: {
      color: '#fff',
    },
    threadContent: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      marginBottom: spacing.md,
      lineHeight: 20,
    },
    threadContentPinned: {
      color: '#fff',
    },
    threadMeta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    threadMetaPinned: {
      borderTopColor: 'rgba(255,255,255,0.2)',
    },
    metaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    metaText: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    metaTextPinned: {
      color: '#fff',
    },
    pin: {
      backgroundColor: '#f39c12',
      color: '#fff',
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: borderRadius.sm,
      fontSize: 10,
      fontWeight: '600',
    },
    threadDetail: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    detailHeader: {
      backgroundColor: colors.secondary,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    detailTitle: {
      ...typography.h4,
      color: colors.text,
      marginBottom: spacing.md,
    },
    originalPost: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginHorizontal: spacing.lg,
      marginVertical: spacing.lg,
      ...shadows.sm,
    },
    postAuthor: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    postAuthorAvatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: spacing.md,
    },
    postAuthorName: {
      ...typography.labelLarge,
      color: colors.text,
    },
    postAuthorTime: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    postContent: {
      ...typography.bodySmall,
      color: colors.text,
      marginBottom: spacing.md,
      lineHeight: 20,
    },
    postActions: {
      flexDirection: 'row',
      gap: spacing.md,
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.md,
    },
    actionText: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    fab: {
      position: 'absolute',
      bottom: spacing.lg,
      right: spacing.lg,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.accent,
      justifyContent: 'center',
      alignItems: 'center',
      ...shadows.lg,
    },
    fabIcon: {
      fontSize: 24,
      color: '#fff',
    },
    commentsList: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    comment: {
      backgroundColor: colors.secondary,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      marginBottom: spacing.md,
      ...shadows.sm,
    },
  });

  if (selectedThread) {
    return (
      <View style={styles.container}>
        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={() => setSelectedThread(null)} style={{ marginBottom: spacing.md }}>
            <Text style={{ fontSize: 18 }}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.detailTitle}>{selectedThread.title}</Text>
        </View>

        <ScrollView style={styles.threadDetail}>
          {/* Original Post */}
          <View style={styles.originalPost}>
            <View style={styles.postAuthor}>
              <Image source={{ uri: selectedThread.author.avatar }} style={styles.postAuthorAvatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.postAuthorName}>{selectedThread.author.name}</Text>
                <Text style={styles.postAuthorTime}>{selectedThread.timestamp}</Text>
              </View>
            </View>
            <Text style={styles.postContent}>{selectedThread.content}</Text>
            <View style={styles.postActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={{ fontSize: 14 }}>👍</Text>
                <Text style={styles.actionText}>{selectedThread.likeCount}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={{ fontSize: 14 }}>💬</Text>
                <Text style={styles.actionText}>{selectedThread.replyCount}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={{ fontSize: 14 }}>🚩</Text>
                <Text style={styles.actionText}>Report</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Replies */}
          <View style={styles.commentsList}>
            {selectedThread.replies.map((reply) => (
              <View key={reply.id} style={styles.comment}>
                <View style={styles.postAuthor}>
                  <Image source={{ uri: reply.author.avatar }} style={styles.postAuthorAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.postAuthorName}>{reply.author.name}</Text>
                    <Text style={styles.postAuthorTime}>{reply.timestamp}</Text>
                  </View>
                </View>
                <Text style={styles.postContent}>{reply.content}</Text>
                <View style={styles.postActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={{ fontSize: 14 }}>👍</Text>
                    <Text style={styles.actionText}>{reply.likeCount}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          <View style={{ height: spacing.xl }} />
        </ScrollView>

        {/* Reply Input */}
        <View style={{ backgroundColor: colors.secondary, padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border }}>
          <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <View style={{ flex: 1, backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingHorizontal: spacing.md }}>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary, paddingVertical: spacing.md }}>
                Write a reply...
              </Text>
            </View>
            <TouchableOpacity style={{ paddingHorizontal: spacing.md, justifyContent: 'center' }}>
              <Text style={{ fontSize: 20 }}>➤</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discussion</Text>
        <Text style={styles.eventTitle}>{event?.title}</Text>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlText}>🔍 Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlText}>⬇️ Sort</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tab, styles.tabActive]}>
          <Text style={[styles.tabText, styles.tabTextActive]}>Discussion</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Q&A</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Announcements</Text>
        </TouchableOpacity>
      </View>

      {/* Thread List */}
      <ScrollView style={styles.threadList}>
        {threads.map((thread) => (
          <TouchableOpacity
            key={thread.id}
            style={[styles.threadCard, thread.isPinned && styles.threadPinned]}
            onPress={() => setSelectedThread(thread)}
            activeOpacity={0.8}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md }}>
              <Text style={[styles.threadTitle, thread.isPinned && styles.threadTitlePinned]}>
                {thread.title}
              </Text>
              {thread.isPinned && <Text style={styles.pin}>📌 Pinned</Text>}
            </View>

            <View style={styles.authorSection}>
              <Image source={{ uri: thread.author.avatar }} style={styles.authorAvatar} />
              <Text style={[styles.authorName, thread.isPinned && styles.authorNamePinned]}>
                {thread.author.name}
              </Text>
            </View>

            <Text style={[styles.threadContent, thread.isPinned && styles.threadContentPinned]} numberOfLines={2}>
              {thread.content}
            </Text>

            <View style={[styles.threadMeta, thread.isPinned && styles.threadMetaPinned]}>
              <View style={{ flexDirection: 'row', gap: spacing.lg }}>
                <View style={styles.metaItem}>
                  <Text>💬</Text>
                  <Text style={[styles.metaText, thread.isPinned && styles.metaTextPinned]}>
                    {thread.replyCount} replies
                  </Text>
                </View>
                <View style={styles.metaItem}>
                  <Text>👍</Text>
                  <Text style={[styles.metaText, thread.isPinned && styles.metaTextPinned]}>
                    {thread.likeCount}
                  </Text>
                </View>
              </View>
              <Text style={[styles.metaText, thread.isPinned && styles.metaTextPinned]}>
                {thread.timestamp}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForumScreen;
