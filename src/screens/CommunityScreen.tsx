import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../constants';
import { communityGroups, communityPosts, experts } from '../data/community';
import { JourneyType } from '../types';

const journeyBg: Record<JourneyType, string> = {
  fertility: Colors.lavenderLight,
  prenatal: Colors.peachLight,
  postnatal: Colors.skyBlueLight,
};

const journeyAccent: Record<JourneyType, string> = {
  fertility: Colors.lavenderDark,
  prenatal: Colors.peachDark,
  postnatal: Colors.skyBlueDark,
};

type TabType = 'feed' | 'groups' | 'experts';

export const CommunityScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [question, setQuestion] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <Text style={styles.subtitle}>You are not alone on this journey 💕</Text>
      </View>

      <View style={styles.tabBar}>
        {(['feed', 'groups', 'experts'] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'feed' ? '📣 Feed' : tab === 'groups' ? '👭 Groups' : '🩺 Experts'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {activeTab === 'feed' && (
          <>
            <View style={styles.askCard}>
              <Text style={styles.askTitle}>Have a question?</Text>
              <View style={styles.askInputRow}>
                <TextInput
                  style={styles.askInput}
                  placeholder="Ask the community or our experts..."
                  placeholderTextColor={Colors.textMuted}
                  value={question}
                  onChangeText={setQuestion}
                  multiline
                />
                <TouchableOpacity
                  style={[styles.askButton, !question.trim() && styles.askButtonDisabled]}
                  disabled={!question.trim()}
                  activeOpacity={0.85}
                >
                  <Text style={styles.askButtonText}>Ask</Text>
                </TouchableOpacity>
              </View>
            </View>

            {communityPosts.map((post) => (
              <View key={post.id} style={styles.postCard}>
                <View style={styles.postHeader}>
                  <View style={styles.authorAvatar}>
                    <Text style={styles.avatarEmoji}>{post.avatar}</Text>
                  </View>
                  <View style={styles.authorInfo}>
                    <Text style={styles.authorName}>{post.author}</Text>
                    <Text style={styles.postMeta}>
                      {post.group} · {post.time}
                    </Text>
                  </View>
                  <Text style={styles.postReactionEmoji}>{post.emoji}</Text>
                </View>

                <Text style={styles.postContent}>{post.content}</Text>

                <View style={styles.postActions}>
                  <TouchableOpacity style={styles.postAction} activeOpacity={0.8}>
                    <Text style={styles.postActionText}>❤️ {post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.postAction} activeOpacity={0.8}>
                    <Text style={styles.postActionText}>💬 {post.comments}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.postAction} activeOpacity={0.8}>
                    <Text style={styles.postActionText}>🔗 Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === 'groups' && (
          <>
            <Text style={styles.groupsIntro}>
              Join a support group that matches your journey stage and connect with others who understand.
            </Text>
            {communityGroups.map((group) => (
              <TouchableOpacity key={group.id} style={styles.groupCard} activeOpacity={0.85}>
                <View
                  style={[
                    styles.groupIconContainer,
                    { backgroundColor: journeyBg[group.journey] },
                  ]}
                >
                  <Text style={styles.groupIcon}>{group.emoji}</Text>
                </View>
                <View style={styles.groupInfo}>
                  <Text style={styles.groupName}>{group.name}</Text>
                  <Text style={styles.groupDesc} numberOfLines={2}>
                    {group.description}
                  </Text>
                  <Text style={styles.groupMembers}>👥 {group.memberCount.toLocaleString()} members</Text>
                </View>
                <TouchableOpacity
                  style={[styles.joinGroupButton, { backgroundColor: journeyAccent[group.journey] }]}
                  activeOpacity={0.85}
                >
                  <Text style={styles.joinGroupText}>Join</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </>
        )}

        {activeTab === 'experts' && (
          <>
            <Text style={styles.expertsIntro}>
              Book a 1-on-1 consultation with one of our certified yoga and wellness experts.
            </Text>
            {experts.map((expert) => (
              <View key={expert.id} style={styles.expertCard}>
                <View style={styles.expertHeader}>
                  <View style={styles.expertAvatar}>
                    <Text style={styles.expertAvatarEmoji}>{expert.avatar}</Text>
                  </View>
                  <View style={styles.expertInfo}>
                    <Text style={styles.expertName}>{expert.name}</Text>
                    <Text style={styles.expertSpecialty}>{expert.specialty}</Text>
                    <View style={styles.expertRatingRow}>
                      <Text style={styles.expertRating}>⭐ {expert.rating}</Text>
                      <Text style={styles.expertReviews}>({expert.reviewCount} reviews)</Text>
                    </View>
                  </View>
                </View>

                <Text style={styles.availableTitle}>Available slots:</Text>
                <View style={styles.slotsRow}>
                  {expert.availableSlots.map((slot, idx) => (
                    <TouchableOpacity key={idx} style={styles.slotChip} activeOpacity={0.8}>
                      <Text style={styles.slotText}>{slot}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity style={styles.bookButton} activeOpacity={0.85}>
                  <Text style={styles.bookButtonText}>Book Consultation</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundGradientStart,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  tabActive: {
    backgroundColor: Colors.lavenderDark,
    borderColor: Colors.lavenderDark,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.white,
  },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  askCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  askTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  askInputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-end',
  },
  askInput: {
    flex: 1,
    backgroundColor: Colors.softWhite,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: 14,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  askButton: {
    backgroundColor: Colors.lavenderDark,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  askButtonDisabled: {
    backgroundColor: Colors.textMuted,
  },
  askButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  postCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  authorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.lavenderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 26,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  postMeta: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  postReactionEmoji: {
    fontSize: 24,
  },
  postContent: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginBottom: Spacing.md,
  },
  postActions: {
    flexDirection: 'row',
    gap: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  postActionText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  groupsIntro: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    gap: Spacing.md,
    ...Shadow.sm,
  },
  groupIconContainer: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupIcon: {
    fontSize: 28,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  groupDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 4,
  },
  groupMembers: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  joinGroupButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  joinGroupText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  expertsIntro: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  expertCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  expertHeader: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  expertAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.lavenderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expertAvatarEmoji: {
    fontSize: 34,
  },
  expertInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  expertName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  expertSpecialty: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  expertRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  expertRating: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.warning,
  },
  expertReviews: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  availableTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  slotsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  slotChip: {
    backgroundColor: Colors.lavenderLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  slotText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.lavenderDark,
  },
  bookButton: {
    backgroundColor: Colors.lavenderDark,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  bookButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
