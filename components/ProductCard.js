import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';
import { formatPrice } from '../utils/text';

export default function ProductCard({ product, width, photoRatio, onPress }) {
  const isSoldOut = product.inStock === false;

  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={({ pressed }) => [styles.card, { width }, pressed && styles.cardPressed]}
    >
      <View style={[styles.photoBox, { aspectRatio: photoRatio }]}>
        {product.image ? (
          <Image
            source={{ uri: product.image }}
            accessibilityLabel={product.name}
            resizeMode="cover"
            style={[styles.photo, isSoldOut && styles.photoSoldOut]}
          />
        ) : (
          <Text style={styles.noPhoto}>Fotoğraf eklenecek</Text>
        )}
        {isSoldOut && <Text style={styles.soldOut}>Tükendi</Text>}
        <Text style={styles.view}>Ürünü İncele</Text>
      </View>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{formatPrice(product.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.softLine,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  cardPressed: {
    opacity: 0.8,
  },
  photoBox: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: colors.photoEmpty,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoSoldOut: {
    opacity: 0.45,
  },
  noPhoto: {
    color: colors.photoEmptyText,
    fontSize: 13,
  },
  soldOut: {
    position: 'absolute',
    top: 12,
    left: 12,
    overflow: 'hidden',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 13,
    backgroundColor: 'rgba(59, 35, 82, 0.85)',
    color: colors.surface,
    fontSize: 12,
  },
  view: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    paddingVertical: 7,
    backgroundColor: 'rgba(59, 35, 82, 0.38)',
    color: colors.surface,
    fontSize: 12,
    letterSpacing: 0.7,
    textAlign: 'center',
  },
  name: {
    flexGrow: 1,
    paddingTop: 11,
    paddingHorizontal: 12,
    color: colors.strongText,
    fontSize: 15,
    lineHeight: 20,
  },
  price: {
    paddingTop: 14,
    paddingBottom: 14,
    paddingHorizontal: 12,
    color: colors.primary,
    fontSize: 17,
    fontWeight: '700',
  },
});
