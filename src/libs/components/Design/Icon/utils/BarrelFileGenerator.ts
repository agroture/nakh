import * as fs from 'fs';
import * as path from 'path';

// Configuration
const ICONS_DIR = '../IconPack'; // Adjust this path to your icons directory
const BARREL_FILE = path.join(ICONS_DIR, 'index.tsx'); // Output barrel file

// Read all icon files
const files = fs
  .readdirSync(ICONS_DIR)
  .filter(file => file.endsWith('.tsx') && file !== 'index.tsx')
  .sort();

// Generate the barrel file content
let output = '// Auto-generated barrel file for icon exports\n\n';

// Generate exports
files.forEach(file => {
  const fileName = file.replace('.tsx', '');
  const filePath = `./${fileName}`;

  output += `export * from '${filePath}';\n`;
});

// Write to file
fs.writeFileSync(BARREL_FILE, output);

console.log(`✓ Barrel file generated successfully at ${BARREL_FILE}`);
console.log(`✓ Exported ${files.length} icon components`);
