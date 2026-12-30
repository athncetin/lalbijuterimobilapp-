import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { shop } from '../data/shop';
import { colors, fonts } from '../theme';
import { toUpper } from '../utils/text';

const photoHeight = 210;
const photoRatio = 2;

function HeroPhoto({ image, isActive }) {
  const { width } = useWindowDimensions();
  const opacity = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: isActive ? 1 : 0, duration: 600, useNativeDriver: true }).start();
  }, [isActive, opacity]);

  const photoWidth = Math.max(width, photoHeight * photoRatio);
  const left = (width - photoWidth) * image.position;

  return (
    <Animated.Image
      source={image.source}
      resizeMode="cover"
      accessible={isActive}
      accessibilityLabel={image.alt}
      accessibilityElementsHidden={!isActive}
      importantForAccessibility={isActive ? 'yes' : 'no'}
      style={[styles.photo, { width: photoWidth, left, opacity }]}
    />
  );
}

export default function Hero({ onExplore }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View style={styles.hero}>
      <View style={styles.photoBox}>
        {shop.heroImages.map((image, index) => (
          <HeroPhoto key={image.alt} image={image} isActive={index === activeIndex} />
        ))}

        <View style={styles.content} pointerEvents="box-none">
          <Text accessibilityRole="header" style={styles.title}>{shop.heroTitle}</Text>
          <Text style={styles.text}>{shop.heroText}</Text>
          <Pressable
            accessibilityRole="button"
            hitSlop={6}
            onPress={onExplore}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            {({ pressed }) => (
              <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
                {toUpper(shop.heroButton)}  →
              </Text>
            )}
          </Pressable>
        </View>

        <View style={styles.dots}>
          {shop.heroImages.map((image, index) => (
            <Pressable
              key={image.alt}
              accessibilityRole="button"
              accessibilityLabel={`${index + 1}. görseli göster`}
              accessibilityState={{ selected: index === activeIndex }}
              hitSlop={{ top: 8, bottom: 14, left: 6, right: 6 }}
              onPress={() => setActiveIndex(index)}
              style={[styles.dot, index === activeIndex && styles.dotActive]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: 14,
    backgroundColor: colors.beige,
  },
  photoBox: {
    height: photoHeight,
    overflow: 'hidden',
  },
  photo: {
    position: 'absolute',
    top: 0,
    height: photoHeight,
  },
  dots: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    boxShadow: '0 0 4px rgba(60, 40, 30, 0.45)',
  },
  dotActive: {
    backgroundColor: colors.surface,
  },
  content: {
    position: 'absolute',
    top: 0,
    bottom: 8,
    left: 16,
    width: '42%',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  title: {
    marginBottom: 6,
    color: colors.primary,
    fontFamily: fonts.headingItalic,
    fontSize: 26,
    lineHeight: 28,
  },
  text: {
    marginBottom: 12,
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 14,
    lineHeight: 17,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  buttonPressed: {
    backgroundColor: colors.primary,
  },
  buttonText: {
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 11,
    letterSpacing: 0.8,
  },
  buttonTextPressed: {
    color: colors.surface,
  },
});
