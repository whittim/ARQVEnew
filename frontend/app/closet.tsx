import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { SectionHeader } from '../src/components/SectionHeader';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { Text } from 'react-native';
import { theme } from '../src/theme';

export default function ClosetScreen() {
  const handleAddItem = () => {
    // TODO: Implement add item functionality
    console.log('Add item pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <SectionHeader title="Your Items" />
        <Card>
          <Text style={styles.description}>
            Add items to build your digital closet.
          </Text>
        </Card>
        <View style={styles.buttonContainer}>
          <Button title="Add Item" onPress={handleAddItem} />
        </View>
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
  description: {
    fontSize: 16,
    color: theme.colors.grayText,
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: theme.spacing.md,
  },
});