import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { pickFeatured } from '../data/products';
import { colors, sidePadding } from '../theme';
import ProductCard from './ProductCard';
import SectionTitle from './SectionTitle';

const columnGap = 14;

export default function FeaturedProducts({ catalog, onProduct }) {
  const { width } = useWindowDimensions();
  const { bestSellers, newProducts } = pickFeatured(catalog);
  const fullWidth = width - sidePadding * 2;
  const halfWidth = Math.floor((fullWidth - columnGap) / 2);

  return (
    <View style={styles.section}>
      <SectionTitle>Çok Satanlar</SectionTitle>
      <View style={[styles.grid, styles.bestGrid]}>
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            width={halfWidth}
            photoRatio={4 / 6.2}
            onPress={() => onProduct(product.id)}
          />
        ))}
      </View>

      <SectionTitle>Yeni Gelenler</SectionTitle>
      <View style={styles.grid}>
        {newProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            width={index === 0 ? fullWidth : halfWidth}
            photoRatio={1}
            onPress={() => onProduct(product.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingTop: 40,
    paddingBottom: 56,
    paddingHorizontal: sidePadding,
    backgroundColor: colors.surface,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap,
    rowGap: 14,
  },
  bestGrid: {
    marginBottom: 40,
    rowGap: 28,
  },
});
