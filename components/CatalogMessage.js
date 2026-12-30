import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

export default function CatalogMessage({ failed, onRetry }) {
  if (!failed) {
    return (
      <View style={styles.message}>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.text}>Ürünler yükleniyor…</Text>
      </View>
    );
  }

  return (
    <View style={styles.message}>
      <Text style={styles.text}>Ürünler şu an yüklenemedi.</Text>
      <Pressable accessibilityRole="button" onPress={onRetry} style={styles.retry}>
        <Text style={styles.retryText}>Tekrar dene</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  message: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 48,
    paddingHorizontal: 20,
    backgroundColor: colors.surface,
  },
  text: {
    color: colors.text,
    fontSize: 15,
  },
  retry: {
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  retryText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
});
