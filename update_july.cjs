const fs = require('fs');

const rawDomestic = {
  "INE040A01034": 149727224,
  "INE752E01010": 312022782,
  "INE154A01025": 303340607,
  "INE090A01021": 57517280,
  "INE522F01014": 175844157,
  "INE118A01012": 6352676,
  "INE860A01027": 46663705,
  "INE237A01036": 154614519,
  "INE101A01026": 16614400,
  "INE009A01021": 42739573,
  "INE397D01024": 22772058,
  "INE467B01029": 17700807,
  "INE585B01010": 2913495,
  "INE238A01034": 33672018,
  "INE010B01027": 19262784,
  "INE059A01026": 14351629,
  "INE089A01031": 14299581,
  "INE203G01027": 105466149,
  "INE768C01028": 22157154,
  "INE022Q01020": 84096110,
  "INE126A01031": 10537979,
  "INE347G01014": 15165733,
  "INE410P01011": 1995914,
  "INE736A01011": 2264603,
  "INE017A01032": 2205298,
  "INE925R01014": 9696747,
  "INE002S01010": 1943675,
  "INE725G01011": 287393,
  "INE288A01013": 106273,
  "INE121J01017": 865823,
  "INE536H01010": 803146,
  "INE277A01016": 47293,
  "INE317F01035": 151687
};

const foreign = {
  "US02079K3059": 1889757,
  "US30303M1027": 591056,
  "US0231351067": 1390648,
  "US5949181045": 733019
};

const reits = {
  "INE041025011": 83312247,
  "INE0FDU25010": 68921742,
  "INE0CCU25019": 870684
};

const formatObject = (obj) => {
  return "{\n      " + Object.entries(obj).map(([k, v]) => `"${k}": ${v}`).join(",\n      ") + "\n    }";
};

let content = fs.readFileSync('src/components/PortfolioComparison.tsx', 'utf8');

// 1. Default comparison
content = content.replace(
  /const \[selectedComparison, setSelectedComparison\] = useState\('[^']+'\);/,
  "const [selectedComparison, setSelectedComparison] = useState('jun-jul-2026');"
);

// 2. monthlyQuantities
const jun2026Regex = /(jun_2026: \{[\s\S]*?\n    \})/;
content = content.replace(jun2026Regex, `$1,\n    jul_2026: ${formatObject(rawDomestic)}`);

// 3. comparisons array
const compRegex = /(\{ value: 'may-jun-2026', label: 'May → Jun', prev: 'may_2026', curr: 'jun_2026', year: 2026 \})/;
content = content.replace(compRegex, `$1,\n    { value: 'jun-jul-2026', label: 'Jun → Jul', prev: 'jun_2026', curr: 'jul_2026', year: 2026 }`);

// 4. monthEndDates
const monthEndDateRegex = /(jun_2026: '30, 2026')/;
content = content.replace(monthEndDateRegex, `$1,\n    jul_2026: '31, 2026'`);

// 5. foreignMonthlyQuantities
let matchForeign = content.match(/const foreignMonthlyQuantities = \{[\s\S]*?(jun_2026: \{[\s\S]*?\n    \})\n  \};/);
if (matchForeign) {
  content = content.replace(matchForeign[1], `${matchForeign[1]},\n    jul_2026: ${formatObject(foreign)}`);
}

// 6. reitMonthlyQuantities
let matchReit = content.match(/const reitMonthlyQuantities = \{[\s\S]*?(jun_2026: \{[\s\S]*?\n    \})\n  \};/);
if (matchReit) {
  content = content.replace(matchReit[1], `${matchReit[1]},\n    jul_2026: ${formatObject(reits)}`);
}

// 7. monthMap
const monthMapRegex = /(jun_2026: 'June')/g;
content = content.replace(monthMapRegex, `$1, jul_2026: 'July'`);

// 8. prepareChartData
content = content.replace(
  /const months = \[(.*?)'jun_2026'\];/,
  "const months = [$1'jun_2026', 'jul_2026'];"
);
content = content.replace(
  /const monthLabels = \[(.*?)'Jun26'\];/,
  "const monthLabels = [$1'Jun26', 'Jul26'];"
);

fs.writeFileSync('src/components/PortfolioComparison.tsx', content);
console.log("Updated PortfolioComparison.tsx successfully for July.");
