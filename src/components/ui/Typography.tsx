import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../constants/theme';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'body' | 'caption';
  color?: string;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color = COLORS.text,
  style,
  ...props
}) => {
  return (
    <Text {...props} style={[styles[variant], { color }, style]} />
  );
};

const styles = StyleSheet.create({
  h1: FONTS.h1,
  h2: FONTS.h2,
  body: FONTS.body,
  caption: FONTS.caption,
});