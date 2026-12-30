import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

export default function Breadcrumb({ current, onHome }) {
  return (
    <View style={styles.row}>
      <Pressable accessibilityRole="link" hitSlop={12} onPress={onHome}>
        <Text style={styles.text}>Ana Sayfa</Text>
      </Pressable>
      <Text style={styles.text}>›</Text>
      <Text style={[styles.text, styles.current]}>{current}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 20,
  },
  text: {
    color: colors.ink,
    fontSize: 15,
  },
  current: {
    fontWeight: '600',
  },
});
