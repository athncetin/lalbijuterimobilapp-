import { useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { menuItems, pageLinks } from '../data/menu';
import { colors } from '../theme';
import { toUpper } from '../utils/text';
import { CloseIcon } from './Icons';

const pressedColor = ({ pressed }) => pressed && { backgroundColor: colors.beige };

export function MenuButton({ isOpen, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Menü"
      accessibilityState={{ expanded: isOpen }}
      onPress={onPress}
      style={(state) => [styles.button, pressedColor(state)]}
    >
      <View style={styles.bar} />
      <View style={styles.bar} />
      <View style={styles.bar} />
    </Pressable>
  );
}

function MenuRow({ item, style, onPress }) {
  const isGroup = Boolean(item.links);

  return (
    <Pressable
      accessibilityRole={isGroup ? 'button' : 'link'}
      onPress={onPress}
      style={(state) => [styles.row, style, pressedColor(state)]}
    >
      <Text style={styles.text}>{toUpper(item.name)}</Text>
      {isGroup && <View style={styles.arrow} />}
    </Pressable>
  );
}

function BackRow({ title, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ana menüye dön"
      onPress={onPress}
      style={(state) => [styles.row, styles.backRow, pressedColor(state)]}
    >
      <View style={[styles.arrow, styles.backArrow]} />
      <Text style={[styles.text, styles.backText]}>{toUpper(title)}</Text>
    </Pressable>
  );
}

export function MenuDrawer({ isOpen, onClose, onSelect }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [group, setGroup] = useState(null);
  const panelProgress = useRef(new Animated.Value(0)).current;
  const groupProgress = useRef(new Animated.Value(0)).current;

  const panelWidth = Math.min(300, width * 0.8);
  const slide = (progress, from, to) => ({
    transform: [{ translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) }],
  });

  const animate = (progress, toValue, duration, onEnd) =>
    Animated.timing(progress, { toValue, duration, useNativeDriver: true }).start(
      ({ finished }) => finished && onEnd?.()
    );

  const close = (selectedKey) =>
    animate(panelProgress, 0, 250, () => {
      groupProgress.setValue(0);
      setGroup(null);
      onClose();
      if (selectedKey) onSelect(selectedKey);
    });

  const openGroup = (item) => {
    setGroup(item);
    animate(groupProgress, 1, 300);
  };

  const closeGroup = () => animate(groupProgress, 0, 300, () => setGroup(null));

  const listPadding = { paddingBottom: insets.bottom + 16 };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="none"
      onShow={() => animate(panelProgress, 1, 450)}
      onRequestClose={() => (group ? closeGroup() : close())}
    >
      <Animated.View style={[styles.overlay, { opacity: panelProgress }]}>
        <Pressable accessibilityLabel="Menüyü kapat" onPress={() => close()} style={styles.overlayButton} />
      </Animated.View>

      <Animated.View
        style={[styles.panel, { width: panelWidth, paddingTop: insets.top }, slide(panelProgress, -panelWidth, 0)]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Menüyü kapat"
          onPress={() => close()}
          style={(state) => [styles.closeButton, pressedColor(state)]}
        >
          <CloseIcon color={colors.primary} />
        </Pressable>

        <View style={styles.lists}>
          <Animated.View
            style={[styles.list, slide(groupProgress, 0, -panelWidth)]}
            accessibilityElementsHidden={Boolean(group)}
            importantForAccessibility={group ? 'no-hide-descendants' : 'auto'}
          >
            <ScrollView contentContainerStyle={listPadding}>
              {menuItems.map((item) => (
                <MenuRow key={item.key} item={item} onPress={() => (item.links ? openGroup(item) : close(item.key))} />
              ))}
              {pageLinks.map((item) => (
                <MenuRow key={item.key} item={item} style={styles.pageRow} onPress={() => close()} />
              ))}
            </ScrollView>
          </Animated.View>

          <Animated.View style={[styles.list, slide(groupProgress, panelWidth, 0)]}>
            {group && (
              <ScrollView contentContainerStyle={listPadding}>
                <BackRow title={group.name} onPress={closeGroup} />
                {group.links.map((link) => (
                  <MenuRow key={link.key} item={link} onPress={() => close(link.key)} />
                ))}
              </ScrollView>
            )}
          </Animated.View>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  bar: {
    width: 24,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.primary,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(38, 34, 32, 0.45)',
  },
  overlayButton: {
    flex: 1,
  },
  panel: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.surface,
  },
  lists: {
    flex: 1,
    overflow: 'hidden',
  },
  list: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  closeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
    marginLeft: 8,
    marginVertical: 4,
    borderRadius: 24,
  },
  text: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 46,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  pageRow: {
    backgroundColor: colors.primaryLight,
    borderTopColor: colors.surface,
  },
  arrow: {
    width: 8,
    height: 8,
    marginRight: 4,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: colors.primary,
    transform: [{ rotate: '-45deg' }],
  },
  backRow: {
    justifyContent: 'flex-start',
    gap: 10,
  },
  backArrow: {
    marginRight: 0,
    transform: [{ rotate: '135deg' }],
  },
  backText: {
    color: colors.primary,
  },
});
