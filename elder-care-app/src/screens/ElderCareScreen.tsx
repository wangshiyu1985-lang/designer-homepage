import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, Settings } from 'lucide-react-native';
import { Colors, FontSize, FontWeight, Spacing } from '../theme/tokens';
import { HeroCard } from '../components/HeroCard';
import { WarningCard } from '../components/WarningCard';
import { MetricsCard } from '../components/MetricsCard';
import { QuickActions } from '../components/QuickActions';
import { TimelineCard } from '../components/TimelineCard';
import { MomentsCard } from '../components/MomentsCard';

export function ElderCareScreen() {
  return (
    <LinearGradient
      colors={['#F5A66E', '#FACDA8', '#FDE4CB', '#F5F0EC', '#F0EDE9']}
      locations={[0, 0.25, 0.5, 0.8, 1]}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <View style={styles.navBar}>
        <ChevronLeft size={24} color={Colors.text} />
        <Text style={styles.navTitle}>长辈看护专区</Text>
        <Settings size={22} color={Colors.text} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HeroCard />
        <WarningCard />
        <MetricsCard />
        <QuickActions />
        <TimelineCard />
        <MomentsCard />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: 50,
    paddingBottom: Spacing.md,
  },
  navTitle: {
    fontSize: FontSize.h2,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
});
