import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Text } from 'react-native';

export default function Lookbook() {
  const handleCreateLook = () => {
    // TODO: Implement create look functionality
    console.log('Create look pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionHeader}>LOOKS</Text>
        
        <View style={styles.card}>
          <Text style={styles.description}>
            Create looks by combining closet items.
          </Text>
        </View>
        
        <TouchableOpacity style={styles.primaryButton} onPress={handleCreateLook}>
          <Text style={styles.primaryButtonText}>Create Look</Text>
        </TouchableOpacity>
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
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  description: {
    fontSize: 16,
    color: '#6B6B6B',
    lineHeight: 24,
  },
  primaryButton: {
    backgroundColor: '#111111',
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});