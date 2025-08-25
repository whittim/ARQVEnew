import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { SectionHeader } from '../src/components/SectionHeader';
import { Card } from '../src/components/Card';
import { Text } from 'react-native';
import { theme } from '../src/theme';

interface PackItem {
  id: string;
  name: string;
  packed: boolean;
}

const INITIAL_ITEMS: PackItem[] = [
  { id: '1', name: 'White tee', packed: false },
  { id: '2', name: 'Black trousers', packed: false },
  { id: '3', name: 'Sneakers', packed: false },
];

export default function PackScreen() {
  const [items, setItems] = useState<PackItem[]>(INITIAL_ITEMS);

  const togglePacked = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, packed: !item.packed } : item
    ));
  };

  const renderItem = ({ item }: { item: PackItem }) => (
    <TouchableOpacity onPress={() => togglePacked(item.id)}>
      <Card style={styles.itemCard}>
        <View style={styles.itemRow}>
          <Text style={styles.itemText}>{item.name}</Text>
          <Text style={styles.statusIcon}>
            {item.packed ? '✅' : '⭕️'}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <SectionHeader title="Packing List" />
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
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
  itemCard: {
    marginVertical: 4,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    color: theme.colors.foreground,
  },
  statusIcon: {
    fontSize: 20,
  },
});