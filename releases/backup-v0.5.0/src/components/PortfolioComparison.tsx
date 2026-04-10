import React, { useState } from 'react';
import { ArrowUpDown, TrendingUp, TrendingDown, X, BarChart3, Copy, Check } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../utils/storage';

const PortfolioComparison = () => {
  const [selectedComparison, setSelectedComparison] = useState('dec-jan');
  const [selectedYear, setSelectedYear] = useState(2026);
  const [sortColumn, setSortColumn] = useState('changeRs');
  const [sortDirection, setSortDirection] = useState('desc');
  const [isEditMode, setIsEditMode] = useState(false);
  const [copiedStock, setCopiedStock] = useState(null);
  const [showAllColumns, setShowAllColumns] = useState(true);
  const [selectedStock, setSelectedStock] = useState(null);
  const [chartType, setChartType] = useState('line');
  const [isLoading, setIsLoading] = useState(true);
  const [pricesUpdating, setPricesUpdating] = useState(false);
  const [targetTotalInvested, setTargetTotalInvested] = useState('');
  
  // Load prices from persistent storage on mount
  const [editablePrices, setEditablePrices] = useState({});
  const [marketPrices, setMarketPrices] = useState({});

  // Fetch real-time prices from backend
  const fetchRealtimePrices = async (isins) => {
    try {
      setPricesUpdating(true);
      const isinString = Object.keys(defaultMarketPrices).join(',');
      const response = await fetch(`http://localhost:3001/api/prices?isins=${isinString}`);
      
      if (response.ok) {
        const data = await response.json();
        if (data.prices && Object.keys(data.prices).length > 0) {
          setMarketPrices(data.prices);
          // Save to persistent storage
          try {
            await window.storage.set('market-prices', JSON.stringify(data.prices));
          } catch (error) {
            console.log('Could not persist market prices');
          }
          console.log('✅ Real-time prices updated from NSE');
          return;
        }
      }
    } catch (error) {
      console.log('⚠️ Could not fetch real-time prices, using cached prices:', error.message);
    } finally {
      setPricesUpdating(false);
    }
  };

  // Load data from persistent storage on mount
  React.useEffect(() => {
    const loadPrices = async () => {
      try {
        const result = await window.storage.get('portfolio-prices');
        if (result && result.value) {
          setEditablePrices(JSON.parse(result.value));
        }
        
        // Load market prices
        const marketPricesResult = await window.storage.get('market-prices');
        if (marketPricesResult && marketPricesResult.value) {
          setMarketPrices(JSON.parse(marketPricesResult.value));
        } else {
          // Initialize with default market prices
          loadDefaultMarketPrices();
        }
        
        // Load target total invested
        const targetResult = await window.storage.get('target-total-invested');
        if (targetResult && targetResult.value) {
          setTargetTotalInvested(targetResult.value);
        }
      } catch (error) {
        console.log('Error loading price data, starting fresh');
        loadDefaultMarketPrices();
      } finally {
        setIsLoading(false);
      }
      
      // Try to fetch real-time prices from backend
      await fetchRealtimePrices(Object.keys(defaultMarketPrices));
    };
    
    loadPrices();
    
    // Set up interval to refresh prices every minute
    const priceRefreshInterval = setInterval(() => {
      fetchRealtimePrices(Object.keys(defaultMarketPrices));
    }, 60000); // 1 minute
    
    return () => clearInterval(priceRefreshInterval);
  }, []);

  // Default NSE market prices (last known prices as of Feb 2026)
  const defaultMarketPrices = {
    "INE040A01034": 1650.50,  // HDFC Bank
    "INE118A01012": 65000.00, // Bajaj Holdings
    "INE752E01010": 325.75,   // Power Grid
    "INE522F01014": 645.00,   // Coal India
    "INE090A01021": 1150.25,  // ICICI Bank
    "INE154A01025": 420.50,   // ITC
    "INE237A01028": 3850.75,  // Kotak Mahindra Bank
    "INE585B01010": 12450.00, // Maruti Suzuki
    "INE101A01026": 2850.00,  // Mahindra & Mahindra
    "INE238A01034": 1425.50,  // Axis Bank
    "INE860A01027": 1850.75,  // HCL Technologies
    "INE009A01021": 2600.25,  // Infosys
    "INE089A01031": 7250.00,  // Dr. Reddy's
    "INE059A01026": 1200.50,  // Cipla
    "INE010B01027": 850.00,   // Zydus Lifesciences
    "INE787D01026": 3450.50,  // Balkrishna Industries
    "INE022Q01020": 2150.75,  // IEX
    "INE338I01027": 900.25,   // Motilal Oswal
    "INE745G01035": 5500.00,  // MCX
    "INE571A01038": 1850.00,  // IPCA Labs
    "INE736A01011": 1200.75,  // CDSL
    "INE410P01011": 975.50,   // Narayana Hrudayalaya
    "INE126A01031": 850.00,   // EID Parry
    "INE725G01011": 2650.25,  // ICRA
    "INE379A01028": 450.50,   // ITC Hotels
    "INE288A01013": 175.00,   // Maharashtra Scooters
    "INE277A01016": 125.50,   // Swaraj Engines
    "INE397D01024": 1950.75,  // Bharti Airtel
    "INE317F01035": 850.50,   // Nesco
    "INE768C01028": 1525.00,  // Zydus Wellness
    "INE467B01029": 4150.25,  // TCS
    "INE121J01017": 425.50,   // Indus Towers
    "INE017A01032": 750.00,   // Great Eastern Shipping
    "INE536H01010": 850.75,   // CIE Automotive
    "INE925R01014": 725.50    // CMS Info System
  };

  const loadDefaultMarketPrices = async () => {
    setMarketPrices(defaultMarketPrices);
    try {
      await window.storage.set('market-prices', JSON.stringify(defaultMarketPrices));
    } catch (error) {
      console.log('Could not persist market prices');
    }
  };

  // Stock ticker mappings for Yahoo Finance
  const stockTickerMap = {
    "INE040A01034": "HDFCBANK.NS",
    "INE118A01012": "BAJAJHLDNG.NS",
    "INE752E01010": "POWERGRID.NS",
    "INE522F01014": "COALINDIA.NS",
    "INE090A01021": "ICICIBANK.NS",
    "INE154A01025": "ITC.NS",
    "INE237A01028": "KOTAKBANK.NS",
    "INE585B01010": "MARUTI.NS",
    "INE101A01026": "M&M.NS",
    "INE238A01034": "AXISBANK.NS",
    "INE860A01027": "HCLTECH.NS",
    "INE009A01021": "INFY.NS",
    "INE089A01031": "DRREDDY.NS",
    "INE059A01026": "CIPLA.NS",
    "INE010B01027": "ZYDUSLIFE.NS",
    "INE787D01026": "BALKRISIND.NS",
    "INE022Q01020": "IEX.NS",
    "INE338I01027": "MOTILAL.NS",
    "INE745G01035": "MCX.NS",
    "INE571A01038": "IPCALAB.NS",
    "INE736A01011": "CDSL.NS",
    "INE410P01011": "NARAYANA.NS",
    "INE126A01031": "EIDPARRY.NS",
    "INE725G01011": "ICRA.NS",
    "INE379A01028": "ITCHOTELS.NS",
    "INE288A01013": "MAHSCOOTER.NS",
    "INE277A01016": "SWARAJEN.NS",
    "INE397D01024": "BHARTIARTL.NS",
    "INE317F01035": "NESCO.NS",
    "INE768C01028": "ZYDUSWELL.NS",
    "INE467B01029": "TCS.NS",
    "INE121J01017": "INDUSTOWER.NS",
    "INE017A01032": "GESHIPS.NS",
    "INE536H01010": "CIEAUT.NS",
    "INE925R01014": "CMSINFO.NS"
  };

  const getYahooFinanceUrl = (isin) => {
    const ticker = stockTickerMap[isin];
    return ticker ? `https://finance.yahoo.com/quote/${ticker}` : null;
  };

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
    { name: "The Great Eastern Shipping Company Limited", isin: "INE017A01032" },
    { name: "CIE Automotive India Limited", isin: "INE536H01010" },
    { name: "CMS Info System Limited", isin: "INE925R01014" }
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
    },
    dec_2025: {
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
    },
    jan_2026: {
      "INE040A01034": 115915576,
      "INE118A01012": 5979253,
      "INE752E01010": 313365617,
      "INE522F01014": 159832308,
      "INE090A01021": 49325234,
      "INE154A01025": 209900994,
      "INE237A01028": 123107960,
      "INE101A01026": 13974725,
      "INE238A01034": 33244875,
      "INE397D01024": 21167034,
      "INE585B01010": 2780478,
      "INE860A01027": 23460156,
      "INE009A01021": 16509541,
      "INE467B01029": 8465650,
      "INE089A01031": 14083029,
      "INE059A01026": 12623339,
      "INE010B01027": 18750502,
      "INE022Q01020": 80755676,
      "INE768C01028": 22000000,
      "INE787D01026": 4189074,
      "INE126A01031": 7362903,
      "INE410P01011": 1995914,
      "INE736A01011": 2264603,
      "INE017A01032": 2205298,
      "INE745G01035": 795472,
      "INE725G01011": 287393,
      "INE288A01013": 80552,
      "INE121J01017": 710855,
      "INE536H01010": 462075,
      "INE317F01035": 151687,
      "INE277A01016": 47293,
      "INE925R01014": 199758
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
    { value: 'jan-feb', label: 'Jan → Feb', prev: 'jan', curr: 'feb', year: 2025 },
    { value: 'feb-mar', label: 'Feb → Mar', prev: 'feb', curr: 'mar', year: 2025 },
    { value: 'mar-apr', label: 'Mar → Apr', prev: 'mar', curr: 'apr', year: 2025 },
    { value: 'apr-may', label: 'Apr → May', prev: 'apr', curr: 'may', year: 2025 },
    { value: 'may-jun', label: 'May → Jun', prev: 'may', curr: 'jun', year: 2025 },
    { value: 'jun-jul', label: 'Jun → Jul', prev: 'jun', curr: 'jul', year: 2025 },
    { value: 'jul-aug', label: 'Jul → Aug', prev: 'jul', curr: 'aug', year: 2025 },
    { value: 'aug-sep', label: 'Aug → Sep', prev: 'aug', curr: 'sep', year: 2025 },
    { value: 'sep-oct', label: 'Sep → Oct', prev: 'sep', curr: 'oct', year: 2025 },
    { value: 'oct-nov', label: 'Oct → Nov', prev: 'oct', curr: 'nov', year: 2025 },
    { value: 'nov-dec', label: 'Nov → Dec', prev: 'nov', curr: 'dec', year: 2025 },
    { value: 'dec-jan', label: 'Dec 2025 → Jan 2026', prev: 'dec_2025', curr: 'jan_2026', year: 2026 }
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
    dec: '31, 2025',
    dec_2025: '31, 2025',
    jan_2026: '31, 2026'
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

  const handleMarketPriceChange = async (isin, value) => {
    const numValue = value === '' ? null : parseFloat(value);
    
    const updated = {
      ...marketPrices,
      [isin]: numValue
    };
    
    setMarketPrices(updated);
    
    // Save to persistent storage
    try {
      await window.storage.set('market-prices', JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving market price:', error);
    }
  };

  const handleTargetTotalInvestedChange = async (value) => {
    setTargetTotalInvested(value);
    
    // Save to persistent storage
    try {
      await window.storage.set('target-total-invested', value);
    } catch (error) {
      console.error('Error saving target total invested:', error);
    }
  };

  const copyToClipboard = async (stockName, stockIsin, stock) => {
    try {
      const currentComparison = comparisons.find(c => c.value === selectedComparison);
      const currMonth = currentComparison.curr;
      
      // Get month name and year from currMonth
      const monthMap = {
        jan: 'January', feb: 'February', mar: 'March', apr: 'April',
        may: 'May', jun: 'June', jul: 'July', aug: 'August',
        sep: 'September', oct: 'October', nov: 'November', dec: 'December',
        dec_2025: 'December', jan_2026: 'January'
      };
      
      const monthName = monthMap[currMonth];
      const endDate = monthEndDates[currMonth];
      const yearMatch = endDate.match(/(\d{4})$/);
      const year = yearMatch ? yearMatch[1] : '2026';
      
      // Check if quantity decreased
      const priceType = stock.qtyDiff < 0 ? 'highest' : 'lowest';
      
      const message = `can you get me the ${stockName}'s ${priceType} share price from ${monthName} 01, ${year} till ${monthName} ${endDate}`;
      
      await navigator.clipboard.writeText(message);
      setCopiedStock(stockIsin);
      setTimeout(() => setCopiedStock(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const processedData = portfolioData.map(stock => ({
    ...stock,
    ...calculateData(stock),
    marketPrice: marketPrices[stock.isin] || null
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

  const getJan2026LowPrice = (isin) => {
    // Try to get from editablePrices first
    const storedPrices = editablePrices['dec-jan']?.[isin];
    if (storedPrices && storedPrices.low) {
      return storedPrices.low;
    }
    
    // Try from priceData
    const priceDataLow = priceData['dec-jan']?.[isin]?.low;
    if (priceDataLow) {
      return priceDataLow;
    }
    
    return null;
  };

  const isCMPBelowJan2026Low = (isin, cmp) => {
    if (!cmp) return false;
    const jan2026Low = getJan2026LowPrice(isin);
    if (!jan2026Low) return false;
    return cmp < jan2026Low;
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
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec_2025', 'jan_2026'];
    const monthLabels = ['Jan25', 'Feb25', 'Mar25', 'Apr25', 'May25', 'Jun25', 'Jul25', 'Aug25', 'Sep25', 'Oct25', 'Nov25', 'Dec25', 'Jan26'];
    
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

  const calculateCashFlow = () => {
    const totalInvested = sortedData
      .filter(s => s.changeRs > 0)
      .reduce((sum, s) => sum + s.changeRs, 0);
    
    const totalTakenOut = sortedData
      .filter(s => s.changeRs < 0)
      .reduce((sum, s) => sum + Math.abs(s.changeRs), 0);
    
    const netInvested = sortedData.reduce((sum, s) => sum + (s.changeRs || 0), 0);
    
    return { totalInvested, totalTakenOut, netInvested };
  };

  return (
    <div className="w-full p-6 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-2 border-purple-200">
          <div className="p-8 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
            <h1 className="text-4xl font-bold mb-2">📊 Portfolio Month-to-Month Analysis</h1>
            <p className="text-purple-100 text-lg">Detailed comparison of holdings, quantities, and price movements (2025 - 2026)</p>
          </div>
          
          <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-b-2 border-purple-200">
            <div className="flex items-center justify-between mb-6">
              <label className="block text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">📅 Select Year:</label>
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
                <button
                  onClick={() => fetchRealtimePrices(Object.keys(defaultMarketPrices))}
                  disabled={pricesUpdating}
                  className={`px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
                    pricesUpdating
                      ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-white shadow-lg shadow-yellow-300'
                      : 'bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:from-rose-600 hover:to-pink-700 shadow-md disabled:opacity-50'
                  }`}
                >
                  {pricesUpdating ? '⟳ Updating...' : '🔄 Refresh NSE Prices'}
                </button>
              </div>
            </div>
            
            {/* Year Tabs */}
            <div className="flex gap-3 mb-6">
              {[2025, 2026].map((year) => (
                <button
                  key={year}
                  onClick={() => {
                    setSelectedYear(year);
                    // Auto-select first comparison for the year
                    const firstCompForYear = comparisons.find(c => c.year === year);
                    if (firstCompForYear) {
                      setSelectedComparison(firstCompForYear.value);
                    }
                  }}
                  className={`px-6 py-3 rounded-lg font-bold text-lg transition-all transform ${
                    selectedYear === year
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-300 scale-105'
                      : 'bg-white text-gray-700 hover:bg-blue-50 border-2 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
            
            {/* Monthly Comparisons for Selected Year */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-purple-700 mb-3">Monthly Progressions:</label>
              <div className="flex flex-wrap gap-2">
                {comparisons.filter(c => c.year === selectedYear).map((comp) => (
                  <button
                    key={comp.value}
                    onClick={() => setSelectedComparison(comp.value)}
                    className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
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

            {/* Target Total Invested Input */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border-2 border-amber-200">
              <label className="block text-sm font-bold text-amber-800 mb-2">🎯 Target Total Invested (Optional):</label>
              <input
                type="number"
                value={targetTotalInvested}
                onChange={(e) => handleTargetTotalInvestedChange(e.target.value)}
                placeholder="Enter target amount in rupees (leaves Target Cash column empty if not filled)"
                className="w-full px-4 py-2 border-2 border-amber-300 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                step="100000"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse border border-gray-300">
              <thead className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                <tr>
                  <th className="px-4 py-4 text-center font-bold text-white sticky left-0 bg-gradient-to-r from-indigo-600 to-purple-600 z-10">
                    🏢 Name of Instrument
                  </th>
                  {showAllColumns && <th className="px-4 py-4 text-center font-bold text-white">🔖 ISIN</th>}
                  {showAllColumns && <th className="px-4 py-4 text-center font-bold text-white bg-blue-700">
                    📊 Quantity (As on {prevMonth.toUpperCase()} {monthEndDates[prevMonth]})
                  </th>}
                  {showAllColumns && <th className="px-4 py-4 text-center font-bold text-white bg-purple-700">
                    📈 Quantity (As on {currMonth.toUpperCase()} {monthEndDates[currMonth]})
                  </th>}
                  {showAllColumns && <th className="px-4 py-4 text-center font-bold text-white bg-teal-700">
                    🔢 Quantity Difference
                  </th>}
                  {showAllColumns && <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-violet-600 to-purple-700">
                    <button onClick={() => handleSort('changePercent')} className="flex items-center justify-center gap-1 hover:text-yellow-300 mx-auto">
                      📊 Change % <ArrowUpDown size={16} />
                    </button>
                  </th>}
                  <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg">
                    <button onClick={() => handleSort('changeRs')} className="flex items-center justify-center gap-1 hover:text-yellow-300 mx-auto">
                      💸 Change Rs <ArrowUpDown size={16} />
                    </button>
                  </th>
                  <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg">
                    📊 % of Total
                  </th>
                  {showAllColumns && <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600">
                    💰 {currMonth.toUpperCase()} High
                  </th>}
                  <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600">
                    💵 {currMonth.toUpperCase()} Low
                  </th>
                  <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-rose-600 to-pink-600 shadow-lg">
                    💹 Current NSE Price
                  </th>
                  {targetTotalInvested && <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg">
                    🎯 Target Cash
                  </th>}
                  {targetTotalInvested && <th className="px-4 py-4 text-center font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg">
                    🎯 Target Qty
                  </th>}
                </tr>
              </thead>
              <tbody>
                {sortedData.map((stock, index) => {
                  const isGoodBuyOpportunity = isCMPBelowJan2026Low(stock.isin, stock.marketPrice);
                  return (
                  <tr key={stock.isin} className={`border-t border-gray-300 transition-all duration-200 group ${
                    isGoodBuyOpportunity
                      ? 'bg-green-50 hover:bg-green-100'
                      : 'hover:bg-blue-100'
                  }`}>
                    <td className={`px-4 py-3 sticky left-0 z-10 transition-colors ${
                      isGoodBuyOpportunity ? 'bg-green-50 group-hover:bg-green-100' : 'bg-white group-hover:bg-blue-100'
                    }`}>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedStock(stock)}
                          className="font-bold text-blue-700 hover:text-purple-600 hover:underline text-left flex items-center gap-2 transition-all flex-1"
                        >
                          <BarChart3 size={16} className="text-purple-500" />
                          {stock.name}
                        </button>
                        <button
                          onClick={() => copyToClipboard(stock.name, stock.isin, stock)}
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
                    {showAllColumns && <td className={`px-4 py-3 text-gray-600 text-xs font-mono ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>{stock.isin}</td>}
                    {showAllColumns && <td className={`px-4 py-3 text-right text-gray-700 font-medium ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>{formatNumber(stock.prevQty)}</td>}
                    {showAllColumns && <td className={`px-4 py-3 text-right text-gray-700 font-medium ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>{formatNumber(stock.currQty)}</td>}
                    {showAllColumns && <td className={`px-4 py-3 text-right ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {formatChange(stock.qtyDiff, false, true)}
                    </td>}
                    {showAllColumns && <td className={`px-4 py-3 text-right font-bold text-gray-800 ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {formatChange(stock.changePercent, true)}
                    </td>}
                    <td className={`px-4 py-3 text-right font-bold text-gray-800 ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {stock.changeRs ? formatCrores(stock.changeRs) : '-'}
                    </td>
                    <td className={`px-4 py-3 text-center font-bold text-indigo-700 ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {(() => {
                        const cashFlowData = calculateCashFlow();
                        if (cashFlowData.totalInvested > 0 && stock.changeRs > 0) {
                          const percentage = (stock.changeRs / cashFlowData.totalInvested) * 100;
                          return Math.round(percentage) + '%';
                        }
                        return '-';
                      })()}
                    </td>
                    {showAllColumns && <td className={`px-4 py-3 text-right ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {isEditMode ? (
                        <input
                          type="number"
                          value={stock.high || ''}
                          onChange={(e) => handlePriceChange(stock.isin, 'high', e.target.value)}
                          placeholder="-"
                          disabled={stock.qtyDiff !== 0 && stock.qtyDiff < 0 ? false : true}
                          className={`w-24 px-2 py-1 text-right border rounded focus:outline-none focus:border-blue-500 ${
                            stock.qtyDiff !== 0 && stock.qtyDiff < 0 
                              ? 'border-gray-300 bg-white' 
                              : 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                          }`}
                          step="0.01"
                        />
                      ) : (
                        <span className="text-gray-700">{stock.high || '-'}</span>
                      )}
                    </td>}
                    <td className={`px-4 py-3 text-right ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {isEditMode ? (
                        <input
                          type="number"
                          value={stock.low || ''}
                          onChange={(e) => handlePriceChange(stock.isin, 'low', e.target.value)}
                          placeholder="-"
                          disabled={stock.qtyDiff > 0 ? false : true}
                          className={`w-24 px-2 py-1 text-right border rounded focus:outline-none focus:border-blue-500 ${
                            stock.qtyDiff > 0 
                              ? 'border-gray-300 bg-white' 
                              : 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                          }`}
                          step="0.01"
                        />
                      ) : (
                        <span className="text-gray-700">{stock.low || '-'}</span>
                      )}
                    </td>
                    <td className={`px-4 py-3 text-right font-bold ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {isEditMode ? (
                        <input
                          type="number"
                          value={marketPrices[stock.isin] || ''}
                          onChange={(e) => handleMarketPriceChange(stock.isin, e.target.value)}
                          placeholder="-"
                          className="w-24 px-2 py-1 text-right border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-white"
                          step="0.01"
                        />
                      ) : (
                        <a
                          href={getYahooFinanceUrl(stock.isin)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-block text-lg font-semibold hover:underline transition-colors ${
                            marketPrices[stock.isin] 
                              ? 'text-rose-600 hover:text-rose-800 hover:text-opacity-90' 
                              : 'text-gray-500 cursor-default pointer-events-none'
                          }`}
                        >
                          {marketPrices[stock.isin] ? '₹' + marketPrices[stock.isin].toFixed(2) : '-'}
                        </a>
                      )}
                    </td>
                    {targetTotalInvested && <td className={`px-4 py-3 text-right font-bold text-amber-700 ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {(() => {
                        const cashFlowData = calculateCashFlow();
                        if (cashFlowData.totalInvested > 0 && stock.changeRs > 0) {
                          const proportion = stock.changeRs / cashFlowData.totalInvested;
                          const targetCash = proportion * parseFloat(targetTotalInvested);
                          return '₹' + targetCash.toFixed(2);
                        }
                        return '-';
                      })()}
                    </td>}
                    {targetTotalInvested && <td className={`px-4 py-3 text-center font-bold text-teal-700 ${isGoodBuyOpportunity ? 'group-hover:bg-green-100' : 'group-hover:bg-blue-100'}`}>
                      {(() => {
                        const cashFlowData = calculateCashFlow();
                        if (cashFlowData.totalInvested > 0 && stock.changeRs > 0 && stock.low && stock.low > 0) {
                          const proportion = stock.changeRs / cashFlowData.totalInvested;
                          const targetCash = proportion * parseFloat(targetTotalInvested);
                          const targetQty = targetCash / stock.low;
                          const roundedQty = Math.round(targetQty);
                          return roundedQty < 1 ? '0' : roundedQty.toString();
                        }
                        return '-';
                      })()}
                    </td>}
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100" style={{ paddingTop: '80px', paddingBottom: '24px', paddingLeft: '24px', paddingRight: '24px' }}>
            {/* Summary Table */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-300">
              <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white px-8 py-4">
                <h3 className="text-lg font-bold">📊 Portfolio Summary</h3>
              </div>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-t border-gray-300">
                    <th className="px-8 py-3 text-left font-bold text-gray-700 border-r border-l border-gray-300 w-1/4">Metric</th>
                    <th className="px-8 py-3 text-center font-bold text-gray-700 border-r border-gray-300 w-1/4">Value</th>
                    <th className="px-8 py-3 text-left font-bold text-gray-700 border-r border-gray-300 w-1/4">Cash Flow</th>
                    <th className="px-8 py-3 text-right font-bold text-gray-700 border-r border-gray-300 w-1/4">Amount (Cr)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-300 hover:bg-blue-50 transition-colors">
                    <td className="px-8 py-3 font-semibold text-gray-700 border-r border-gray-300">📊 Total Holdings</td>
                    <td className="px-8 py-3 text-center font-bold text-blue-600 border-r border-gray-300">{sortedData.length}</td>
                    <td className="px-8 py-3 font-semibold text-gray-700 border-r border-gray-300">💰 Total Invested</td>
                    <td className="px-8 py-3 text-right font-bold text-green-600">{formatCrores(calculateCashFlow().totalInvested)}</td>
                  </tr>
                  <tr className="border-b border-gray-300 hover:bg-green-50 transition-colors">
                    <td className="px-8 py-3 font-semibold text-gray-700 border-r border-gray-300">📈 Increased Positions</td>
                    <td className="px-8 py-3 text-center font-bold text-green-600 border-r border-gray-300">{sortedData.filter(s => s.qtyDiff > 0).length}</td>
                    <td className="px-8 py-3 font-semibold text-gray-700 border-r border-gray-300">🏦 Total Taken Out</td>
                    <td className="px-8 py-3 text-right font-bold text-orange-600">{formatCrores(calculateCashFlow().totalTakenOut)}</td>
                  </tr>
                  <tr className={`${calculateCashFlow().netInvested >= 0 ? 'bg-blue-50 hover:bg-blue-100' : 'bg-purple-50 hover:bg-purple-100'} transition-colors border-t-2 border-gray-400`}>
                    <td className="px-8 py-3 font-semibold text-gray-700 border-r border-gray-300">📉 Decreased Positions</td>
                    <td className="px-8 py-3 text-center font-bold text-red-600 border-r border-gray-300">{sortedData.filter(s => s.qtyDiff < 0).length}</td>
                    <td className="px-8 py-3 font-bold text-gray-800 border-r border-gray-300">📈 Net Cash Invested</td>
                    <td className={`px-8 py-3 text-right font-bold ${
                      calculateCashFlow().netInvested >= 0 ? 'text-blue-600' : 'text-purple-600'
                    }`}>
                      {formatCrores(calculateCashFlow().netInvested)}
                    </td>
                  </tr>
                </tbody>
              </table>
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
            className="bg-white rounded-xl shadow-2xl w-11/12 h-auto flex flex-col" 
            style={{ backgroundColor: 'white', borderRadius: '0.75rem', maxHeight: '90vh' }}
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

              {/* Scrollable Chart Container */}
              <div className="overflow-x-auto overflow-y-hidden border border-gray-200 rounded-lg bg-gray-50">
                <div style={{ minWidth: '800px', width: '100%' }}>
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
                </div>
              </div>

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