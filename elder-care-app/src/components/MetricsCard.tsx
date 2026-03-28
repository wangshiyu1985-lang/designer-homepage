import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize, FontWeight, Radius, Spacing, Shadow } from '../theme/tokens';

interface MetricItemProps {
  label: string;
  value: string;
  unit?: string;
  rating: string;
  ratingColor: string;
  ratingBg: string;
  valueFontSize?: number;
}

function MetricItem({
  label,
  value,
  unit,
  rating,
  ratingColor,
  ratingBg,
  valueFontSize = 28,
}: MetricItemProps) {
  return (
    <View style={styles.metricItem}>
      <Text style={styles.metricLabel}>{label}</Text>
      <View style={styles.metricValRow}>
        <Text style={[styles.metricValue, { fontSize: valueFontSize }]}>
          {value}
        </Text>
        {unit && <Text style={styles.metricUnit}>{unit}</Text>}
      </View>
      <View style={[styles.metricBadge, { backgroundColor: ratingBg }]}>
        <Text style={[styles.metricBadgeText, { color: ratingColor }]}>
          {rating}
        </Text>
      </View>
    </View>
  );
}

export function MetricsCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>当日主要指标</Text>
      <View style={styles.grid}>
        <View style={styles.row}>
          <MetricItem
            label="活动次数"
            value="20"
            unit="次"
            rating="优秀"
            ratingColor={Colors.success}
            ratingBg={Colors.successBg}
          />
          <MetricItem
            label="活动时长"
            value="0小时 05分"
            rating="较少"
            ratingColor={Colors.warning}
            ratingBg={Colors.warningBg}
            valueFontSize={22}
          />
        </View>
        <View style={styles.row}>
          <MetricItem
            label="睡眠得分"
            value="87"
            unit="分"
            rating="优秀"
            ratingColor={Colors.success}
            ratingBg={Colors.successBg}
          />
          <MetricItem
            label="情绪状态"
            value="平静愉悦"
            rating="良好"
            ratingColor={Colors.blue}
            ratingBg={Colors.blueBg}
            valueFontSize={22}
          />
        </View>
      </View>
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
  title: {
    fontSize: FontSize.h3,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  grid: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  metricItem: {
    flex: 1,
    backgroundColor: Colors.bgMetric,
    borderRadius: Radius.card,
    padding: 14,
    gap: 6,
  },
  metricLabel: {
    fontSize: FontSize.h6,
    color: Colors.textLight,
  },
  metricValRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    lineHeight: 32,
  },
  metricUnit: {
    fontSize: FontSize.h7,
    color: Colors.textLight,
    marginBottom: 2,
  },
  metricBadge: {
    alignSelf: 'flex-start',
    borderRadius: Radius.pill,
    paddingVertical: 2,
    paddingHorizontal: Spacing.sm,
  },
  metricBadgeText: {
    fontSize: 11,
    fontWeight: FontWeight.medium,
  },
});
