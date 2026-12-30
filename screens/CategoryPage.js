import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { filterGroups, filterProducts, noFilters } from '../data/products';
import { colors, fonts, sidePadding } from '../theme';
import Breadcrumb from '../components/Breadcrumb';
import { FilterBar, FilterPanel } from '../components/Filters';
import Pagination from '../components/Pagination';
import ProductCard from '../components/ProductCard';

const pageSize = 12;
const gridGap = 12;

export default function CategoryPage({ catalog, categoryKey, initialFilters, onHome, onPageChange, onProduct }) {
  const { width, height } = useWindowDimensions();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters ?? noFilters);
  const [areFiltersOpen, setAreFiltersOpen] = useState(false);

  const category = catalog.categories.find((item) => item.key === categoryKey);
  const products = catalog.products.filter((product) => product.category === categoryKey);
  const visibleProducts = filterProducts(products, filters);
  const totalPages = Math.ceil(visibleProducts.length / pageSize);
  const shownProducts = visibleProducts.slice((page - 1) * pageSize, page * pageSize);
  const cardWidth = Math.floor((width - sidePadding * 2 - gridGap) / 2);

  const changeFilters = (next) => {
    setFilters(next);
    setPage(1);
  };

  const toggleFilter = (group, value) => {
    const chosen = filters[group];
    const next = chosen.includes(value) ? chosen.filter((item) => item !== value) : [...chosen, value];
    changeFilters({ ...filters, [group]: next });
  };

  const filterProps = { groups: filterGroups(category, products), filters, onToggle: toggleFilter };

  const changePage = (number) => {
    setPage(number);
    onPageChange();
  };

  return (
    <View style={[styles.page, { minHeight: height }]}>
      <Breadcrumb current={category.title} onHome={onHome} />

      <Text accessibilityRole="header" style={styles.title}>
        {category.heading} <Text style={styles.count}>({products.length} ürün)</Text>
      </Text>

      {category.hasFilters &&
        (categoryKey === 'yuzuk' ? (
          <FilterBar {...filterProps} />
        ) : (
          <FilterPanel
            {...filterProps}
            isOpen={areFiltersOpen}
            onOpenChange={setAreFiltersOpen}
            onClear={() => changeFilters(noFilters)}
          />
        ))}

      {visibleProducts.length === 0 && (
        <Text style={styles.empty}>
          {products.length === 0 ? 'Bu kategoride henüz ürün yok.' : 'Bu seçimde ürün yok.'}
        </Text>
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

      {totalPages > 0 && <Pagination page={page} totalPages={totalPages} onChange={changePage} />}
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
    marginBottom: 24,
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 32,
  },
  count: {
    fontFamily: 'System',
    fontSize: 16,
  },
  empty: {
    color: colors.text,
    fontSize: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: gridGap,
  },
});
