import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

function PageButton({ label, accessibilityLabel, isActive, disabled, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: isActive, disabled }}
      disabled={disabled}
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        isActive && styles.buttonActive,
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text style={[styles.text, isActive && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

export default function Pagination({ page, totalPages, onChange }) {
  const numbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <View style={styles.pagination}>
      <PageButton label="‹" accessibilityLabel="Önceki sayfa" disabled={page === 1} onPress={() => onChange(page - 1)} />
      {numbers.map((number) => (
        <PageButton
          key={number}
          label={number}
          accessibilityLabel={`${number}. sayfa`}
          isActive={number === page}
          onPress={() => onChange(number)}
        />
      ))}
      <PageButton
        label="›"
        accessibilityLabel="Sonraki sayfa"
        disabled={page === totalPages}
        onPress={() => onChange(page + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pagination: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 40,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 40,
    height: 40,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 4,
    backgroundColor: colors.surface,
  },
  buttonPressed: {
    backgroundColor: colors.beigeDark,
  },
  buttonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  text: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  textActive: {
    color: colors.surface,
  },
});
