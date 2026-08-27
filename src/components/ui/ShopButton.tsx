import React from 'react';
import { ActivityIndicator, Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../../constants/theme';

interface ShopButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  isLoading?: boolean;
  style?: ViewStyle;
}

export const ShopButton: React.FC<ShopButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  style,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      style={({ pressed }) => [
        styles.button,
        variant === 'primary' ? styles.primary : styles.outline,
        pressed && styles.pressed,
        style,
      ]}
    >
      {isLoading ? <ActivityIndicator color={COLORS.primary} /> : <Text style={variant === 'primary' ? styles.text : styles.outlineText}>{title}</Text>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: COLORS.primary },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: COLORS.primary },
  pressed: { opacity: 0.8 },
  text: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  outlineText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 14 },
});