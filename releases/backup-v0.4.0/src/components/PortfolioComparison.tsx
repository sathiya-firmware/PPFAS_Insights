import React, { useState } from 'react';
import { ArrowUpDown, TrendingUp, TrendingDown, X, BarChart3, Copy, Check } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../utils/storage';

const PortfolioComparison = () => {
  const [selectedComparison, setSelectedComparison] = useState('nov-dec');
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('desc');
  const [isEditMode, setIsEditMode] = useState(false);
  const [copiedStock, setCopiedStock] = useState(null);
  const [showAllColumns, setShowAllColumns] = useState(true);
  const [selectedStock, setSelectedStock] = useState(null);
  const [chartType, setChartType] = useState('line');
  const [isLoading, setIsLoading] = useState(true);
  
  // Load prices from persistent storage on mount
  const [editablePrices, setEditablePrices] = useState({});

  // Load data from persistent storage on mount
  React.useEffect(() => {
    const loadPrices = async () => {
      try {
        const result = await window.storage.get('portfolio-prices');
        if (result && result.value) {
          setEditablePrices(JSON.parse(result.value));
        }
      } catch (error) {
        console.log('No existing price data found, starting fresh');
      } finally {
        setIsLoading(false);
      }
    };
    loadPrices();
  }, []);

  // Stock master list with basic info
  const stockMaster = [
    { name: "HDFC Bank Limited", isin: "INE040A01034" },
    { name: "Bajaj Holdings & Investment Limited", isin: "INE118A01012" },
    { name: "Power Grid Corporation of India Limited", isin: "INE752E01010" },
    { name: "Coal India Limited", isin: "INE522F01014" },
    { name: "ICICI Bank Limited", isin: "INE090A01021" },
    { name: "ITC Limited", isin: "INE154A01025" },
    { name: "Kotak Mahindra Bank Limited", isin: "INE237A01028" },
    { name: "Maruti Suzuki India Limited", isin: "INE585B01010" },
    { name: "Mahindra & Mahindra Limited", isin: "INE101A01026" },
    { name: "Axis Bank Limited", isin: "INE238A01034" },
    { name: "HCL Technologies Limited", isin: "INE860A01027" },
    { name: "Infosys Limited", isin: "INE009A01021" },
    { name: "Dr. Reddy's Laboratories Limited", isin: "INE089A01031" },
    { name: "Cipla Limited", isin: "INE059A01026" },
    { name: "Zydus Lifesciences Limited", isin: "INE010B01027" },
    { name: "Balkrishna Industries Limited", isin: "INE787D01026" },
    { name: "Indian Energy Exchange Limited", isin: "INE022Q01020" },
    { name: "Motilal Oswal Financial Services Limited", isin: "INE338I01027" },
    { name: "Multi Commodity Exchange of India Limited", isin: "INE745G01035" },
    { name: "IPCA Laboratories Limited", isin: "INE571A01038" },
    { name: "Central Depository Services (India) Limited", isin: "INE736A01011" },
    { name: "Narayana Hrudayalaya Limited", isin: "INE410P01011" },
    { name: "EID Parry India Limited", isin: "INE126A01031" },
    { name: "ICRA Limited", isin: "INE725G01011" },
    { name: "ITC Hotels Limited", isin: "INE379A01028" },
    { name: "Maharashtra Scooters Limited", isin: "INE288A01013" },
    { name: "Swaraj Engines Limited", isin: "INE277A01016" },
    { name: "Bharti Airtel Limited", isin: "INE397D01024" },
    { name: "Nesco Limited", isin: "INE317F01035" },
    { name: "Zydus Wellness Limited", isin: "INE768C01028" },
    { name: "Tata Consultancy Services Limited", isin: "INE467B01029" },
    { name: "Indus Towers Limited", isin: "INE121J01017" },
    { name: "The Great Eastern Shipping Company Limited", isin: "INE017A01032" }
  ];

  // Monthly quantities - ONLY UPDATE THIS OBJECT TO ADD NEW MONTHS
  // To add a new month: just add a new property like "dec: { ... }"
  const monthlyQuantities = {
    jan: {
      "INE040A01034": 42813069,
      "INE118A01012": 5318918,
      "INE752E01010": 185577147,
      "INE522F01014": 139335199,
      "INE090A01021": 34986740,
      "INE154A01025": 98994120,
      "INE237A01028": 19753232,
      "INE585B01010": 3018078,
      "INE101A01026": 9331737,
      "INE238A01034": 27257270,
      "INE860A01027": 18706973,
      "INE009A01021": 9306473,
      "INE089A01031": 7388241,
      "INE059A01026": 6223549,
      "INE010B01027": 8859127,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE338I01027": 12053879,
      "INE745G01035": 882136,
      "INE571A01038": 2246361,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 2259531,
      "INE725G01011": 297835,
      "INE379A01028": 9899412,
      "INE288A01013": 80159,
      "INE277A01016": 47293
    },
    feb: {
      "INE040A01034": 42813069,
      "INE118A01012": 5318918,
      "INE752E01010": 193498810,
      "INE522F01014": 142636407,
      "INE090A01021": 34986740,
      "INE154A01025": 101194120,
      "INE237A01028": 19753232,
      "INE585B01010": 3018078,
      "INE101A01026": 10068665,
      "INE238A01034": 27257270,
      "INE860A01027": 18706973,
      "INE009A01021": 9306473,
      "INE089A01031": 9911843,
      "INE059A01026": 7755553,
      "INE010B01027": 11479604,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE338I01027": 12053879,
      "INE745G01035": 797719,
      "INE571A01038": 1926988,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 2609056,
      "INE725G01011": 287393,
      "INE379A01028": 9899412,
      "INE288A01013": 80159,
      "INE277A01016": 47293
    },
    mar: {
      "INE040A01034": 42813069,
      "INE118A01012": 5318918,
      "INE752E01010": 192765312,
      "INE522F01014": 141074007,
      "INE090A01021": 34986740,
      "INE154A01025": 101194120,
      "INE237A01028": 19753232,
      "INE585B01010": 3018078,
      "INE101A01026": 10399289,
      "INE238A01034": 27257270,
      "INE860A01027": 18706973,
      "INE009A01021": 9306473,
      "INE089A01031": 10133496,
      "INE059A01026": 7994194,
      "INE010B01027": 13003659,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE338I01027": 10913294,
      "INE745G01035": 797719,
      "INE571A01038": 1926988,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 2843265,
      "INE725G01011": 287393,
      "INE379A01028": 9899412,
      "INE288A01013": 80159,
      "INE277A01016": 47293
    },
    apr: {
      "INE040A01034": 42813069,
      "INE118A01012": 5318918,
      "INE752E01010": 193616648,
      "INE522F01014": 148323775,
      "INE090A01021": 34986740,
      "INE154A01025": 105271096,
      "INE237A01028": 19753232,
      "INE585B01010": 3021670,
      "INE101A01026": 11040212,
      "INE238A01034": 27257270,
      "INE860A01027": 18706973,
      "INE009A01021": 9306473,
      "INE089A01031": 10403670,
      "INE059A01026": 7994194,
      "INE010B01027": 13936283,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE338I01027": 8585949,
      "INE745G01035": 797719,
      "INE571A01038": 1857217,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 2988209,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293
    },
    may: {
      "INE040A01034": 43293069,
      "INE118A01012": 5318918,
      "INE752E01010": 208867542,
      "INE522F01014": 155681572,
      "INE090A01021": 34986740,
      "INE154A01025": 109270669,
      "INE237A01028": 19753232,
      "INE585B01010": 3021670,
      "INE101A01026": 12231374,
      "INE238A01034": 27257270,
      "INE860A01027": 18341573,
      "INE009A01021": 9306473,
      "INE089A01031": 10341500,
      "INE059A01026": 8881919,
      "INE010B01027": 14258435,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE338I01027": 5392631,
      "INE745G01035": 797719,
      "INE571A01038": 1641095,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 3243008,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 11799076,
      "INE317F01035": 89469
    },
    jun: {
      "INE040A01034": 44461271,
      "INE118A01012": 5318918,
      "INE752E01010": 224216515,
      "INE522F01014": 162039558,
      "INE090A01021": 36489310,
      "INE154A01025": 117422359,
      "INE237A01028": 20473232,
      "INE585B01010": 3021670,
      "INE101A01026": 12335671,
      "INE238A01034": 27257270,
      "INE860A01027": 18558995,
      "INE009A01021": 9306473,
      "INE089A01031": 10341500,
      "INE059A01026": 9147124,
      "INE010B01027": 14258435,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE338I01027": 591805,
      "INE745G01035": 797719,
      "INE571A01038": 1311557,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 3516819,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 20937034,
      "INE317F01035": 151687,
      "INE768C01028": 4400000
    },
    jul: {
      "INE040A01034": 44870461,
      "INE118A01012": 5318918,
      "INE752E01010": 230787510,
      "INE522F01014": 162039558,
      "INE090A01021": 39605543,
      "INE154A01025": 122172359,
      "INE237A01028": 21994066,
      "INE585B01010": 3021670,
      "INE101A01026": 12335671,
      "INE238A01034": 30107270,
      "INE860A01027": 18706995,
      "INE009A01021": 9306473,
      "INE089A01031": 11217622,
      "INE059A01026": 9450707,
      "INE010B01027": 14470385,
      "INE787D01026": 4189074,
      "INE022Q01020": 44206584,
      "INE745G01035": 797719,
      "INE571A01038": 566216,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 3997165,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 21167034,
      "INE317F01035": 151687,
      "INE768C01028": 4400000
    },
    aug: {
      "INE040A01034": 95825482,
      "INE118A01012": 5318918,
      "INE752E01010": 246049993,
      "INE522F01014": 162039558,
      "INE090A01021": 40720543,
      "INE154A01025": 129421024,
      "INE237A01028": 23407381,
      "INE585B01010": 2746670,
      "INE101A01026": 12335671,
      "INE238A01034": 32644875,
      "INE860A01027": 18706995,
      "INE009A01021": 9306473,
      "INE089A01031": 11632943,
      "INE059A01026": 8991707,
      "INE010B01027": 14786344,
      "INE787D01026": 4189074,
      "INE022Q01020": 73511702,
      "INE745G01035": 797719,
      "INE571A01038": 218075,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 4433570,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 21167034,
      "INE317F01035": 151687,
      "INE768C01028": 4400000
    },
    sep: {
      "INE040A01034": 101668321,
      "INE118A01012": 5318918,
      "INE752E01010": 255922726,
      "INE522F01014": 162039558,
      "INE090A01021": 42215573,
      "INE154A01025": 135721024,
      "INE237A01028": 24205055,
      "INE585B01010": 2696670,
      "INE101A01026": 12335671,
      "INE238A01034": 33244875,
      "INE860A01027": 18706995,
      "INE009A01021": 9306473,
      "INE089A01031": 12107943,
      "INE059A01026": 9988840,
      "INE010B01027": 15148311,
      "INE787D01026": 4189074,
      "INE022Q01020": 80755676,
      "INE745G01035": 797719,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 4996218,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 21167034,
      "INE317F01035": 151687,
      "INE768C01028": 22000000
    },
    oct: {
      "INE040A01034": 102203321,
      "INE118A01012": 5318918,
      "INE752E01010": 261786637,
      "INE522F01014": 162039558,
      "INE090A01021": 43295573,
      "INE154A01025": 138771024,
      "INE237A01028": 24205055,
      "INE585B01010": 2696670,
      "INE101A01026": 12435671,
      "INE238A01034": 33244875,
      "INE860A01027": 18138945,
      "INE009A01021": 9306473,
      "INE089A01031": 12775545,
      "INE059A01026": 10173460,
      "INE010B01027": 15759789,
      "INE787D01026": 4189074,
      "INE022Q01020": 80755676,
      "INE745G01035": 797719,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 5528341,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 21167034,
      "INE317F01035": 151687,
      "INE768C01028": 22000000
    },
    // TO ADD NOVEMBER OR ANY NEW MONTH, JUST COPY THIS BLOCK:
    nov: {
      "INE040A01034": 103486016,
      "INE118A01012": 5318918,
      "INE752E01010": 284154236,
      "INE522F01014": 162039558,
      "INE090A01021": 45308598,
      "INE154A01025": 144737169,
      "INE237A01028": 24306544,
      "INE585B01010": 2746670,
      "INE101A01026": 12435671,
      "INE238A01034": 33244875,
      "INE860A01027": 19831378,
      "INE009A01021": 17621740,
      "INE089A01031": 13125545,
      "INE059A01026": 10765866,
      "INE010B01027": 17405149,
      "INE787D01026": 4189074,
      "INE022Q01020": 80755676,
      "INE745G01035": 797719,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 5842830,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 21167034,
      "INE317F01035": 151687,
      "INE768C01028": 22000000,
      "INE467B01029": 2811139,
      "INE121J01017": 710855
    },
    dec: {
      "INE040A01034": 108738215,
      "INE118A01012": 5318918,
      "INE752E01010": 305419267,
      "INE522F01014": 162039558,
      "INE090A01021": 49325234,
      "INE154A01025": 148665711,
      "INE237A01028": 24621592,
      "INE585B01010": 2746670,
      "INE101A01026": 13033470,
      "INE238A01034": 33244875,
      "INE860A01027": 21315882,
      "INE009A01021": 16417936,
      "INE089A01031": 13125545,
      "INE059A01026": 10989584,
      "INE010B01027": 17903094,
      "INE787D01026": 4189074,
      "INE022Q01020": 80755676,
      "INE745G01035": 797719,
      "INE736A01011": 2264603,
      "INE410P01011": 1995914,
      "INE126A01031": 6180145,
      "INE725G01011": 287393,
      "INE288A01013": 80159,
      "INE277A01016": 47293,
      "INE397D01024": 21167034,
      "INE317F01035": 151687,
      "INE768C01028": 22000000,
      "INE467B01029": 4654589,
      "INE121J01017": 710855,
      "INE017A01032": 1657424
    }
  };

  // Sample price data (you can replace with actual data)
  const priceData = {
    'feb-mar': {
      'INE338I01027': { high: 650, low: null },
      'INE522F01014': { high: 406, low: null },
      'INE752E01010': { high: 296, low: null },
      'INE126A01031': { high: null, low: 660 },
      'INE089A01031': { high: null, low: 1105 },
      'INE059A01026': { high: null, low: 1400 },
      'INE101A01026': { high: null, low: 2600 },
      'INE010B01027': { high: null, low: 877 }
    }
  };

  const comparisons = [
    { value: 'jan-feb', label: 'Jan → Feb', prev: 'jan', curr: 'feb' },
    { value: 'feb-mar', label: 'Feb → Mar', prev: 'feb', curr: 'mar' },
    { value: 'mar-apr', label: 'Mar → Apr', prev: 'mar', curr: 'apr' },
    { value: 'apr-may', label: 'Apr → May', prev: 'apr', curr: 'may' },
    { value: 'may-jun', label: 'May → Jun', prev: 'may', curr: 'jun' },
    { value: 'jun-jul', label: 'Jun → Jul', prev: 'jun', curr: 'jul' },
    { value: 'jul-aug', label: 'Jul → Aug', prev: 'jul', curr: 'aug' },
    { value: 'aug-sep', label: 'Aug → Sep', prev: 'aug', curr: 'sep' },
    { value: 'sep-oct', label: 'Sep → Oct', prev: 'sep', curr: 'oct' },
    { value: 'oct-nov', label: 'Oct → Nov', prev: 'oct', curr: 'nov' },
    { value: 'nov-dec', label: 'Nov → Dec', prev: 'nov', curr: 'dec' }
  ];

  const monthEndDates = {
    jan: '31, 2025',
    feb: '28, 2025',
    mar: '31, 2025',
    apr: '30, 2025',
    may: '31, 2025',
    jun: '30, 2025',
    jul: '31, 2025',
    aug: '31, 2025',
    sep: '30, 2025',
    oct: '31, 2025',
    nov: '30, 2025',
    dec: '31, 2025'
  };

  const currentComparison = comparisons.find(c => c.value === selectedComparison);
  const prevMonth = currentComparison.prev;
  const currMonth = currentComparison.curr;

  // Build portfolio data by combining master list with monthly quantities
  const portfolioData = stockMaster.map(stock => ({
    ...stock,
    [prevMonth]: monthlyQuantities[prevMonth][stock.isin] || 0,
    [currMonth]: monthlyQuantities[currMonth][stock.isin] || 0
  }));

  const calculateData = (stock) => {
    const prevQty = stock[prevMonth];
    const currQty = stock[currMonth];
    const qtyDiff = currQty - prevQty;
    const changePercent = prevQty !== 0 ? ((qtyDiff / prevQty) * 100) : (currQty > 0 ? 100 : 0);
    
    // Use editable prices if available, otherwise fall back to priceData
    const storedPrices = editablePrices[selectedComparison]?.[stock.isin];
    const defaultPrices = priceData[selectedComparison]?.[stock.isin];
    const prices = storedPrices || defaultPrices;
    
    let changeRs = null;
    
    if (qtyDiff !== 0 && prices) {
      const price = qtyDiff > 0 ? prices.low : prices.high;
      if (price) {
        changeRs = qtyDiff * price; // Preserve the sign: positive for buying, negative for selling
      }
    }
    
    return {
      prevQty,
      currQty,
      qtyDiff,
      changePercent,
      changeRs,
      high: prices?.high || null,
      low: prices?.low || null
    };
  };

  const handlePriceChange = async (isin, priceType, value) => {
    const numValue = value === '' ? null : parseFloat(value);
    
    const updated = {
      ...editablePrices,
      [selectedComparison]: {
        ...editablePrices[selectedComparison],
        [isin]: {
          ...editablePrices[selectedComparison]?.[isin],
          [priceType]: numValue
        }
      }
    };
    
    setEditablePrices(updated);
    
    // Save to persistent storage
    try {
      await window.storage.set('portfolio-prices', JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving prices:', error);
    }
  };

  const copyToClipboard = async (text, stockIsin) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStock(stockIsin);
      setTimeout(() => setCopiedStock(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const processedData = portfolioData.map(stock => ({
    ...stock,
    ...calculateData(stock)
  })).filter(stock => stock.prevQty > 0 || stock.currQty > 0);

  const sortedData = [...processedData].sort((a, b) => {
    if (!sortColumn) return 0;
    
    const aVal = a[sortColumn];
    const bVal = b[sortColumn];
    
    if (aVal === null && bVal === null) return 0;
    if (aVal === null) return 1;
    if (bVal === null) return -1;
    
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('desc');
    }
  };

  const formatNumber = (num) => {
    return num?.toLocaleString('en-IN') || '-';
  };

  const formatChange = (value, isPercent = false, isQuantity = false) => {
    if (value === 0 || value === null) return '-';
    const isPositive = value > 0;
    const color = isPositive ? 'text-green-600' : 'text-red-600';
    const icon = isPositive ? <TrendingUp size={14} className="inline" /> : <TrendingDown size={14} className="inline" />;
    const sign = isPositive ? '+' : '-';
    
    if (isQuantity) {
      return (
        <span className={`${color} font-semibold flex items-center justify-end gap-1`}>
          {icon}
          {sign}{formatNumber(Math.abs(value))}
        </span>
      );
    }
    
    return (
      <span className={`${color} font-semibold flex items-center justify-end gap-1`}>
        {icon}
        {sign}{isPercent ? Math.abs(value).toFixed(2) + '%' : '₹' + Math.abs(value)}
      </span>
    );
  };

  const formatCrores = (value) => {
    if (!value) return '-';
    const crores = value / 10000000;
    const sign = crores < 0 ? '-' : '';
    return sign + Math.abs(crores).toFixed(2) + ' Cr';
  };

  const prepareChartData = (isin) => {
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return months.map((month, index) => ({
      month: monthLabels[index],
      quantity: monthlyQuantities[month]?.[isin] || 0
    })).filter(item => item.quantity > 0 || months.some(m => monthlyQuantities[m]?.[isin] > 0));
  };

  const formatQuantity = (value) => {
    if (value >= 10000000) {
      return (value / 10000000).toFixed(2) + ' Cr';
    } else if (value >= 100000) {
      return (value / 100000).toFixed(2) + ' L';
    }
    return value.toLocaleString('en-IN');
  };

  return (
    <div className="w-full p-6 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-2 border-purple-200">
          <div className="p-8 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
            <h1 className="text-4xl font-bold mb-2">📊 Portfolio Month-to-Month Analysis</h1>
            <p className="text-purple-100 text-lg">Detailed comparison of holdings, quantities, and price movements (Jan-Dec 2025)</p>
          </div>
          
          <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-b-2 border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <label className="block text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">📅 Select Period to Compare:</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAllColumns(!showAllColumns)}
                  className={`px-4 py-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
                    showAllColumns
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg shadow-blue-300'
                      : 'bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-600 hover:to-gray-700 shadow-md'
                  }`}
                >
                  {showAllColumns ? '👁️ Hide Details' : '👁️ Show All Columns'}
                </button>
                <button
                  onClick={() => setIsEditMode(!isEditMode)}
                  className={`px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
                    isEditMode
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-300'
                      : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-md'
                  }`}
                >
                  {isEditMode ? '✓ Edit Mode ON' : '✎ Enable Price Editing'}
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {comparisons.map((comp) => (
                <button
                  key={comp.value}
                  onClick={() => setSelectedComparison(comp.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedComparison === comp.value
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-300'
                  }`}
                >
                  {comp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse border border-gray-300">
              <thead className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                <tr>
                  <th className="px-4 py-4 text-left font-bold text-white sticky left-0 bg-gradient-to-r from-indigo-600 to-purple-600 z-10">
                    🏢 Name of Instrument
                  </th>
                  {showAllColumns && <th className="px-4 py-4 text-left font-bold text-white">🔖 ISIN</th>}
                  {showAllColumns && <th className="px-4 py-4 text-right font-bold text-white bg-blue-700">
                    <button onClick={() => handleSort('prevQty')} className="flex items-center justify-end gap-1 hover:text-yellow-300 ml-auto">
                      📊 Quantity (As on {prevMonth.toUpperCase()} {monthEndDates[prevMonth]}) <ArrowUpDown size={14} />
                    </button>
                  </th>}
                  {showAllColumns && <th className="px-4 py-4 text-right font-bold text-white bg-purple-700">
                    <button onClick={() => handleSort('currQty')} className="flex items-center justify-end gap-1 hover:text-yellow-300 ml-auto">
                      📈 Quantity (As on {currMonth.toUpperCase()} {monthEndDates[currMonth]}) <ArrowUpDown size={14} />
                    </button>
                  </th>}
                  {showAllColumns && <th className="px-4 py-4 text-right font-bold text-white bg-teal-700">
                    <button onClick={() => handleSort('qtyDiff')} className="flex items-center justify-end gap-1 hover:text-yellow-300 ml-auto">
                      🔢 Quantity Difference <ArrowUpDown size={14} />
                    </button>
                  </th>}
                  <th className="px-4 py-4 text-right font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600">
                    <button onClick={() => handleSort('high')} className="flex items-center justify-end gap-1 hover:text-yellow-200 ml-auto">
                      💰 {currMonth.toUpperCase()} High <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="px-4 py-4 text-right font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600">
                    <button onClick={() => handleSort('low')} className="flex items-center justify-end gap-1 hover:text-yellow-200 ml-auto">
                      💵 {currMonth.toUpperCase()} Low <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="px-4 py-4 text-right font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg">
                    <button onClick={() => handleSort('changeRs')} className="flex items-center justify-end gap-1 hover:text-yellow-300 ml-auto">
                      💸 Change Rs <ArrowUpDown size={16} />
                    </button>
                  </th>
                  <th className="px-4 py-4 text-right font-bold text-white bg-gradient-to-r from-violet-600 to-purple-700 shadow-lg">
                    <button onClick={() => handleSort('changePercent')} className="flex items-center justify-end gap-1 hover:text-yellow-300 ml-auto">
                      📊 Change % <ArrowUpDown size={16} />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map((stock, index) => (
                  <tr key={stock.isin} className="border-t border-gray-300 hover:bg-blue-100 transition-all duration-200 group">
                    <td className="px-4 py-3 sticky left-0 z-10 bg-white group-hover:bg-blue-100">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedStock(stock)}
                          className="font-bold text-blue-700 hover:text-purple-600 hover:underline text-left flex items-center gap-2 transition-all flex-1"
                        >
                          <BarChart3 size={16} className="text-purple-500" />
                          {stock.name}
                        </button>
                        <button
                          onClick={() => copyToClipboard(stock.name, stock.isin)}
                          className="p-1.5 rounded hover:bg-purple-100 transition-colors group relative"
                          title="Copy stock name"
                        >
                          {copiedStock === stock.isin ? (
                            <Check size={14} className="text-green-600" />
                          ) : (
                            <Copy size={14} className="text-gray-400 group-hover:text-purple-600" />
                          )}
                        </button>
                      </div>
                    </td>
                    {showAllColumns && <td className="px-4 py-3 text-gray-600 text-xs font-mono group-hover:bg-blue-100">{stock.isin}</td>}
                    {showAllColumns && <td className="px-4 py-3 text-right text-gray-700 font-medium group-hover:bg-blue-100">{formatNumber(stock.prevQty)}</td>}
                    {showAllColumns && <td className="px-4 py-3 text-right text-gray-700 font-medium group-hover:bg-blue-100">{formatNumber(stock.currQty)}</td>}
                    {showAllColumns && <td className="px-4 py-3 text-right group-hover:bg-blue-100">
                      {formatChange(stock.qtyDiff, false, true)}
                    </td>}
                    <td className="px-4 py-3 text-right group-hover:bg-blue-100">
                      {isEditMode ? (
                        <input
                          type="number"
                          value={stock.high || ''}
                          onChange={(e) => handlePriceChange(stock.isin, 'high', e.target.value)}
                          placeholder="-"
                          className="w-24 px-2 py-1 text-right border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                          step="0.01"
                        />
                      ) : (
                        <span className="text-gray-700">{stock.high || '-'}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right group-hover:bg-blue-100">
                      {isEditMode ? (
                        <input
                          type="number"
                          value={stock.low || ''}
                          onChange={(e) => handlePriceChange(stock.isin, 'low', e.target.value)}
                          placeholder="-"
                          className="w-24 px-2 py-1 text-right border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                          step="0.01"
                        />
                      ) : (
                        <span className="text-gray-700">{stock.low || '-'}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-gray-800 group-hover:bg-blue-100">
                      {stock.changeRs ? formatCrores(stock.changeRs) : '-'}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-gray-800 group-hover:bg-blue-100">
                      {formatChange(stock.changePercent, true)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-6 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <p className="text-white font-bold mb-2 text-sm opacity-90">📊 Total Holdings</p>
                <p className="text-4xl font-bold text-white">{sortedData.length}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <p className="text-white font-bold mb-2 text-sm opacity-90">📈 Increased Positions</p>
                <p className="text-4xl font-bold text-white">
                  {sortedData.filter(s => s.qtyDiff > 0).length}
                </p>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-rose-600 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <p className="text-white font-bold mb-2 text-sm opacity-90">📉 Decreased Positions</p>
                <p className="text-4xl font-bold text-white">
                  {sortedData.filter(s => s.qtyDiff < 0).length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Modal */}
      {selectedStock && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4" 
          style={{ 
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
          }}
          onClick={() => setSelectedStock(null)}
        >
          <div 
            className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" 
            style={{ backgroundColor: 'white', maxWidth: '56rem', borderRadius: '0.75rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">{selectedStock.name}</h2>
                <p className="text-blue-100 text-sm mt-1">Quantity Holdings Over Time</p>
              </div>
              <button
                onClick={() => setSelectedStock(null)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setChartType('line')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    chartType === 'line'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Line Chart
                </button>
                <button
                  onClick={() => setChartType('bar')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    chartType === 'bar'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Bar Chart
                </button>
              </div>

              <ResponsiveContainer width="100%" height={400}>
                {chartType === 'line' ? (
                  <LineChart data={prepareChartData(selectedStock.isin)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={formatQuantity} />
                    <Tooltip formatter={(value) => formatNumber(value)} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="quantity" 
                      stroke="#2563eb" 
                      strokeWidth={3}
                      dot={{ fill: '#2563eb', r: 5 }}
                      activeDot={{ r: 7 }}
                      name="Quantity"
                    />
                  </LineChart>
                ) : (
                  <BarChart data={prepareChartData(selectedStock.isin)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={formatQuantity} />
                    <Tooltip formatter={(value) => formatNumber(value)} />
                    <Legend />
                    <Bar dataKey="quantity" fill="#2563eb" name="Quantity" />
                  </BarChart>
                )}
              </ResponsiveContainer>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">ISIN</p>
                    <p className="font-mono text-gray-800">{selectedStock.isin}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Current Quantity ({currMonth.toUpperCase()})</p>
                    <p className="font-semibold text-gray-800">{formatNumber(selectedStock.currQty)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioComparison;