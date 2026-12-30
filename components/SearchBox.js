import { useEffect, useState } from 'react';
import { Image, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { searchProducts, suggestCategories, suggestProducts } from '../data/search';
import { colors, fonts } from '../theme';
import { formatPrice } from '../utils/text';
import { SearchIcon } from './Icons';

const searchHint = 'Ürünün adını yazınız.';

function Suggestions({ catalog, query, onCategory, onProduct, onSearch }) {
  const categories = suggestCategories(catalog, query);
  const results = searchProducts(catalog.products, query);

  if (categories.length === 0 && results.length === 0) {
    return (
      <View style={styles.list}>
        <Text style={styles.empty}>Bu isimde ürün yok.</Text>
      </View>
    );
  }

  const rowStyle = ({ pressed }) => [styles.row, pressed && styles.rowPressed];

  return (
    <View style={styles.list}>
      {categories.map((item) => (
        <Pressable key={item.group + item.name} accessibilityRole="link" onPress={() => onCategory(item)} style={rowStyle}>
          <Text style={styles.categoryName}>{item.name}</Text>
          <Text style={styles.group}>{item.group}</Text>
        </Pressable>
      ))}
      {suggestProducts(results).map((product) => (
        <Pressable key={product.id} accessibilityRole="link" onPress={() => onProduct(product.id)} style={rowStyle}>
          {product.image ? (
            <Image source={{ uri: product.image }} style={styles.photo} />
          ) : (
            <View style={styles.photo} />
          )}
          <View style={styles.product}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
          </View>
        </Pressable>
      ))}
      {results.length > 0 && (
        <Pressable accessibilityRole="button" onPress={onSearch} style={(state) => [rowStyle(state), styles.allRow]}>
          <Text style={styles.allText}>Tüm sonuçları gör ({results.length})</Text>
        </Pressable>
      )}
    </View>
  );
}

export default function SearchBox({ catalog, onSearch, onCategory, onProduct }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [hintLength, setHintLength] = useState(0);

  useEffect(() => {
    if (query) return undefined;
    const isFull = hintLength === searchHint.length;
    const timer = setTimeout(() => setHintLength(isFull ? 0 : hintLength + 1), isFull ? 4000 : 90);
    return () => clearTimeout(timer);
  }, [hintLength, query]);

  const leave = (openNext) => {
    Keyboard.dismiss();
    setIsOpen(false);
    setQuery('');
    openNext();
  };

  const submit = () => {
    const text = query.trim();
    if (text) leave(() => onSearch(text));
  };

  return (
    <>
      <View style={styles.search}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onSubmitEditing={submit}
          placeholder={searchHint.slice(0, hintLength)}
          placeholderTextColor="#757575"
          accessibilityLabel="Ürün ara"
          autoCorrect={false}
          returnKeyType="search"
        />
        <Pressable accessibilityRole="button" accessibilityLabel="Ara" hitSlop={8} onPress={submit} style={styles.button}>
          <SearchIcon size={14} color={colors.primary} />
        </Pressable>
      </View>

      {isOpen && catalog && query.trim() !== '' && (
        <Suggestions
          catalog={catalog}
          query={query}
          onCategory={(item) => leave(() => onCategory(item.categoryKey, item.filters))}
          onProduct={(id) => leave(() => onProduct(id))}
          onSearch={submit}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 180,
    height: 25,
    borderWidth: 1,
    borderColor: colors.menuLine,
    borderRadius: 13,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    paddingLeft: 13,
    paddingRight: 4,
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 13,
  },
  button: {
    justifyContent: 'center',
    paddingLeft: 8,
    paddingRight: 11,
  },
  list: {
    alignSelf: 'stretch',
    overflow: 'hidden',
    marginTop: 8,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e6dbd2',
    borderRadius: 14,
    backgroundColor: colors.surface,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 44,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  rowPressed: {
    backgroundColor: colors.primaryLight,
  },
  categoryName: {
    flex: 1,
    color: colors.strongText,
    fontSize: 14,
    fontWeight: '600',
  },
  group: {
    color: '#767676',
    fontSize: 12,
  },
  photo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.beige,
  },
  product: {
    flex: 1,
  },
  productName: {
    color: colors.strongText,
    fontSize: 14,
  },
  price: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  allRow: {
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.softLine,
  },
  allText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    color: colors.strongText,
    fontSize: 14,
  },
});
