import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { TriangleAlert, ChevronDown, ChevronUp } from 'lucide-react-native';
import { Colors, FontSize, FontWeight, Radius, Spacing, Shadow } from '../theme/tokens';

const WARNING_IMAGES = [
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop',
];

export function WarningCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.title}>当日预警汇总</Text>
        <View style={styles.badge}>
          <TriangleAlert size={14} color={Colors.danger} />
          <Text style={styles.badgeText}>3条预警</Text>
        </View>
      </View>

      <View style={styles.imageRow}>
        {WARNING_IMAGES.map((uri, i) => (
          <Image key={i} source={{ uri }} style={styles.image} />
        ))}
      </View>

      <Text style={styles.desc}>当日无异常预警，老人居家安全</Text>

      <View style={styles.divider} />

      <TouchableOpacity
        style={styles.expandRow}
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.7}
      >
        <Text style={styles.expandText}>展开查看详情</Text>
        {expanded ? (
          <ChevronUp size={16} color={Colors.textLight} />
        ) : (
          <ChevronDown size={16} color={Colors.textLight} />
        )}
      </TouchableOpacity>

      {expanded && (
        <View style={styles.detailList}>
          {['客厅异常移动 08:32', '厨房烟雾检测 12:15', '卧室长时间无活动 15:40'].map(
            (item, i) => (
              <View key={i} style={styles.detailItem}>
                <View style={styles.detailDot} />
                <Text style={styles.detailText}>{item}</Text>
              </View>
            )
          )}
        </View>
      )}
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
  title: {
    fontSize: FontSize.h3,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.dangerBg,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: 10,
  },
  badgeText: {
    fontSize: FontSize.h7,
    fontWeight: FontWeight.medium,
    color: Colors.danger,
  },
  imageRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  image: {
    flex: 1,
    height: 80,
    borderRadius: Radius.component,
  },
  desc: {
    fontSize: FontSize.h5,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.line,
  },
  expandRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  expandText: {
    fontSize: FontSize.h6,
    color: Colors.textLight,
  },
  detailList: {
    gap: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  detailDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.danger,
  },
  detailText: {
    fontSize: FontSize.h5,
    color: Colors.text,
  },
});
