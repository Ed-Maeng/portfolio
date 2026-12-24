// Loads every file in assets/icons. To add a technology, drop in an SVG and
// use its file name here if it differs from the lowercase label.
const files = import.meta.glob<string>('../assets/icons/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
});

const fileNames: Record<string, string> = {
  'Azure Functions': 'azure-functions',
  'C#': 'csharp',
  'C++': 'cplusplus',
  'Cosmos DB': 'cosmosdb',
};

export function iconFor(label: string): string {
  const name = fileNames[label] ?? label.toLowerCase();
  const url = files[`../assets/icons/${name}.svg`];
  if (!url) {
    throw new Error(`No icon for "${label}" in src/assets/icons`);
  }
  return url;
}
