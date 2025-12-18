// Stock signals data for top 100 low-cap high-performing stocks
// In a production environment, this would be fetched from a real API

const stockSectors = [
    'Technology', 'Healthcare', 'Energy', 'Finance', 'Consumer Goods',
    'Industrial', 'Materials', 'Utilities', 'Real Estate', 'Communications'
];

const signalTypes = ['Strong Buy', 'Buy', 'Hold', 'Neutral'];
const trendDirections = ['up', 'down', 'stable'];

// Generate deterministic but realistic stock data
function generateStockData() {
    const stockSymbols = [
        { symbol: 'NVAX', name: 'Novavax Inc', sector: 'Healthcare' },
        { symbol: 'PLUG', name: 'Plug Power Inc', sector: 'Energy' },
        { symbol: 'MARA', name: 'Marathon Digital Holdings', sector: 'Technology' },
        { symbol: 'RIOT', name: 'Riot Platforms Inc', sector: 'Technology' },
        { symbol: 'LCID', name: 'Lucid Group Inc', sector: 'Consumer Goods' },
        { symbol: 'SOFI', name: 'SoFi Technologies Inc', sector: 'Finance' },
        { symbol: 'PLTR', name: 'Palantir Technologies Inc', sector: 'Technology' },
        { symbol: 'NIO', name: 'NIO Inc', sector: 'Consumer Goods' },
        { symbol: 'RIVN', name: 'Rivian Automotive Inc', sector: 'Consumer Goods' },
        { symbol: 'DKNG', name: 'DraftKings Inc', sector: 'Technology' },
        { symbol: 'HOOD', name: 'Robinhood Markets Inc', sector: 'Finance' },
        { symbol: 'COIN', name: 'Coinbase Global Inc', sector: 'Finance' },
        { symbol: 'BYND', name: 'Beyond Meat Inc', sector: 'Consumer Goods' },
        { symbol: 'SKLZ', name: 'Skillz Inc', sector: 'Technology' },
        { symbol: 'OPEN', name: 'Opendoor Technologies Inc', sector: 'Real Estate' },
        { symbol: 'CLOV', name: 'Clover Health Investments', sector: 'Healthcare' },
        { symbol: 'WISH', name: 'ContextLogic Inc', sector: 'Technology' },
        { symbol: 'FCEL', name: 'FuelCell Energy Inc', sector: 'Energy' },
        { symbol: 'BLNK', name: 'Blink Charging Co', sector: 'Energy' },
        { symbol: 'CHPT', name: 'ChargePoint Holdings Inc', sector: 'Energy' },
        { symbol: 'QS', name: 'QuantumScape Corporation', sector: 'Materials' },
        { symbol: 'LAZR', name: 'Luminar Technologies Inc', sector: 'Technology' },
        { symbol: 'GOEV', name: 'Canoo Inc', sector: 'Consumer Goods' },
        { symbol: 'WKHS', name: 'Workhorse Group Inc', sector: 'Industrial' },
        { symbol: 'RIDE', name: 'Lordstown Motors Corp', sector: 'Consumer Goods' },
        { symbol: 'NKLA', name: 'Nikola Corporation', sector: 'Industrial' },
        { symbol: 'HYLN', name: 'Hyliion Holdings Corp', sector: 'Industrial' },
        { symbol: 'SPCE', name: 'Virgin Galactic Holdings', sector: 'Industrial' },
        { symbol: 'ASTR', name: 'Astra Space Inc', sector: 'Industrial' },
        { symbol: 'RKT', name: 'Rocket Companies Inc', sector: 'Finance' },
        { symbol: 'UWMC', name: 'UWM Holdings Corporation', sector: 'Finance' },
        { symbol: 'BARK', name: 'BARK Inc', sector: 'Consumer Goods' },
        { symbol: 'OATLY', name: 'Oatly Group AB', sector: 'Consumer Goods' },
        { symbol: 'DNMR', name: 'Danimer Scientific Inc', sector: 'Materials' },
        { symbol: 'STEM', name: 'Stem Inc', sector: 'Energy' },
        { symbol: 'ARRY', name: 'Array Technologies Inc', sector: 'Energy' },
        { symbol: 'CLNE', name: 'Clean Energy Fuels Corp', sector: 'Energy' },
        { symbol: 'TELL', name: 'Tellurian Inc', sector: 'Energy' },
        { symbol: 'GEVO', name: 'Gevo Inc', sector: 'Energy' },
        { symbol: 'ASTS', name: 'AST SpaceMobile Inc', sector: 'Communications' },
        { symbol: 'IONQ', name: 'IonQ Inc', sector: 'Technology' },
        { symbol: 'DNA', name: 'Ginkgo Bioworks Holdings', sector: 'Healthcare' },
        { symbol: 'ME', name: '23andMe Holding Co', sector: 'Healthcare' },
        { symbol: 'HIMS', name: 'Hims & Hers Health Inc', sector: 'Healthcare' },
        { symbol: 'SDGR', name: 'Schrodinger Inc', sector: 'Healthcare' },
        { symbol: 'BEAM', name: 'Beam Therapeutics Inc', sector: 'Healthcare' },
        { symbol: 'CRSP', name: 'CRISPR Therapeutics AG', sector: 'Healthcare' },
        { symbol: 'EDIT', name: 'Editas Medicine Inc', sector: 'Healthcare' },
        { symbol: 'NTLA', name: 'Intellia Therapeutics Inc', sector: 'Healthcare' },
        { symbol: 'VERV', name: 'Verve Therapeutics Inc', sector: 'Healthcare' },
        { symbol: 'PATH', name: 'UiPath Inc', sector: 'Technology' },
        { symbol: 'CFLT', name: 'Confluent Inc', sector: 'Technology' },
        { symbol: 'DOCN', name: 'DigitalOcean Holdings Inc', sector: 'Technology' },
        { symbol: 'GTLB', name: 'GitLab Inc', sector: 'Technology' },
        { symbol: 'MNDY', name: 'monday.com Ltd', sector: 'Technology' },
        { symbol: 'SMAR', name: 'Smartsheet Inc', sector: 'Technology' },
        { symbol: 'BRZE', name: 'Braze Inc', sector: 'Technology' },
        { symbol: 'AMPL', name: 'Amplitude Inc', sector: 'Technology' },
        { symbol: 'FRSH', name: 'Freshworks Inc', sector: 'Technology' },
        { symbol: 'SUMO', name: 'Sumo Logic Inc', sector: 'Technology' },
        { symbol: 'AI', name: 'C3.ai Inc', sector: 'Technology' },
        { symbol: 'BIGC', name: 'BigCommerce Holdings Inc', sector: 'Technology' },
        { symbol: 'BILL', name: 'Bill Holdings Inc', sector: 'Technology' },
        { symbol: 'AFRM', name: 'Affirm Holdings Inc', sector: 'Finance' },
        { symbol: 'UPST', name: 'Upstart Holdings Inc', sector: 'Finance' },
        { symbol: 'LMND', name: 'Lemonade Inc', sector: 'Finance' },
        { symbol: 'ROOT', name: 'Root Inc', sector: 'Finance' },
        { symbol: 'OSCR', name: 'Oscar Health Inc', sector: 'Healthcare' },
        { symbol: 'COUR', name: 'Coursera Inc', sector: 'Technology' },
        { symbol: 'DUOL', name: 'Duolingo Inc', sector: 'Technology' },
        { symbol: 'ASAN', name: 'Asana Inc', sector: 'Technology' },
        { symbol: 'ABNB', name: 'Airbnb Inc', sector: 'Technology' },
        { symbol: 'DASH', name: 'DoorDash Inc', sector: 'Technology' },
        { symbol: 'RBLX', name: 'Roblox Corporation', sector: 'Technology' },
        { symbol: 'U', name: 'Unity Software Inc', sector: 'Technology' },
        { symbol: 'SNOW', name: 'Snowflake Inc', sector: 'Technology' },
        { symbol: 'MDB', name: 'MongoDB Inc', sector: 'Technology' },
        { symbol: 'NET', name: 'Cloudflare Inc', sector: 'Technology' },
        { symbol: 'CRWD', name: 'CrowdStrike Holdings Inc', sector: 'Technology' },
        { symbol: 'ZS', name: 'Zscaler Inc', sector: 'Technology' },
        { symbol: 'OKTA', name: 'Okta Inc', sector: 'Technology' },
        { symbol: 'DDOG', name: 'Datadog Inc', sector: 'Technology' },
        { symbol: 'ESTC', name: 'Elastic N.V.', sector: 'Technology' },
        { symbol: 'NEWR', name: 'New Relic Inc', sector: 'Technology' },
        { symbol: 'DT', name: 'Dynatrace Inc', sector: 'Technology' },
        { symbol: 'SPT', name: 'Sprout Social Inc', sector: 'Technology' },
        { symbol: 'PINS', name: 'Pinterest Inc', sector: 'Communications' },
        { symbol: 'SNAP', name: 'Snap Inc', sector: 'Communications' },
        { symbol: 'TTD', name: 'The Trade Desk Inc', sector: 'Technology' },
        { symbol: 'ROKU', name: 'Roku Inc', sector: 'Communications' },
        { symbol: 'SPOT', name: 'Spotify Technology SA', sector: 'Communications' },
        { symbol: 'SQ', name: 'Block Inc', sector: 'Finance' },
        { symbol: 'PYPL', name: 'PayPal Holdings Inc', sector: 'Finance' },
        { symbol: 'MELI', name: 'MercadoLibre Inc', sector: 'Technology' },
        { symbol: 'SE', name: 'Sea Limited', sector: 'Technology' },
        { symbol: 'SHOP', name: 'Shopify Inc', sector: 'Technology' },
        { symbol: 'TWLO', name: 'Twilio Inc', sector: 'Communications' },
        { symbol: 'ZI', name: 'ZoomInfo Technologies Inc', sector: 'Technology' },
        { symbol: 'FSLY', name: 'Fastly Inc', sector: 'Technology' },
        { symbol: 'PCOR', name: 'Procore Technologies Inc', sector: 'Technology' }
    ];

    // Use a seeded random number generator for consistency
    const seededRandom = (seed) => {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };

    return stockSymbols.map((stock, index) => {
        const seed = index + 1;
        const price = (seededRandom(seed) * 150 + 5).toFixed(2);
        const change = ((seededRandom(seed * 2) - 0.3) * 20).toFixed(2);
        const changePercent = ((change / price) * 100).toFixed(2);
        const volume = Math.floor(seededRandom(seed * 3) * 50000000 + 1000000);
        const marketCap = Math.floor(seededRandom(seed * 4) * 5000 + 100); // in millions
        const avgVolume = Math.floor(volume * (0.8 + seededRandom(seed * 5) * 0.4));

        // Signal strength based on performance
        const signalIndex = change > 10 ? 0 : change > 5 ? 1 : change > 0 ? 2 : 3;
        const signal = signalTypes[signalIndex];

        // Trend based on recent performance
        const trend = change > 2 ? 'up' : change < -2 ? 'down' : 'stable';

        // Future signal rating (1-100)
        const futureSignal = Math.floor(seededRandom(seed * 6) * 60 + 40);

        // Volatility index
        const volatility = (seededRandom(seed * 7) * 80 + 20).toFixed(1);

        // 52 week high/low
        const high52w = (parseFloat(price) * (1 + seededRandom(seed * 8) * 0.5)).toFixed(2);
        const low52w = (parseFloat(price) * (1 - seededRandom(seed * 9) * 0.5)).toFixed(2);

        // Short interest percentage
        const shortInterest = (seededRandom(seed * 10) * 30).toFixed(1);

        // RSI (Relative Strength Index)
        const rsi = Math.floor(seededRandom(seed * 11) * 70 + 15);

        return {
            id: index + 1,
            rank: index + 1,
            symbol: stock.symbol,
            name: stock.name,
            sector: stock.sector,
            price: parseFloat(price),
            change: parseFloat(change),
            changePercent: parseFloat(changePercent),
            volume,
            avgVolume,
            marketCap,
            signal,
            trend,
            futureSignal,
            volatility: parseFloat(volatility),
            high52w: parseFloat(high52w),
            low52w: parseFloat(low52w),
            shortInterest: parseFloat(shortInterest),
            rsi
        };
    }).sort((a, b) => b.futureSignal - a.futureSignal).map((stock, index) => ({
        ...stock,
        rank: index + 1
    }));
}

export const stocks = generateStockData();

export const sectors = [...new Set(stocks.map(s => s.sector))].sort();

export function getStockBySymbol(symbol) {
    return stocks.find(s => s.symbol === symbol);
}

export function getStocksBySector(sector) {
    return stocks.filter(s => s.sector === sector);
}

export function getTopPerformers(count = 10) {
    return [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, count);
}

export function getStrongBuySignals() {
    return stocks.filter(s => s.signal === 'Strong Buy');
}

export function filterStocks({ sector, signal, minPrice, maxPrice, minMarketCap, maxMarketCap, sortBy = 'rank', sortOrder = 'asc' }) {
    let filtered = [...stocks];

    if (sector && sector !== 'all') {
        filtered = filtered.filter(s => s.sector === sector);
    }

    if (signal && signal !== 'all') {
        filtered = filtered.filter(s => s.signal === signal);
    }

    if (minPrice !== undefined) {
        filtered = filtered.filter(s => s.price >= minPrice);
    }

    if (maxPrice !== undefined) {
        filtered = filtered.filter(s => s.price <= maxPrice);
    }

    if (minMarketCap !== undefined) {
        filtered = filtered.filter(s => s.marketCap >= minMarketCap);
    }

    if (maxMarketCap !== undefined) {
        filtered = filtered.filter(s => s.marketCap <= maxMarketCap);
    }

    // Sort
    filtered.sort((a, b) => {
        let comparison = 0;
        switch (sortBy) {
            case 'rank':
                comparison = a.rank - b.rank;
                break;
            case 'symbol':
                comparison = a.symbol.localeCompare(b.symbol);
                break;
            case 'price':
                comparison = a.price - b.price;
                break;
            case 'change':
                comparison = a.change - b.change;
                break;
            case 'changePercent':
                comparison = a.changePercent - b.changePercent;
                break;
            case 'volume':
                comparison = a.volume - b.volume;
                break;
            case 'marketCap':
                comparison = a.marketCap - b.marketCap;
                break;
            case 'futureSignal':
                comparison = a.futureSignal - b.futureSignal;
                break;
            case 'volatility':
                comparison = a.volatility - b.volatility;
                break;
            case 'rsi':
                comparison = a.rsi - b.rsi;
                break;
            default:
                comparison = a.rank - b.rank;
        }
        return sortOrder === 'desc' ? -comparison : comparison;
    });

    return filtered;
}
