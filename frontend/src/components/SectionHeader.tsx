import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ title }: SectionHeaderProps) {
  return <Text style={styles.header}>{title}</Text>;
}

const styles = StyleSheet.create({
  header: {
    ...theme.typography.sectionHeader,
    color: theme.colors.foreground,
    opacity: 0.7,
    marginBottom: theme.spacing.sm,
  },
});