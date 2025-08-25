import React from 'react';
import { View, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { SectionHeader } from '../src/components/SectionHeader';
import { Card } from '../src/components/Card';
import { Text } from 'react-native';
import { theme } from '../src/theme';

const DAYS = Array.from({ length: 7 }, (_, i) => `Day ${i + 1}`);

export default function FitScreen() {
  const renderDay = ({ item }: { item: string }) => (
    <Card style={styles.dayCard}>
      <View style={styles.dayRow}>
        <Text style={styles.dayText}>{item}</Text>
        <Text style={styles.lookPlaceholder}>— look —</Text>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <SectionHeader title="Weekly Fits" />
        <FlatList
          data={DAYS}
          renderItem={renderDay}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.sm,
  },
  listContent: {
    gap: theme.spacing.xs,
  },
  dayCard: {
    marginVertical: 4,
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.foreground,
  },
  lookPlaceholder: {
    fontSize: 14,
    color: theme.colors.grayText,
    fontStyle: 'italic',
  },
});