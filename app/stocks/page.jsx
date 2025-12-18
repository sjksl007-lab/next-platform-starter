import StocksDashboard from './dashboard';

export const metadata = {
    title: 'Stock Futures Signals Dashboard',
    description: 'Top 100 low-cap high-performing stocks with trading signals and rates'
};

export default function StocksPage() {
    return <StocksDashboard />;
}
