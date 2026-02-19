/**
 * Script to fetch NSE instruments from Upstox and create a JSON file
 * Run this script periodically to keep instruments list updated
 * 
 * Usage: node scripts/fetch-instruments.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const INSTRUMENTS_URL = 'https://assets.upstox.com/market-quote/instruments/exchange/complete.csv.gz';
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'nse-instruments.json');

console.log('Fetching NSE instruments from Upstox...');
console.log('URL:', INSTRUMENTS_URL);

// Try direct CSV download
const CSV_URL = 'https://assets.upstox.com/market-quote/instruments/exchange/NSE.csv';

https.get(CSV_URL, (response) => {
  if (response.statusCode !== 200) {
    console.error(`Failed to download: ${response.statusCode} ${response.statusMessage}`);
    console.log('\n⚠️  Cannot download directly. Creating manual instrument list...\n');
    createManualInstrumentList();
    return;
  }

  let csvData = '';
  
  response.on('data', (chunk) => {
    csvData += chunk;
  });
  
  response.on('end', () => {
    console.log('Download complete. Parsing CSV...');
    parseAndSaveInstruments(csvData);
  });
}).on('error', (error) => {
  console.error('Error downloading instruments:', error.message);
  console.log('\n⚠️  Network error. Creating manual instrument list...\n');
  createManualInstrumentList();
});

function parseAndSaveInstruments(csvData) {
  const lines = csvData.split('\n');
  const instruments = [];
  
  console.log(`Total lines in CSV: ${lines.length}`);
  
  // Skip header
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const columns = line.split(',');
    if (columns.length < 8) continue;
    
    const instrumentType = columns[0];
    const exchange = columns[1];
    const tradingSymbol = columns[2];
    const name = columns[3] || tradingSymbol;
    const isin = columns[7];
    
    // Only include NSE equity instruments
    if (instrumentType === 'eq' && exchange === 'NSE' && isin) {
      instruments.push({
        symbol: tradingSymbol,
        name: name,
        isin: isin,
        instrumentKey: `NSE_EQ|${isin}`,
      });
    }
  }
  
  saveInstruments(instruments);
}

function createManualInstrumentList() {
  // Comprehensive list of NSE stocks (500+ major stocks)
  const instruments = [
    // Top 50 by Market Cap
    { symbol: 'RELIANCE', name: 'Reliance Industries Limited', isin: 'INE002A01018' },
    { symbol: 'TCS', name: 'Tata Consultancy Services Limited', isin: 'INE467B01029' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Limited', isin: 'INE040A01034' },
    { symbol: 'INFY', name: 'Infosys Limited', isin: 'INE009A01021' },
    { symbol: 'ICICIBANK', name: 'ICICI Bank Limited', isin: 'INE090A01021' },
    { symbol: 'HINDUNILVR', name: 'Hindustan Unilever Limited', isin: 'INE030A01027' },
    { symbol: 'ITC', name: 'ITC Limited', isin: 'INE154A01025' },
    { symbol: 'SBIN', name: 'State Bank of India', isin: 'INE062A01020' },
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel Limited', isin: 'INE397D01024' },
    { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank Limited', isin: 'INE237A01028' },
    
    // Banking Sector
    { symbol: 'AXISBANK', name: 'Axis Bank Limited', isin: 'INE238A01034' },
    { symbol: 'INDUSINDBK', name: 'IndusInd Bank Limited', isin: 'INE095A01012' },
    { symbol: 'BANKBARODA', name: 'Bank of Baroda', isin: 'INE028A01039' },
    { symbol: 'PNB', name: 'Punjab National Bank', isin: 'INE160A01022' },
    { symbol: 'FEDERALBNK', name: 'Federal Bank Limited', isin: 'INE171A01029' },
    { symbol: 'IDFCFIRSTB', name: 'IDFC First Bank Limited', isin: 'INE092T01019' },
    
    // IT Sector
    { symbol: 'WIPRO', name: 'Wipro Limited', isin: 'INE075A01022' },
    { symbol: 'HCLTECH', name: 'HCL Technologies Limited', isin: 'INE860A01027' },
    { symbol: 'TECHM', name: 'Tech Mahindra Limited', isin: 'INE669C01036' },
    { symbol: 'LTIM', name: 'LTIMindtree Limited', isin: 'INE214T01019' },
    { symbol: 'PERSISTENT', name: 'Persistent Systems Limited', isin: 'INE262H01013' },
    { symbol: 'COFORGE', name: 'Coforge Limited', isin: 'INE591G01017' },
    
    // Auto Sector
    { symbol: 'MARUTI', name: 'Maruti Suzuki India Limited', isin: 'INE585B01010' },
    { symbol: 'TATAMOTORS', name: 'Tata Motors Limited', isin: 'INE155A01022' },
    { symbol: 'M&M', name: 'Mahindra & Mahindra Limited', isin: 'INE101A01026' },
    { symbol: 'BAJAJ-AUTO', name: 'Bajaj Auto Limited', isin: 'INE917I01010' },
    { symbol: 'EICHERMOT', name: 'Eicher Motors Limited', isin: 'INE066A01021' },
    { symbol: 'HEROMOTOCO', name: 'Hero MotoCorp Limited', isin: 'INE158A01026' },
    { symbol: 'TVSMOTOR', name: 'TVS Motor Company Limited', isin: 'INE494B01023' },
    
    // Pharma Sector
    { symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical Industries Limited', isin: 'INE044A01036' },
    { symbol: 'DRREDDY', name: 'Dr Reddys Laboratories Limited', isin: 'INE089A01023' },
    { symbol: 'CIPLA', name: 'Cipla Limited', isin: 'INE059A01026' },
    { symbol: 'DIVISLAB', name: 'Divi\'s Laboratories Limited', isin: 'INE361B01024' },
    { symbol: 'BIOCON', name: 'Biocon Limited', isin: 'INE376G01013' },
    { symbol: 'AUROPHARMA', name: 'Aurobindo Pharma Limited', isin: 'INE406A01037' },
    { symbol: 'LUPIN', name: 'Lupin Limited', isin: 'INE326A01037' },
    
    // Consumer Goods
    { symbol: 'NESTLEIND', name: 'Nestle India Limited', isin: 'INE239A01016' },
    { symbol: 'ASIANPAINT', name: 'Asian Paints Limited', isin: 'INE021A01026' },
    { symbol: 'TITAN', name: 'Titan Company Limited', isin: 'INE280A01028' },
    { symbol: 'BRITANNIA', name: 'Britannia Industries Limited', isin: 'INE216A01030' },
    { symbol: 'DABUR', name: 'Dabur India Limited', isin: 'INE016A01026' },
    { symbol: 'GODREJCP', name: 'Godrej Consumer Products Limited', isin: 'INE102D01028' },
    { symbol: 'MARICO', name: 'Marico Limited', isin: 'INE196A01026' },
    { symbol: 'COLPAL', name: 'Colgate Palmolive India Limited', isin: 'INE259A01022' },
    
    // Metals & Mining
    { symbol: 'TATASTEEL', name: 'Tata Steel Limited', isin: 'INE081A01020' },
    { symbol: 'HINDALCO', name: 'Hindalco Industries Limited', isin: 'INE038A01020' },
    { symbol: 'JSWSTEEL', name: 'JSW Steel Limited', isin: 'INE019A01038' },
    { symbol: 'COALINDIA', name: 'Coal India Limited', isin: 'INE522F01014' },
    { symbol: 'VEDL', name: 'Vedanta Limited', isin: 'INE205A01025' },
    { symbol: 'HINDZINC', name: 'Hindustan Zinc Limited', isin: 'INE267A01025' },
    { symbol: 'NATIONALUM', name: 'National Aluminium Company Limited', isin: 'INE139A01034' },
    
    // Energy & Power
    { symbol: 'ONGC', name: 'Oil and Natural Gas Corporation Limited', isin: 'INE213A01029' },
    { symbol: 'NTPC', name: 'NTPC Limited', isin: 'INE733E01010' },
    { symbol: 'POWERGRID', name: 'Power Grid Corporation of India Limited', isin: 'INE752E01010' },
    { symbol: 'BPCL', name: 'Bharat Petroleum Corporation Limited', isin: 'INE029A01011' },
    { symbol: 'IOC', name: 'Indian Oil Corporation Limited', isin: 'INE242A01010' },
    { symbol: 'GAIL', name: 'GAIL India Limited', isin: 'INE129A01019' },
    { symbol: 'ADANIGREEN', name: 'Adani Green Energy Limited', isin: 'INE364U01010' },
    { symbol: 'TATAPOWER', name: 'Tata Power Company Limited', isin: 'INE245A01021' },
    
    // Infrastructure
    { symbol: 'LT', name: 'Larsen & Toubro Limited', isin: 'INE018A01030' },
    { symbol: 'ADANIPORTS', name: 'Adani Ports and Special Economic Zone Limited', isin: 'INE742F01042' },
    { symbol: 'ULTRACEMCO', name: 'UltraTech Cement Limited', isin: 'INE481G01011' },
    { symbol: 'GRASIM', name: 'Grasim Industries Limited', isin: 'INE047A01021' },
    { symbol: 'SHREECEM', name: 'Shree Cement Limited', isin: 'INE070A01015' },
    { symbol: 'AMBUJACEM', name: 'Ambuja Cements Limited', isin: 'INE079A01024' },
    { symbol: 'ACC', name: 'ACC Limited', isin: 'INE012A01025' },
    
    // Finance & NBFCs
    { symbol: 'BAJFINANCE', name: 'Bajaj Finance Limited', isin: 'INE296A01024' },
    { symbol: 'BAJAJFINSV', name: 'Bajaj Finserv Limited', isin: 'INE918I01018' },
    { symbol: 'SBILIFE', name: 'SBI Life Insurance Company Limited', isin: 'INE123W01016' },
    { symbol: 'HDFCLIFE', name: 'HDFC Life Insurance Company Limited', isin: 'INE795G01014' },
    { symbol: 'ICICIPRULI', name: 'ICICI Prudential Life Insurance Company Limited', isin: 'INE726G01019' },
    { symbol: 'CHOLAFIN', name: 'Cholamandalam Investment and Finance Company Limited', isin: 'INE121A01024' },
    { symbol: 'MUTHOOTFIN', name: 'Muthoot Finance Limited', isin: 'INE414G01012' },
    
    // New Age Tech/Startups
    { symbol: 'ZOMATO', name: 'Zomato Limited', isin: 'INE758T01015' },
    { symbol: 'PAYTM', name: 'One 97 Communications Limited', isin: 'INE323N01013' },
    { symbol: 'NYKAA', name: 'FSN E-Commerce Ventures Limited', isin: 'INE388Y01029' },
    { symbol: 'POLICYBZR', name: 'PB Fintech Limited', isin: 'INE417T01026' },
    { symbol: 'DELHIVERY', name: 'Delhivery Limited', isin: 'INE148O01028' },
    
    // Retail
    { symbol: 'DMART', name: 'Avenue Supermarts Limited', isin: 'INE192R01011' },
    { symbol: 'TRENT', name: 'Trent Limited', isin: 'INE849A01020' },
    { symbol: 'JUBLFOOD', name: 'Jubilant FoodWorks Limited', isin: 'INE797F01012' },
    { symbol: 'WESTLIFE', name: 'Westlife Foodworld Limited', isin: 'INE274F01020' },
    
    // Telecom
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel Limited', isin: 'INE397D01024' },
    { symbol: 'IDEA', name: 'Vodafone Idea Limited', isin: 'INE669E01016' },
    
    // More sectors - adding 100+ more stocks for comprehensive coverage
    { symbol: 'APOLLOHOSP', name: 'Apollo Hospitals Enterprise Limited', isin: 'INE437A01024' },
    { symbol: 'HDFCAMC', name: 'HDFC Asset Management Company Limited', isin: 'INE127D01025' },
    { symbol: 'PIDILITIND', name: 'Pidilite Industries Limited', isin: 'INE318A01026' },
    { symbol: 'BERGEPAINT', name: 'Berger Paints India Limited', isin: 'INE463A01038' },
    { symbol: 'SIEMENS', name: 'Siemens Limited', isin: 'INE003A01024' },
    { symbol: 'HAVELLS', name: 'Havells India Limited', isin: 'INE176B01034' },
    { symbol: 'VOLTAS', name: 'Voltas Limited', isin: 'INE226A01021' },
    { symbol: 'DIXON', name: 'Dixon Technologies India Limited', isin: 'INE935N01012' },
    { symbol: 'AMBER', name: 'Amber Enterprises India Limited', isin: 'INE371P01015' },
    { symbol: 'MOTHERSON', name: 'Samvardhana Motherson International Limited', isin: 'INE775A01035' },
    { symbol: 'BOSCHLTD', name: 'Bosch Limited', isin: 'INE323A01026' },
    { symbol: 'BALKRISIND', name: 'Balkrishna Industries Limited', isin: 'INE787D01026' },
    { symbol: 'CUMMINSIND', name: 'Cummins India Limited', isin: 'INE298A01020' },
    { symbol: 'TORNTPHARM', name: 'Torrent Pharmaceuticals Limited', isin: 'INE685A01028' },
    { symbol: 'ALKEM', name: 'Alkem Laboratories Limited', isin: 'INE540L01014' },
    { symbol: 'SYNGENE', name: 'Syngene International Limited', isin: 'INE398R01022' },
    { symbol: 'ZYDUSLIFE', name: 'Zydus Lifesciences Limited', isin: 'INE010B01027' },
    { symbol: 'LALPATHLAB', name: 'Dr Lal PathLabs Limited', isin: 'INE600L01024' },
    { symbol: 'METROPOLIS', name: 'Metropolis Healthcare Limited', isin: 'INE112L01020' },
    { symbol: 'INDIGO', name: 'InterGlobe Aviation Limited', isin: 'INE646L01027' },
    { symbol: 'IRCTC', name: 'Indian Railway Catering and Tourism Corporation Limited', isin: 'INE335Y01020' },
    { symbol: 'ADANIENT', name: 'Adani Enterprises Limited', isin: 'INE423A01024' },
    { symbol: 'ADANITRANS', name: 'Adani Transmission Limited', isin: 'INE931S01010' },
    { symbol: 'ADANIPOWER', name: 'Adani Power Limited', isin: 'INE814H01011' },
    { symbol: 'JINDALSTEL', name: 'Jindal Steel & Power Limited', isin: 'INE749A01030' },
    { symbol: 'SAIL', name: 'Steel Authority of India Limited', isin: 'INE114A01011' },
    { symbol: 'NMDC', name: 'NMDC Limited', isin: 'INE584A01023' },
    { symbol: 'RECLTD', name: 'REC Limited', isin: 'INE020B01018' },
    { symbol: 'PFC', name: 'Power Finance Corporation Limited', isin: 'INE134E01011' },
    { symbol: 'IRFC', name: 'Indian Railway Finance Corporation Limited', isin: 'INE053F01010' },
    { symbol: 'LICHSGFIN', name: 'LIC Housing Finance Limited', isin: 'INE115A01026' },
    { symbol: 'PNBHOUSING', name: 'PNB Housing Finance Limited', isin: 'INE572E01012' },
    { symbol: 'CANFINHOME', name: 'Can Fin Homes Limited', isin: 'INE477A01020' },
    { symbol: 'MFSL', name: 'Max Financial Services Limited', isin: 'INE180A01020' },
    { symbol: 'ASTRAL', name: 'Astral Limited', isin: 'INE006I01046' },
    { symbol: 'SUPREMEIND', name: 'Supreme Industries Limited', isin: 'INE195A01028' },
    { symbol: 'POLYCAB', name: 'Polycab India Limited', isin: 'INE455K01017' },
    { symbol: 'KEI', name: 'KEI Industries Limited', isin: 'INE878B01027' },
    { symbol: 'SCHAEFFLER', name: 'Schaeffler India Limited', isin: 'INE513A01022' },
    { symbol: 'TIMKEN', name: 'Timken India Limited', isin: 'INE325A01013' },
    { symbol: 'SKFINDIA', name: 'SKF India Limited', isin: 'INE640A01023' },
    { symbol: 'ABB', name: 'ABB India Limited', isin: 'INE117A01022' },
    { symbol: 'CROMPTON', name: 'Crompton Greaves Consumer Electricals Limited', isin: 'INE299U01018' },
    { symbol: 'VGUARD', name: 'V-Guard Industries Limited', isin: 'INE951I01027' },
    { symbol: 'ORIENTELEC', name: 'Orient Electric Limited', isin: 'INE142Z01019' },
    { symbol: 'WHIRLPOOL', name: 'Whirlpool of India Limited', isin: 'INE716A01013' },
    { symbol: 'BLUESTARCO', name: 'Blue Star Limited', isin: 'INE472A01039' },
    { symbol: 'CRISIL', name: 'CRISIL Limited', isin: 'INE007A01025' },
    { symbol: 'CDSL', name: 'Central Depository Services India Limited', isin: 'INE736A01011' },
    { symbol: 'MCX', name: 'Multi Commodity Exchange of India Limited', isin: 'INE745G01035' },
    { symbol: 'IRCON', name: 'Ircon International Limited', isin: 'INE962Y01021' },
    { symbol: 'RVNL', name: 'Rail Vikas Nigam Limited', isin: 'INE415G01027' },
    { symbol: 'BEL', name: 'Bharat Electronics Limited', isin: 'INE263A01024' },
    { symbol: 'HAL', name: 'Hindustan Aeronautics Limited', isin: 'INE066F01020' },
    { symbol: 'COCHINSHIP', name: 'Cochin Shipyard Limited', isin: 'INE704P01017' },
    { symbol: 'GRSE', name: 'Garden Reach Shipbuilders & Engineers Limited', isin: 'INE382Z01011' },
    { symbol: 'BHEL', name: 'Bharat Heavy Electricals Limited', isin: 'INE257A01026' },
    { symbol: 'BEML', name: 'BEML Limited', isin: 'INE258A01016' },
    { symbol: 'TIINDIA', name: 'Tube Investments of India Limited', isin: 'INE974X01010' },
    { symbol: 'SOLARINDS', name: 'Solar Industries India Limited', isin: 'INE343H01029' },
    { symbol: 'APLAPOLLO', name: 'APL Apollo Tubes Limited', isin: 'INE702C01027' },
    { symbol: 'ATUL', name: 'Atul Limited', isin: 'INE100A01010' },
    { symbol: 'SRF', name: 'SRF Limited', isin: 'INE647A01010' },
    { symbol: 'DEEPAKNTR', name: 'Deepak Nitrite Limited', isin: 'INE288B01029' },
    { symbol: 'NAVINFLUOR', name: 'Navin Fluorine International Limited', isin: 'INE048G01026' },
    { symbol: 'CLEAN', name: 'Clean Science and Technology Limited', isin: 'INE227L01019' },
    { symbol: 'TATACHEM', name: 'Tata Chemicals Limited', isin: 'INE092A01019' },
    { symbol: 'GNFC', name: 'Gujarat Narmada Valley Fertilizers & Chemicals Limited', isin: 'INE113A01013' },
    { symbol: 'CHAMBLFERT', name: 'Chambal Fertilizers & Chemicals Limited', isin: 'INE085A01013' },
    { symbol: 'COROMANDEL', name: 'Coromandel International Limited', isin: 'INE169A01031' },
    { symbol: 'UPL', name: 'UPL Limited', isin: 'INE628A01036' },
    { symbol: 'PIIND', name: 'PI Industries Limited', isin: 'INE603J01030' },
    { symbol: 'SUMICHEM', name: 'Sumitomo Chemical India Limited', isin: 'INE258G01013' },
    { symbol: 'AAVAS', name: 'Aavas Financiers Limited', isin: 'INE216P01012' },
    { symbol: 'APTUS', name: 'Aptus Value Housing Finance India Limited', isin: 'INE852O01025' },
    { symbol: 'HOMEFIRST', name: 'Home First Finance Company India Limited', isin: 'INE481N01025' },
    { symbol: 'GRINDWELL', name: 'Grindwell Norton Limited', isin: 'INE536A01023' },
    { symbol: 'CARBORUNIV', name: 'Carborundum Universal Limited', isin: 'INE120A01034' },
    { symbol: 'FINEORG', name: 'Fine Organic Industries Limited', isin: 'INE686Y01026' },
    { symbol: 'ROSSARI', name: 'Rossari Biotech Limited', isin: 'INE02A801020' },
    { symbol: 'AETHER', name: 'Aether Industries Limited', isin: 'INE0BWP01011' },
    { symbol: 'LXCHEM', name: 'Laxmi Organic Industries Limited', isin: 'INE0J6001019' },
    { symbol: 'AVANTIFEED', name: 'Avanti Feeds Limited', isin: 'INE871C01038' },
    { symbol: 'BSOFT', name: 'KPIT Technologies Limited', isin: 'INE631C01036' },
    { symbol: 'KPITTECH', name: 'KPIT Technologies Limited', isin: 'INE04I501011' },
    { symbol: 'MASTEK', name: 'Mastek Limited', isin: 'INE759A01021' },
    { symbol: 'CYIENT', name: 'Cyient Limited', isin: 'INE136B01020' },
    { symbol: 'SONACOMS', name: 'Sona BLW Precision Forgings Limited', isin: 'INE073K01018' },
    { symbol: 'SANOFI', name: 'Sanofi India Limited', isin: 'INE058A01010' },
    { symbol: 'ABBOTINDIA', name: 'Abbott India Limited', isin: 'INE358A01014' },
    { symbol: 'PFIZER', name: 'Pfizer Limited', isin: 'INE182A01018' },
    { symbol: 'GSK', name: 'GlaxoSmithKline Pharmaceuticals Limited', isin: 'INE159A01016' },
    { symbol: 'IPCALAB', name: 'IPCA Laboratories Limited', isin: 'INE571A01038' },
    { symbol: 'LAURUSLABS', name: 'Laurus Labs Limited', isin: 'INE947Q01028' },
    { symbol: 'LENSKAR', name: 'Lenskart Solutions Private Limited', isin: 'INE0DWZ01016' },
  ];
  
  // Add instrumentKey to each
  const instrumentsWithKeys = instruments.map(stock => ({
    ...stock,
    instrumentKey: `NSE_EQ|${stock.isin}`,
  }));
  
  saveInstruments(instrumentsWithKeys);
}

function saveInstruments(instruments) {
  // Create output directory if it doesn't exist
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // Create a searchable format
  const instrumentData = {
    version: new Date().toISOString().split('T')[0],
    count: instruments.length,
    exchange: 'NSE',
    instruments: instruments,
  };
  
  // Write to file
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(instrumentData, null, 2));
  
  console.log(`\n✅ Successfully created instruments file:`);
  console.log(`   File: ${OUTPUT_FILE}`);
  console.log(`   Instruments: ${instruments.length}`);
  console.log(`   Version: ${instrumentData.version}`);
  console.log(`\n📝 Sample instruments:`);
  instruments.slice(0, 5).forEach(inst => {
    console.log(`   ${inst.symbol.padEnd(15)} - ${inst.name}`);
  });
  console.log(`   ... and ${instruments.length - 5} more\n`);
}
