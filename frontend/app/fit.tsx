import React from 'react';
import { View, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { Text } from 'react-native';

const DAYS = Array.from({ length: 7 }, (_, i) => `Day ${i + 1}`);

export default function Fit() {
  const renderDay = ({ item }: { item: string }) => (
    <View style={styles.dayCard}>
      <View style={styles.dayRow}>
        <Text style={styles.dayText}>{item}</Text>
        <Text style={styles.lookPlaceholder}>— look —</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionHeader}>WEEKLY FITS</Text>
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
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: '#111111',
    opacity: 0.7,
    marginBottom: 16,
    marginTop: 16,
  },
  listContent: {
    gap: 8,
  },
  dayCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 20,
    padding: 16,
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
    color: '#111111',
  },
  lookPlaceholder: {
    fontSize: 14,
    color: '#6B6B6B',
    fontStyle: 'italic',
  },
});