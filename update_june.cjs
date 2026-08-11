const fs = require('fs');

const rawDomestic = {
  "INE040A01034": 149727224,
  "INE752E01010": 312022782,
  "INE154A01025": 303340607,
  "INE090A01021": 57517280,
  "INE522F01014": 174816417,
  "INE118A01012": 6260817,
  "INE237A01036": 154614519,
  "INE101A01026": 16614400,
  "INE860A01027": 46087035,
  "INE238A01034": 33672018,
  "INE009A01021": 42739573,
  "INE397D01024": 22772058,
  "INE585B01010": 2888495,
  "INE467B01029": 17700807,
  "INE010B01027": 19262784,
  "INE059A01026": 14351629,
  "INE089A01031": 13454581,
  "INE203G01027": 94857950,
  "INE768C01028": 22157154,
  "INE022Q01020": 84096110,
  "INE126A01031": 10126712,
  "INE410P01011": 1995914,
  "INE017A01032": 2205298,
  "INE736A01011": 2264603,
  "INE347G01014": 10008155,
  "INE925R01014": 9696747,
  "INE002S01010": 1619949,
  "INE725G01011": 287393,
  "INE288A01013": 100228,
  "INE121J01017": 865823,
  "INE536H01010": 464063,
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

// We only want to keep domestic equities that are in stockMaster or known
// INE347G01014 is newly added in June? Let's check what it is. 
// It's Muthoot Finance Limited? Or maybe something else. 
// I will include all of them in rawDomestic that look like Equity.
// Wait, I will keep all in rawDomestic from the filtered list in python.

const formatObject = (obj) => {
  return "{\n      " + Object.entries(obj).map(([k, v]) => `"${k}": ${v}`).join(",\n      ") + "\n    }";
};

let content = fs.readFileSync('src/components/PortfolioComparison.tsx', 'utf8');

// 1. Default comparison
content = content.replace(
  /const \[selectedComparison, setSelectedComparison\] = useState\('[^']+'\);/,
  "const [selectedComparison, setSelectedComparison] = useState('may-jun-2026');"
);

// 2. monthlyQuantities
const may2026Regex = /(may_2026: \{[\s\S]*?\n    \})/;
content = content.replace(may2026Regex, `$1,\n    jun_2026: ${formatObject(rawDomestic)}`);

// 3. comparisons array
const compRegex = /(\{ value: 'apr-may-2026', label: 'Apr → May', prev: 'apr_2026', curr: 'may_2026', year: 2026 \})/;
content = content.replace(compRegex, `$1,\n    { value: 'may-jun-2026', label: 'May → Jun', prev: 'may_2026', curr: 'jun_2026', year: 2026 }`);

// 4. monthEndDates
const monthEndDateRegex = /(may_2026: '31, 2026')/;
content = content.replace(monthEndDateRegex, `$1,\n    jun_2026: '30, 2026'`);

// 5. foreignMonthlyQuantities
const foreignMay2026Regex = /(may_2026: \{[\s\S]*?\n    \})\n  \};/g;
// Wait, there are multiple matches? No, only one foreignMonthlyQuantities
let matchForeign = content.match(/const foreignMonthlyQuantities = \{[\s\S]*?(may_2026: \{[\s\S]*?\n    \})\n  \};/);
if (matchForeign) {
  content = content.replace(matchForeign[1], `${matchForeign[1]},\n    jun_2026: ${formatObject(foreign)}`);
}

// 6. reitMonthlyQuantities
let matchReit = content.match(/const reitMonthlyQuantities = \{[\s\S]*?(may_2026: \{[\s\S]*?\n    \})\n  \};/);
if (matchReit) {
  content = content.replace(matchReit[1], `${matchReit[1]},\n    jun_2026: ${formatObject(reits)}`);
}

// 7. monthMap
const monthMapRegex = /(may_2026: 'May')/;
content = content.replace(monthMapRegex, `$1, jun_2026: 'June'`);

// 8. prepareChartData
content = content.replace(
  /const months = \[(.*?)'may_2026'\];/,
  "const months = [$1'may_2026', 'jun_2026'];"
);
content = content.replace(
  /const monthLabels = \[(.*?)'May26'\];/,
  "const monthLabels = [$1'May26', 'Jun26'];"
);

fs.writeFileSync('src/components/PortfolioComparison.tsx', content);
console.log("Updated PortfolioComparison.tsx successfully.");
