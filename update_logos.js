import fs from 'fs';
import path from 'path';

const storesPath = './src/data/stores.json';
const stores = JSON.parse(fs.readFileSync(storesPath, 'utf8'));

const updatedStores = stores.map(store => {
  // Sanitize name for filename: remove special characters, keep spaces or replace with hyphens?
  // User said "store ke name se hi", so I'll keep it simple but safe.
  // I'll use the exact name and append .png
  const fileName = `${store.name}.png`;
  return {
    ...store,
    logo: `/logos/${encodeURIComponent(fileName)}`
  };
});

fs.writeFileSync(storesPath, JSON.stringify(updatedStores, null, 2));
console.log('Updated stores.json with new logo paths.');
