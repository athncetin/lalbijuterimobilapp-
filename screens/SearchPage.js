import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { searchProducts } from '../data/search';
import { colors, fonts, sidePadding } from '../theme';
import Breadcrumb from '../components/Breadcrumb';
import { Chip } from '../components/Filters';
import Pagination from '../components/Pagination';
import ProductCard from '../components/ProductCard';

const pageSize = 12;
const gridGap = 12;

export default function SearchPage({ catalog, query, onHome, onPageChange, onProduct }) {
  const { width, height } = useWindowDimensions();
  const [chosenKey, setChosenKey] = useState('all');
  const [page, setPage] = useState(1);

  const results = searchProducts(catalog.products, query);
  const inCategory = (key) => results.filter((product) => product.category === key);
  const options = [
    { value: 'all', label: 'Tümü', count: results.length },
    ...catalog.categories.map(({ key, title }) => ({ value: key, label: title, count: inCategory(key).length })),
  ].filter((option) => option.count > 0);

  const visibleProducts = chosenKey === 'all' ? results : inCategory(chosenKey);
  const totalPages = Math.ceil(visibleProducts.length / pageSize);
  const shownProducts = visibleProducts.slice((page - 1) * pageSize, page * pageSize);
  const cardWidth = Math.floor((width - sidePadding * 2 - gridGap) / 2);

  return (
    <View style={[styles.page, { minHeight: height }]}>
      <Breadcrumb current="Arama" onHome={onHome} />

      <Text accessibilityRole="header" style={styles.title}>
        “{query}” için {results.length} ürün
      </Text>

      {results.length === 0 ? (
        <Text style={styles.empty}>Bu isimde ürün yok.</Text>
      ) : (
        <View style={styles.chips}>
          {options.map((option) => (
            <Chip
              key={option.value}
              option={option}
              isChosen={option.value === chosenKey}
              onPress={() => {
                setChosenKey(option.value);
                setPage(1);
              }}
            />
          ))}
        </View>
      )}

      <View style={styles.grid}>
        {shownProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            width={cardWidth}
            photoRatio={325 / 410}
            onPress={() => onProduct(product.id)}
          />
        ))}
      </View>

      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={(number) => {
            setPage(number);
            onPageChange();
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingBottom: 60,
    paddingHorizontal: sidePadding,
    backgroundColor: colors.surface,
  },
  title: {
    marginBottom: 20,
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 28,
  },
  empty: {
    color: colors.text,
    fontSize: 15,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: gridGap,
  },
});
