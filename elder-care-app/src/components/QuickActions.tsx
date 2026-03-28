import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NotebookPen, Video, Cpu, PhoneCall } from 'lucide-react-native';
import { Colors, FontSize, FontWeight, Radius, Spacing, Shadow } from '../theme/tokens';

interface ActionItemProps {
  title: string;
  icon: React.ReactNode;
  gradientColors: [string, string];
  onPress?: () => void;
}

function ActionItem({ title, icon, gradientColors, onPress }: ActionItemProps) {
  return (
    <TouchableOpacity style={styles.actionCard} activeOpacity={0.7} onPress={onPress}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconContainer}
      >
        {icon}
      </LinearGradient>
      <Text style={styles.actionTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

export function QuickActions() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <ActionItem
          title="看护日志"
          icon={<NotebookPen size={20} color={Colors.textWhite} />}
          gradientColors={['#FFB74D', '#FF9800']}
        />
        <ActionItem
          title="实时看护"
          icon={<Video size={20} color={Colors.textWhite} />}
          gradientColors={['#4FC3F7', '#2196F3']}
        />
      </View>
      <View style={styles.row}>
        <ActionItem
          title="设备状态"
          icon={<Cpu size={20} color={Colors.textWhite} />}
          gradientColors={['#81C784', '#43A047']}
        />
        <ActionItem
          title="紧急联系"
          icon={<PhoneCall size={20} color={Colors.textWhite} />}
          gradientColors={['#EF5350', '#D32F2F']}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  actionCard: {
    flex: 1,
    height: 100,
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.cardLg,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadow.card,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: Radius.component,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
});
