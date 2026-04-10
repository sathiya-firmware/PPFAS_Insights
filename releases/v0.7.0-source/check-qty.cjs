const fs = require('fs');
const content = fs.readFileSync('src/components/PortfolioComparison.tsx', 'utf8');

const janMatch = content.match(/jan_2026:\s*{([^}]+)}/);
const febMatch = content.match(/feb_2026:\s*{([^}]+)}/);

const extractIsins = (block) => {
  const matches = [...block.matchAll(/\"(INE[A-Z0-9]+)\"/g)];
  return matches.map(m => m[1]);
};

const janIsins = extractIsins(janMatch[1]);
const febIsins = extractIsins(febMatch[1]);

const diffJan = janIsins.filter(isin => !febIsins.includes(isin));
const diffFeb = febIsins.filter(isin => !janIsins.includes(isin));

console.log('In Jan but not Feb:', diffJan);
console.log('In Feb but not Jan:', diffFeb);
