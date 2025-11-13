const fs = require('fs');
const path = require('path');

// Read all .lit.css.js files
const globs = [
  ...fs.readdirSync('.').filter(f => fs.statSync(f).isDirectory()).flatMap(dir => {
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.lit.css.js'));
    return files.map(f => path.join(dir, f));
  }),
  'shared/base/base.lit.css.js',
  'shared/base/form-item.base.lit.css.js'
];

// Extract all CSS variables
const allTokens = new Set();
const fileTokenMap = {};

globs.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(/--kat-[a-z0-9-]+/g) || [];
    matches.forEach(token => allTokens.add(token));
    if (matches.length > 0) {
      fileTokenMap[file] = [...new Set(matches)];
    }
  } catch (e) {
    // Skip files that don't exist
  }
});

// Categorize tokens
const categories = {
  color: [],
  spacing: [],
  typography: [],
  border: [],
  shadow: [],
  sizing: [],
  animation: [],
  layout: [],
  other: []
};

allTokens.forEach(token => {
  if (token.match(/background|^--kat-[a-z]+-color$|^--kat-font-color|^--kat-border-color-|^--kat-[a-z]+-[0-9]+$/)) {
    if (!token.includes('-width') && !token.includes('-height') && !token.includes('-size')) {
      categories.color.push(token);
    }
  }
  
  if (token.match(/padding|margin|gap|^--kat-space-|inset/)) {
    categories.spacing.push(token);
  }
  
  if (token.match(/font-|text-|letter-|line-height|^--kat-heading-|^--kat-body-[0-9]/)) {
    categories.typography.push(token);
  }
  
  if (token.match(/border-width|border-style|border-radius/)) {
    categories.border.push(token);
  }
  
  if (token.match(/shadow|elevation/)) {
    categories.shadow.push(token);
  }
  
  if (token.match(/^--kat-[a-z]+-width$|^--kat-[a-z]+-height$|^--kat-[a-z]+-size$/)) {
    categories.sizing.push(token);
  }
  
  if (token.match(/animation|transition|transform|duration|timing/)) {
    categories.animation.push(token);
  }
  
  if (token.match(/display|position|z-index|overflow|flex|grid|align|justify/)) {
    categories.layout.push(token);
  }
});

// Remove duplicates and categorize remaining
const categorized = new Set([...categories.color, ...categories.spacing, ...categories.typography, ...categories.border, ...categories.shadow, ...categories.sizing, ...categories.animation, ...categories.layout]);
allTokens.forEach(token => {
  if (!categorized.has(token)) {
    categories.other.push(token);
  }
});

// Find relevant files for each category
const findRelevantFiles = (tokens) => {
  const files = new Set();
  Object.entries(fileTokenMap).forEach(([file, fileTokens]) => {
    if (tokens.some(token => fileTokens.includes(token))) {
      files.add(file);
    }
  });
  return [...files].sort();
};

// Build output
const tokenGroups = Object.entries(categories)
  .filter(([_, tokens]) => tokens.length > 0)
  .map(([name, tokens]) => ({
    name,
    tokens: tokens.sort(),
    relevantFiles: findRelevantFiles(tokens)
  }));

const output = {
  tokenGroups
};

console.log(JSON.stringify(output, null, 2));
