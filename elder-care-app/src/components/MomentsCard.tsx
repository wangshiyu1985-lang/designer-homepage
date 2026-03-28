import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Play } from 'lucide-react-native';
import { Colors, FontSize, FontWeight, Radius, Spacing, Shadow } from '../theme/tokens';

interface MomentEntry {
  time: string;
  description: string;
  dotColor: string;
  photoUri: string;
  videoUri: string;
  photoLabel: string;
  videoLabel: string;
}

const MOMENTS_DATA: MomentEntry[] = [
  {
    time: '18:20',
    description: '阳台散步，状态平稳，心情愉悦',
    dotColor: Colors.warning,
    photoUri:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=300&fit=crop',
    videoUri:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=300&fit=crop',
    photoLabel: '阳台散步照片',
    videoLabel: '阳台散步视频',
  },
  {
    time: '19:50',
    description: '客厅看电视，欢声笑语',
    dotColor: Colors.success,
    photoUri:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    videoUri:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    photoLabel: '客厅看电视照片',
    videoLabel: '客厅看电视视频',
  },
];

function MomentItem({ time, description, dotColor, photoUri, videoUri, photoLabel, videoLabel }: MomentEntry) {
  return (
    <View style={styles.moment}>
      <View style={styles.infoRow}>
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
        <Text style={styles.infoText}>
          {time} {description}
        </Text>
      </View>

      <View style={styles.mediaRow}>
        <Image source={{ uri: photoUri }} style={styles.photo} />
        <View style={styles.videoContainer}>
          <Image source={{ uri: videoUri }} style={styles.videoThumb} />
          <View style={styles.playOverlay}>
            <Play size={20} color={Colors.textWhite} fill={Colors.textWhite} />
          </View>
        </View>
      </View>

      <View style={styles.labelRow}>
        <Text style={styles.mediaLabel}>{photoLabel}</Text>
        <Text style={styles.mediaLabel}>{videoLabel}</Text>
      </View>
    </View>
  );
}

export function MomentsCard() {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.emoji}>😊</Text>
        <View style={styles.titleCol}>
          <Text style={styles.title}>温情瞬间</Text>
          <Text style={styles.subtitle}>精彩瞬间系统自动记录抓拍</Text>
        </View>
      </View>

      {MOMENTS_DATA.map((moment, i) => (
        <React.Fragment key={i}>
          {i > 0 && <View style={styles.divider} />}
          <MomentItem {...moment} />
        </React.Fragment>
      ))}

      <View style={styles.noteRow}>
        <Text style={styles.noteText}>
          基础版无温情瞬间视频，进阶版可查看
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.cardLg,
    padding: Spacing.base,
    gap: 14,
    ...Shadow.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emoji: {
    fontSize: 20,
  },
  titleCol: {
    gap: 2,
  },
  title: {
    fontSize: FontSize.h3,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.h7,
    color: Colors.textLight,
  },
  moment: {
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  infoText: {
    flex: 1,
    fontSize: FontSize.h5,
    color: Colors.text,
  },
  mediaRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  photo: {
    flex: 1,
    height: 120,
    borderRadius: Radius.card,
  },
  videoContainer: {
    flex: 1,
    height: 120,
    borderRadius: Radius.card,
    overflow: 'hidden',
  },
  videoThumb: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.overlay,
    borderRadius: Radius.card,
  },
  labelRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  mediaLabel: {
    flex: 1,
    fontSize: 11,
    color: Colors.textLight,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
  },
  noteRow: {
    alignItems: 'center',
    paddingTop: Spacing.sm,
  },
  noteText: {
    fontSize: FontSize.h7,
    color: Colors.textLight,
  },
});
