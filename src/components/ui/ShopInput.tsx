import React from 'react';
import { Text, TextInput, StyleSheet, TextInputProps, View } from 'react-native';
import { COLORS } from '../../constants/theme';

interface ShopInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const ShopInput: React.FC<ShopInputProps> = ({ label, error, ...props }) => {
  return (
    <View>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        placeholderTextColor={COLORS.textLight}
        {...props}
        style={[styles.input, error && styles.errorInput, props.style]}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.text,
  },
  label: { color: COLORS.text, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  errorInput: { borderColor: COLORS.error },
  error: { color: COLORS.error, fontSize: 12, marginTop: 4 },
});