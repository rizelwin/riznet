export function generateTagsSchema(tags: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: tags.map((tag, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tag,
      url: `https://riznetofficial.com/artikel?tag=${tag.toLowerCase().replace(/\s+/g, '-')}`,
    })),
  };
}