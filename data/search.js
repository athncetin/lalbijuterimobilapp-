const plainLetters = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };

const simplify = (text) =>
  text
    .replace(/[Iİ]/g, 'i')
    .toLowerCase()
    .replace(/[çğıöşü]/g, (letter) => plainLetters[letter]);

export function matchesSearch(text, query) {
  const words = simplify(query)
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length > 4 ? word.replace(/(ler|lar)$/, '') : word));
  const simpleText = simplify(text);
  return words.length > 0 && words.every((word) => simpleText.includes(word));
}

export const searchProducts = (products, query) => products.filter((product) => matchesSearch(product.name, query));

const noFilters = { tags: [], materials: [] };

export function suggestCategories({ categories, products }, query) {
  const all = categories.flatMap((category) => {
    const own = products.filter((product) => product.category === category.key);
    const whole = { categoryKey: category.key, name: category.title, text: category.title, group: 'Kategori', filters: noFilters };
    if (!category.hasFilters) return [whole];

    const tags = category.tagOptions
      .filter((option) => own.some((product) => product.tags.includes(option.value)))
      .map((option) => ({
        categoryKey: category.key,
        name: option.label,
        text: `${option.label} ${category.title}`,
        group: category.title,
        filters: { ...noFilters, tags: [option.value] },
      }));
    const materials = category.materialOptions
      .filter((option) => own.some((product) => product.material === option.value))
      .map((option) => ({
        categoryKey: category.key,
        name: `${option.label} ${category.title}`,
        text: `${option.label} ${category.title}`,
        group: category.title,
        filters: { ...noFilters, materials: [option.value] },
      }));
    return [whole, ...tags, ...materials];
  });
  return all.filter((item) => matchesSearch(item.text, query)).slice(0, 5);
}

export function suggestProducts(results, limit = 5) {
  const seen = new Set();
  const firsts = results.filter((product) => !seen.has(product.category) && seen.add(product.category));
  const others = results.filter((product) => !firsts.includes(product));
  return [...firsts, ...others].slice(0, limit);
}
