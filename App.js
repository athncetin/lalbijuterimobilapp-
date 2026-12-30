import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { BackHandler, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import CatalogMessage from './components/CatalogMessage';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import { useCatalog } from './data/products';
import CategoryPage from './screens/CategoryPage';
import ProductPage from './screens/ProductPage';
import SearchPage from './screens/SearchPage';
import { colors, fontFiles } from './theme';

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  const { catalog, failed, reload } = useCatalog();
  const [page, setPage] = useState({ name: 'home', id: 0 });
  const [openProducts, setOpenProducts] = useState([]);
  const scrollRef = useRef(null);
  const contentTop = useRef(0);

  const openPage = (next) => {
    setOpenProducts([]);
    setPage((current) => ({ ...next, id: current.id + 1 }));
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };
  const openHome = () => openPage({ name: 'home' });
  const openCategory = (categoryKey, filters) => openPage({ name: 'category', categoryKey, filters });
  const openSearch = (query) => openPage({ name: 'search', query });
  const openProduct = (id) => setOpenProducts((current) => [...current, id]);
  const closeProduct = () => setOpenProducts((current) => current.slice(0, -1));
  const scrollToContent = () => scrollRef.current?.scrollTo({ y: contentTop.current, animated: true });

  useEffect(() => {
    if (page.name === 'home' && openProducts.length === 0) return undefined;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (openProducts.length > 0) closeProduct();
      else openHome();
      return true;
    });
    return () => subscription.remove();
  }, [page, openProducts]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const pageProps = { catalog, onHome: openHome, onPageChange: scrollToContent, onProduct: openProduct };
  let content = <CatalogMessage failed={failed} onRetry={reload} />;
  if (catalog && page.name === 'home') {
    content = <FeaturedProducts catalog={catalog} onProduct={openProduct} />;
  } else if (catalog && page.name === 'category') {
    content = <CategoryPage key={page.id} {...pageProps} categoryKey={page.categoryKey} initialFilters={page.filters} />;
  } else if (catalog) {
    content = <SearchPage key={page.id} {...pageProps} query={page.query} />;
  }

  const header = (
    <Header catalog={catalog} onHome={openHome} onCategory={openCategory} onProduct={openProduct} onSearch={openSearch} />
  );
  const product = catalog?.products.find((item) => item.id === openProducts.at(-1));

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen} edges={['top']}>
        <View style={styles.page}>
          <ScrollView
            ref={scrollRef}
            style={styles.page}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            accessibilityElementsHidden={Boolean(product)}
            importantForAccessibility={product ? 'no-hide-descendants' : 'auto'}
          >
            {header}
            {page.name === 'home' && <Hero onExplore={scrollToContent} />}
            <View
              style={styles.content}
              onLayout={(event) => {
                contentTop.current = event.nativeEvent.layout.y;
              }}
            >
              {content}
            </View>
            <Footer />
          </ScrollView>

          {product && (
            <ScrollView
              key={openProducts.length}
              style={styles.productScreen}
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              {header}
              <View style={styles.content}>
                <ProductPage
                  catalog={catalog}
                  product={product}
                  onBack={closeProduct}
                  onHome={openHome}
                  onCategory={openCategory}
                  onProduct={openProduct}
                />
              </View>
              <Footer />
            </ScrollView>
          )}
        </View>
      </SafeAreaView>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    backgroundColor: colors.surface,
  },
  productScreen: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.surface,
  },
});
