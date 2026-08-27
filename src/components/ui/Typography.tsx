import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'body' | 'caption';
  color?: string;
  style?: TextStyle;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color = COLORS.text,
  style,
}) => {
  return (
    <Text style={[styles[variant], { color }, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  h1: { fontSize: 22, fontWeight: 'bold' },
  h2: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 14, fontWeight: 'normal' },
  caption: { fontSize: 12, color: COLORS.textLight },
});