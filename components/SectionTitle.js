import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '../theme';

export default function SectionTitle({ children }) {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <Text accessibilityRole="header" style={styles.title}>{children}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 28,
  },
  line: {
    width: 16,
    height: 1,
    backgroundColor: colors.heading,
    opacity: 0.5,
  },
  title: {
    color: colors.heading,
    fontFamily: fonts.heading,
    fontSize: 28,
  },
});
