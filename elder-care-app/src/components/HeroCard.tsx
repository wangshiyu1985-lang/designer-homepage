import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { Colors, FontSize, FontWeight, Radius, Spacing, Shadow } from '../theme/tokens';

export function HeroCard() {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>长辈看护</Text>
          <View style={styles.statusBadge}>
            <ShieldCheck size={14} color={Colors.success} />
            <Text style={styles.statusText}>安全·无异常</Text>
          </View>
        </View>
      </View>

      <Text style={styles.expiry}>到期时间：2027-02-10</Text>

      <View style={styles.mainContent}>
        <View style={styles.bubbleArea}>
          <View style={styles.bubble}>
            <Text style={styles.bubbleText}>
              老人当前活动正常，无需太过担心~
            </Text>
          </View>
        </View>
        <Image
          source={{ uri: 'https://img.icons8.com/3d-fluency/188/robot-2.png' }}
          style={styles.robot}
        />
      </View>

      <Text style={styles.dataCycle}>数据周期：2027-03-10 00:00至现在</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.cardLg,
    padding: Spacing.base,
    gap: Spacing.md,
    ...Shadow.card,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.h1,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.successBg,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: 10,
  },
  statusText: {
    fontSize: FontSize.h7,
    fontWeight: FontWeight.medium,
    color: Colors.success,
  },
  expiry: {
    fontSize: FontSize.h7,
    color: Colors.textLight,
  },
  mainContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  bubbleArea: {
    flex: 1,
    gap: Spacing.sm,
  },
  bubble: {
    borderRadius: 12,
    borderBottomLeftRadius: 0,
    paddingVertical: Spacing.md,
    paddingHorizontal: 14,
    backgroundColor: '#FFF0E5',
  },
  bubbleText: {
    fontSize: FontSize.h5,
    color: Colors.text,
    lineHeight: 21,
  },
  robot: {
    width: 80,
    height: 80,
    borderRadius: Radius.cardLg,
  },
  dataCycle: {
    fontSize: 11,
    color: Colors.textLight,
  },
});
