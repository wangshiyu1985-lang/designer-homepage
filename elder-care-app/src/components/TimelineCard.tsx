import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize, FontWeight, Radius, Spacing, Shadow } from '../theme/tokens';

interface TimelineEntry {
  time: string;
  label: string;
  dotColor: string;
}

const TIMELINE_DATA: TimelineEntry[] = [
  { time: '07:30', label: '起床', dotColor: Colors.success },
  { time: '08:10', label: '出门', dotColor: Colors.blue },
  { time: '09:40', label: '归家', dotColor: Colors.success },
  { time: '12:20', label: '午餐活动 (12:20-13:00)', dotColor: Colors.warning },
  { time: '14:00', label: '午休', dotColor: Colors.purple },
  { time: '14:30', label: '进入客厅', dotColor: Colors.success },
  { time: '20:10', label: '入睡', dotColor: Colors.purple },
];

function TimelineItem({ time, label, dotColor }: TimelineEntry) {
  return (
    <View style={styles.item}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={styles.time}>{time}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export function TimelineCard() {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>今日动态</Text>
        <Text style={styles.desc}>
          基于传感器展示老人当天活动情况汇总时间轴
        </Text>
      </View>
      <View style={styles.list}>
        {TIMELINE_DATA.map((entry, i) => (
          <TimelineItem key={i} {...entry} />
        ))}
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
  header: {
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.h3,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  desc: {
    fontSize: FontSize.h7,
    color: Colors.textLight,
  },
  list: {},
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  time: {
    width: 42,
    fontSize: FontSize.h6,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  label: {
    fontSize: FontSize.h5,
    color: Colors.text,
  },
});
