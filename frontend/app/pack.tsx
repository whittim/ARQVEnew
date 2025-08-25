import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Text } from 'react-native';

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

export default function Pack() {
  const [items, setItems] = useState<PackItem[]>(INITIAL_ITEMS);

  const togglePacked = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, packed: !item.packed } : item
    ));
  };

  const renderItem = ({ item }: { item: PackItem }) => (
    <TouchableOpacity onPress={() => togglePacked(item.id)} style={styles.itemCard}>
      <View style={styles.itemRow}>
        <Text style={styles.itemText}>{item.name}</Text>
        <Text style={styles.statusIcon}>
          {item.packed ? '✅' : '⭕️'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionHeader}>PACKING LIST</Text>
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
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 20,
    padding: 16,
    marginVertical: 4,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    color: '#111111',
  },
  statusIcon: {
    fontSize: 20,
  },
});