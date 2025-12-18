'use client';

import { useState, useMemo } from 'react';
import { stocks, sectors } from 'data/stocks';
import { StockTable } from 'components/stock-table';
import { StatsCard, TopMoverCard, SectorBreakdown, SignalDistribution } from 'components/stock-cards';
import { StockFilters } from 'components/stock-filters';

function ChartIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
    );
}

function TrendUpIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
    );
}

function SignalIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
    );
}

function FireIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
    );
}

export default function StocksDashboard() {
    const [selectedSector, setSelectedSector] = useState('all');
    const [selectedSignal, setSelectedSignal] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('rank');
    const [sortOrder, setSortOrder] = useState('asc');

    const filteredStocks = useMemo(() => {
        let result = [...stocks];

        // Apply search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                stock =>
                    stock.symbol.toLowerCase().includes(query) ||
                    stock.name.toLowerCase().includes(query)
            );
        }

        // Apply sector filter
        if (selectedSector !== 'all') {
            result = result.filter(stock => stock.sector === selectedSector);
        }

        // Apply signal filter
        if (selectedSignal !== 'all') {
            result = result.filter(stock => stock.signal === selectedSignal);
        }

        // Apply sorting
        result.sort((a, b) => {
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

        return result;
    }, [selectedSector, selectedSignal, searchQuery, sortBy, sortOrder]);

    const handleSort = (column, order) => {
        setSortBy(column);
        setSortOrder(order);
    };

    // Calculate stats
    const strongBuyCount = stocks.filter(s => s.signal === 'Strong Buy').length;
    const avgChange = (stocks.reduce((acc, s) => acc + s.changePercent, 0) / stocks.length).toFixed(2);
    const topGainers = [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
    const topVolatile = [...stocks].sort((a, b) => b.volatility - a.volatility).slice(0, 3);

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="mb-2">Stock Futures Signals</h1>
                <p className="text-gray-400">
                    Top 100 low-cap stocks with high performance potential. Monitor signals, track trends, and identify opportunities.
                </p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Total Stocks"
                    value={stocks.length}
                    subtitle="Low-cap high performers"
                    icon={<ChartIcon />}
                    color="blue"
                />
                <StatsCard
                    title="Strong Buy Signals"
                    value={strongBuyCount}
                    subtitle={`${((strongBuyCount / stocks.length) * 100).toFixed(0)}% of total`}
                    icon={<SignalIcon />}
                    color="green"
                />
                <StatsCard
                    title="Avg. Change"
                    value={`${avgChange >= 0 ? '+' : ''}${avgChange}%`}
                    subtitle="Across all stocks"
                    icon={<TrendUpIcon />}
                    color={parseFloat(avgChange) >= 0 ? 'green' : 'red'}
                />
                <StatsCard
                    title="Hot Sectors"
                    value={sectors.length}
                    subtitle="Active market sectors"
                    icon={<FireIcon />}
                    color="yellow"
                />
            </div>

            {/* Top Movers and Analytics */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Top Gainers */}
                <div className="space-y-3">
                    <h3 className="text-white">Top Gainers</h3>
                    {topGainers.map(stock => (
                        <TopMoverCard key={stock.id} stock={stock} type="gainer" />
                    ))}
                </div>

                {/* Sector Breakdown */}
                <SectorBreakdown stocks={stocks} />

                {/* Signal Distribution */}
                <SignalDistribution stocks={stocks} />
            </div>

            {/* Filters */}
            <StockFilters
                sectors={sectors}
                selectedSector={selectedSector}
                onSectorChange={setSelectedSector}
                selectedSignal={selectedSignal}
                onSignalChange={setSelectedSignal}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            {/* Results Count */}
            <div className="flex items-center justify-between">
                <p className="text-gray-400">
                    Showing <span className="text-white font-medium">{filteredStocks.length}</span> of {stocks.length} stocks
                </p>
                {(selectedSector !== 'all' || selectedSignal !== 'all' || searchQuery) && (
                    <button
                        onClick={() => {
                            setSelectedSector('all');
                            setSelectedSignal('all');
                            setSearchQuery('');
                        }}
                        className="text-sm text-primary hover:underline"
                    >
                        Clear filters
                    </button>
                )}
            </div>

            {/* Stock Table */}
            <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 overflow-hidden">
                <StockTable
                    stocks={filteredStocks}
                    onSort={handleSort}
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                />
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-900/20 border border-yellow-700/30 rounded-lg p-4">
                <p className="text-yellow-200 text-sm">
                    <strong>Disclaimer:</strong> This data is for demonstration purposes only and should not be considered as financial advice.
                    Always conduct your own research and consult with a qualified financial advisor before making investment decisions.
                </p>
            </div>
        </div>
    );
}
