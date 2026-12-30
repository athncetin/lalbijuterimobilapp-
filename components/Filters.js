import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

export function Chip({ option, isChosen, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isChosen }}
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => [styles.chip, pressed && styles.chipPressed, isChosen && styles.chipChosen]}
    >
      <Text style={[styles.chipText, isChosen && styles.chipTextChosen]}>
        {option.label} ({option.count})
      </Text>
    </Pressable>
  );
}

function CheckRow({ option, isChosen, onPress }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isChosen }}
      onPress={onPress}
      style={styles.checkRow}
    >
      <View style={[styles.checkBox, isChosen && styles.checkBoxChosen]}>
        {isChosen && <Text style={styles.checkMark}>✓</Text>}
      </View>
      <Text style={styles.checkText}>
        {option.label} ({option.count})
      </Text>
    </Pressable>
  );
}

export function FilterBar({ groups, filters, onToggle }) {
  return (
    <View style={styles.bar}>
      {groups.map((group) => (
        <View key={group.key} style={styles.barGroup}>
          <Text style={styles.barTitle}>{group.title}:</Text>
          {group.options.map((option) => (
            <Chip
              key={option.value}
              option={option}
              isChosen={filters[group.key].includes(option.value)}
              onPress={() => onToggle(group.key, option.value)}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

export function FilterPanel({ groups, filters, isOpen, onOpenChange, onToggle, onClear }) {
  const chosenCount = filters.tags.length + filters.materials.length;
  const buttonText = isOpen ? 'Filtreleri Kapat' : `Filtrele${chosenCount ? ` (${chosenCount})` : ''}`;

  return (
    <View style={styles.panel}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
        onPress={() => onOpenChange(!isOpen)}
        style={({ pressed }) => [styles.toggle, pressed && styles.chipPressed]}
      >
        <Text style={styles.toggleText}>{buttonText}</Text>
      </Pressable>

      {isOpen && (
        <View>
          {groups.map((group) => (
            <View key={group.key} style={styles.group}>
              <Text style={styles.groupTitle}>{group.title}</Text>
              {group.options.map((option) => (
                <CheckRow
                  key={option.value}
                  option={option}
                  isChosen={filters[group.key].includes(option.value)}
                  onPress={() => onToggle(group.key, option.value)}
                />
              ))}
            </View>
          ))}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: chosenCount === 0 }}
            disabled={chosenCount === 0}
            onPress={onClear}
            style={[styles.clear, chosenCount === 0 && styles.clearDisabled]}
          >
            <Text style={styles.clearText}>Filtreleri Temizle</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    gap: 12,
    marginBottom: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.softLine,
  },
  barGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  barTitle: {
    marginRight: 4,
    color: colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  chipPressed: {
    backgroundColor: colors.beigeDark,
  },
  chipChosen: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  chipText: {
    color: colors.primary,
    fontSize: 14,
  },
  chipTextChosen: {
    color: colors.surface,
  },
  panel: {
    marginBottom: 20,
  },
  toggle: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
  toggleText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  group: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.softLine,
  },
  groupTitle: {
    marginBottom: 4,
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 40,
  },
  checkBox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 4,
  },
  checkBoxChosen: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkMark: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  checkText: {
    color: colors.ink,
    fontSize: 15,
  },
  clear: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#dccfe2',
    borderRadius: 8,
  },
  clearDisabled: {
    opacity: 0.4,
  },
  clearText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
