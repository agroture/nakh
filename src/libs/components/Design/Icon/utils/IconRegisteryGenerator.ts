import * as fs from 'fs';

// Configuration
const ICONS_DIR = '../IconPack'; // Adjust this path to your icons directory
const OUTPUT_FILE = '../IconRegistery.tsx'; // Output file path

const ICON_PACK_IMPORT = './IconPack'; // Path to barrel file
const TYPES_IMPORT = './generic'; // Path to generic types file

// Variant suffix mapping
const VARIANT_MAP: Record<string, string> = {
  DoutoneIcon: 'doutone',
  RegularIcon: 'regular',
  TwotoneIcon: 'twotone',
  BulkIcon: 'bulk',
  SolidIcon: 'solid',
  FillIcon: 'fill',
};

type IconMap = Record<string, Record<string, string>>;

// Read all files in the directory
const files = fs
  .readdirSync(ICONS_DIR)
  .filter(file => file.endsWith('.tsx') && file !== 'index.tsx');

// Parse icon names and weights
const iconMap: IconMap = {};

files.forEach(file => {
  const fileName = file.replace('.tsx', '');

  // Extract base name and weight
  let baseName: string | undefined;
  let weight: string = 'default';

  // Find matching variant suffix
  for (const [suffix, variant] of Object.entries(VARIANT_MAP)) {
    if (fileName.endsWith(suffix)) {
      baseName = fileName.slice(0, -suffix.length);
      weight = variant;
      break;
    }
  }

  // Fallback: no weight suffix found, use the whole name as base
  if (!baseName) {
    baseName = fileName.replace('Icon', '');
  }

  // Initialize if not exists
  if (!iconMap[baseName]) {
    iconMap[baseName] = {};
  }

  // Add the icon with its weight
  iconMap[baseName][weight] = fileName;
});

// Generate the output file content
let output = '// Auto-generated icon object\n';

// Generate imports
output += 'import {\n';
const allIcons = files.map(f => f.replace('.tsx', '')).sort();
allIcons.forEach(iconName => {
  output += `  ${iconName},\n`;
});
output += `} from '${ICON_PACK_IMPORT}';\n\n`;

// Generate the Icon object with proper typing
output += 'export const Icons = {\n';

const sortedKeys = Object.keys(iconMap).sort();
sortedKeys.forEach((baseName, index) => {
  const weights = iconMap[baseName];
  const weightKeys = Object.keys(weights);

  if (weightKeys.length === 1) {
    // Single weight - use directly
    const iconName = weights[weightKeys[0]];
    output += `  ${baseName}: ${iconName}`;
  } else {
    // Multiple weights - create nested object
    output += `  ${baseName}: {\n`;
    weightKeys.forEach((weight, wIndex) => {
      const iconName = weights[weight];
      output += `    ${weight}: ${iconName}`;
      if (wIndex < weightKeys.length - 1) output += ',';
      output += '\n';
    });
    output += '  }';
  }

  if (index < sortedKeys.length - 1) output += ',';
  output += '\n';
});

output += '};\n';

// Write to file
fs.writeFileSync(OUTPUT_FILE, output);

console.log(`✓ Icon object generated successfully at ${OUTPUT_FILE}`);
console.log(
  `✓ Processed ${files.length} icons into ${sortedKeys.length} base icons`,
);
console.log(
  `✓ Imports: ${ICON_PACK_IMPORT} (icons) and ${TYPES_IMPORT} (types)`,
);
