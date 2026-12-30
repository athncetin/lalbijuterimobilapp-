import { useEffect, useRef, useState } from 'react';
import { Animated, Image, Linking, Pressable, StyleSheet, View } from 'react-native';

import { shop, socialLinks, topBarMessages, topBarSeconds } from '../data/shop';
import { colors } from '../theme';
import { toUpper } from '../utils/text';
import { FacebookIcon, InstagramIcon } from './Icons';
import { MenuButton, MenuDrawer } from './Menu';
import SearchBox from './SearchBox';

function TopBarMessage() {
  const [index, setIndex] = useState(0);
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const total = topBarSeconds * 1000;
    const fade = total * 0.12;
    const animation = Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: fade, useNativeDriver: true }),
      Animated.delay(total - fade * 2),
      Animated.timing(opacity, { toValue: 0, duration: fade, useNativeDriver: true }),
    ]);
    animation.start(({ finished }) => {
      if (finished) setIndex((index + 1) % topBarMessages.length);
    });
    return () => animation.stop();
  }, [index, opacity]);

  return (
    <View style={styles.topBar}>
      <Animated.Text numberOfLines={1} adjustsFontSizeToFit style={[styles.topBarText, { opacity }]}>
        {toUpper(topBarMessages[index])}
      </Animated.Text>
    </View>
  );
}

function SocialLink({ label, url, style, children }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      hitSlop={{ top: 8, bottom: 8 }}
      onPress={() => url && Linking.openURL(url)}
      style={[styles.socialLink, style]}
    >
      {children}
    </Pressable>
  );
}

export default function Header({ catalog, onHome, onCategory, onProduct, onSearch }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <View style={styles.header}>
      <TopBarMessage />

      <View style={styles.logoRow}>
        <View style={styles.menuButton}>
          <MenuButton isOpen={isMenuOpen} onPress={() => setIsMenuOpen(true)} />
        </View>
        <Pressable accessibilityRole="link" accessibilityLabel={`${shop.name}, ana sayfa`} onPress={onHome}>
          <Image source={require('../assets/images/logo.webp')} style={styles.logo} resizeMode="contain" />
        </Pressable>
        <View style={styles.social}>
          <SocialLink label="Instagram" url={socialLinks.instagram}>
            <InstagramIcon size={23} color={colors.primary} />
          </SocialLink>
          <SocialLink label="Facebook" url={socialLinks.facebook} style={styles.socialDivider}>
            <FacebookIcon size={23} color={colors.primary} />
          </SocialLink>
        </View>
      </View>

      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onSelect={onCategory} />

      <View style={styles.main}>
        <SearchBox catalog={catalog} onSearch={onSearch} onCategory={onCategory} onProduct={onProduct} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    zIndex: 1,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.menuLine,
    boxShadow: '0 2px 10px rgba(38, 34, 32, 0.1)',
  },
  topBar: {
    zIndex: 1,
    justifyContent: 'center',
    height: 24,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.06)',
  },
  topBarText: {
    color: colors.text,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  logoRow: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 14,
    paddingBottom: 10,
  },
  menuButton: {
    position: 'absolute',
    left: 12,
    top: 38,
  },
  main: {
    alignItems: 'center',
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  logo: {
    width: 132,
    height: 96,
  },
  social: {
    position: 'absolute',
    right: 8,
    top: 47,
    flexDirection: 'row',
  },
  socialLink: {
    justifyContent: 'center',
    height: 30,
    paddingHorizontal: 9,
  },
  socialDivider: {
    borderLeftWidth: 1,
    borderLeftColor: colors.menuLine,
  },
});
