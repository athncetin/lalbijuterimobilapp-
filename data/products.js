import { useCallback, useEffect, useState } from 'react';

const apiUrl = process.env.EXPO_PUBLIC_API_URL;

const optimized = (url) => url?.replace('/upload/', '/upload/c_limit,w_900,f_auto,q_auto/');

const toProduct = (item) => ({
  id: item._id,
  name: item.name,
  price: item.price,
  category: item.category,
  material: item.material,
  tags: item.tags,
  description: item.description,
  inStock: item.inStock,
  image: optimized(item.images?.[0]?.url),
});

const toCategories = ({ categories, labels }) =>
  Object.entries(categories).map(([key, category]) => ({
    key,
    title: category.title,
    heading: category.heading,
    hasFilters: category.filters === true,
    tagOptions: category.tags.map((value) => ({ value, label: category.tagFilterNames[value] })),
    materialOptions: category.materials.map((value) => ({ value, label: labels.materials[value] })),
  }));

async function readJson(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(apiUrl + path, { signal: controller.signal });
    if (!response.ok) throw new Error(`${path} could not be loaded`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function loadCatalog() {
  const [list, options] = await Promise.all([readJson('/api/products'), readJson('/api/options')]);
  return {
    products: list.map(toProduct).sort((a, b) => (a.id < b.id ? -1 : 1)),
    categories: toCategories(options),
  };
}

export function pickFeatured({ products, categories }) {
  const groups = categories.map(({ key }) => products.filter((product) => product.category === key));
  return {
    bestSellers: [...groups.map((group) => group[0]), ...groups.slice(0, 4).map((group) => group[1])].filter(Boolean),
    newProducts: groups.slice(0, 5).map((group) => group.at(-1)).filter(Boolean),
  };
}

export const noFilters = { tags: [], materials: [] };

export function filterProducts(products, { tags, materials }) {
  return products.filter(
    (product) =>
      (tags.length === 0 || tags.some((tag) => product.tags.includes(tag))) &&
      (materials.length === 0 || materials.includes(product.material))
  );
}

export function filterGroups(category, products) {
  const withCount = (options, matches) =>
    options.map((option) => ({ ...option, count: products.filter((product) => matches(product, option.value)).length }));

  return [
    { key: 'tags', title: 'Kategori', options: withCount(category.tagOptions, (product, tag) => product.tags.includes(tag)) },
    {
      key: 'materials',
      title: 'Materyal',
      options: withCount(category.materialOptions, (product, material) => product.material === material),
    },
  ].filter((group) => group.options.length > 0);
}

export function findSimilar(product, products) {
  const score = (other) =>
    (other.material === product.material ? 2 : 0) + other.tags.filter((tag) => product.tags.includes(tag)).length;

  return products
    .filter((other) => other.category === product.category && other.id !== product.id)
    .sort((a, b) => score(b) - score(a) || Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
    .slice(0, 4);
}

export function useCatalog() {
  const [catalog, setCatalog] = useState(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      setCatalog(await loadCatalog());
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { catalog, failed, reload: load };
}
