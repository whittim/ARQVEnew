import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { SectionHeader } from '../src/components/SectionHeader';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { Text } from 'react-native';
import { theme } from '../src/theme';

export default function LookbookScreen() {
  const handleCreateLook = () => {
    // TODO: Implement create look functionality
    console.log('Create look pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <SectionHeader title="Looks" />
        <Card>
          <Text style={styles.description}>
            Create looks by combining closet items.
          </Text>
        </Card>
        <View style={styles.buttonContainer}>
          <Button title="Create Look" onPress={handleCreateLook} />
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