import { Image, Linking, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { findSimilar } from '../data/products';
import { phoneUrl } from '../data/shop';
import { colors, fonts, sidePadding } from '../theme';
import { formatPrice, toUpper } from '../utils/text';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';

const gridGap = 12;

function Spec({ name, value }) {
  return (
    <View style={styles.spec}>
      <Text style={styles.specName}>{toUpper(name)}</Text>
      <Text style={styles.specValue}>{value}</Text>
    </View>
  );
}

export default function ProductPage({ catalog, product, onBack, onHome, onCategory, onProduct }) {
  const { width } = useWindowDimensions();
  const cardWidth = Math.floor((width - sidePadding * 2 - gridGap) / 2);

  const category = catalog.categories.find((item) => item.key === product.category);
  const material = category.materialOptions.find((option) => option.value === product.material)?.label;
  const tags = category.tagOptions.filter((option) => product.tags.includes(option.value)).map((option) => option.label);
  const similar = findSimilar(product, catalog.products);
  const isSoldOut = product.inStock === false;

  return (
    <View style={styles.page}>
      <Pressable accessibilityRole="button" hitSlop={8} onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>‹ Geri</Text>
      </Pressable>

      <View style={styles.breadcrumb}>
        <Pressable accessibilityRole="link" hitSlop={8} onPress={onHome}>
          <Text style={styles.crumb}>Ana Sayfa</Text>
        </Pressable>
        <Text style={styles.crumb}>›</Text>
        <Pressable accessibilityRole="link" hitSlop={8} onPress={() => onCategory(category.key)}>
          <Text style={styles.crumb}>{category.title}</Text>
        </Pressable>
        <Text style={styles.crumb}>›</Text>
        <Text style={[styles.crumb, styles.crumbCurrent]}>{product.name}</Text>
      </View>

      <View style={styles.photoBox}>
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
      </View>

      <Text accessibilityRole="header" style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{formatPrice(product.price)}</Text>
      <Text style={styles.description}>{product.description || 'Ürün açıklaması yakında eklenecek.'}</Text>

      <View style={styles.specs}>
        <Spec name="Kategori" value={category.title} />
        {material && <Spec name="Materyal" value={material} />}
        {tags.length > 0 && <Spec name="Özellikler" value={tags.join(', ')} />}
      </View>

      <Text style={styles.note}>Stok ve fiyat bilgisi için mağazamıza ulaşabilirsiniz.</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Mağazayı telefonla arar"
        onPress={() => Linking.openURL(phoneUrl)}
        style={({ pressed }) => [styles.contact, pressed && styles.contactPressed]}
      >
        {({ pressed }) => (
          <Text style={[styles.contactText, pressed && styles.contactTextPressed]}>{toUpper('Mağazaya Ulaşın')}</Text>
        )}
      </Pressable>

      {similar.length > 0 && (
        <View style={styles.similar}>
          <SectionTitle>Benzer Ürünler</SectionTitle>
          <View style={styles.grid}>
            {similar.map((other) => (
              <ProductCard
                key={other.id}
                product={other}
                width={cardWidth}
                photoRatio={325 / 410}
                onPress={() => onProduct(other.id)}
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 12,
    paddingBottom: 60,
    paddingHorizontal: sidePadding,
    backgroundColor: colors.surface,
  },
  back: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 36,
    paddingRight: 16,
  },
  backText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  breadcrumb: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 9,
    rowGap: 4,
    marginTop: 4,
    marginBottom: 20,
  },
  crumb: {
    color: colors.ink,
    fontSize: 14,
  },
  crumbCurrent: {
    flexShrink: 1,
    fontWeight: '600',
  },
  photoBox: {
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 1,
    overflow: 'hidden',
    marginBottom: 28,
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
    fontSize: 16,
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
    fontSize: 13,
  },
  name: {
    marginBottom: 10,
    color: colors.ink,
    fontFamily: fonts.headingBold,
    fontSize: 29,
    lineHeight: 35,
  },
  price: {
    marginBottom: 22,
    color: colors.ink,
    fontSize: 25,
    fontWeight: '700',
  },
  description: {
    marginBottom: 26,
    color: colors.ink,
    fontSize: 16,
    lineHeight: 27,
  },
  specs: {
    marginBottom: 26,
    borderTopWidth: 1,
    borderTopColor: colors.softLine,
  },
  spec: {
    flexDirection: 'row',
    gap: 16,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.softLine,
  },
  specName: {
    width: 115,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 21,
    letterSpacing: 1,
  },
  specValue: {
    flex: 1,
    color: colors.ink,
    fontSize: 16,
    lineHeight: 21,
  },
  note: {
    marginBottom: 16,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  contact: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 28,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  contactPressed: {
    backgroundColor: colors.primary,
  },
  contactText: {
    color: colors.primary,
    fontSize: 14,
    letterSpacing: 0.8,
  },
  contactTextPressed: {
    color: colors.surface,
  },
  similar: {
    marginTop: 60,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: gridGap,
  },
});
