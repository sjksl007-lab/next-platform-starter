'use client';

import { useState } from 'react';

function formatNumber(num) {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1) + 'B';
    }
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function formatMarketCap(millions) {
    if (millions >= 1000) {
        return '$' + (millions / 1000).toFixed(1) + 'B';
    }
    return '$' + millions + 'M';
}

function TrendIcon({ trend }) {
    if (trend === 'up') {
        return (
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
        );
    }
    if (trend === 'down') {
        return (
            <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
        );
    }
    return (
        <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
    );
}

function SignalBadge({ signal }) {
    const colors = {
        'Strong Buy': 'bg-green-500 text-white',
        'Buy': 'bg-green-400 text-green-900',
        'Hold': 'bg-yellow-400 text-yellow-900',
        'Neutral': 'bg-gray-400 text-gray-900'
    };
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded ${colors[signal] || 'bg-gray-400'}`}>
            {signal}
        </span>
    );
}

function FutureSignalBar({ value }) {
    const getColor = (val) => {
        if (val >= 80) return 'bg-green-500';
        if (val >= 60) return 'bg-green-400';
        if (val >= 40) return 'bg-yellow-400';
        return 'bg-red-400';
    };

    return (
        <div className="flex items-center gap-2">
            <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                    className={`h-full ${getColor(value)} rounded-full`}
                    style={{ width: `${value}%` }}
                />
            </div>
            <span className="text-xs text-gray-300">{value}</span>
        </div>
    );
}

function RSIIndicator({ value }) {
    let color = 'text-gray-400';
    let status = 'Neutral';

    if (value >= 70) {
        color = 'text-red-400';
        status = 'Overbought';
    } else if (value <= 30) {
        color = 'text-green-400';
        status = 'Oversold';
    }

    return (
        <div className="flex flex-col">
            <span className={`font-medium ${color}`}>{value}</span>
            <span className="text-xs text-gray-500">{status}</span>
        </div>
    );
}

export function StockTable({ stocks, onSort, sortBy, sortOrder }) {
    const handleSort = (column) => {
        if (onSort) {
            const newOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
            onSort(column, newOrder);
        }
    };

    const SortableHeader = ({ column, children, className = '' }) => (
        <th
            className={`px-3 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white transition-colors ${className}`}
            onClick={() => handleSort(column)}
        >
            <div className="flex items-center gap-1">
                {children}
                {sortBy === column && (
                    <span className="text-primary">
                        {sortOrder === 'asc' ? '↑' : '↓'}
                    </span>
                )}
            </div>
        </th>
    );

    return (
        <div className="overflow-x-auto rounded-lg">
            <table className="min-w-full">
                <thead className="bg-gray-800/50">
                    <tr>
                        <SortableHeader column="rank" className="w-12">#</SortableHeader>
                        <SortableHeader column="symbol">Symbol</SortableHeader>
                        <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Sector</th>
                        <SortableHeader column="price">Price</SortableHeader>
                        <SortableHeader column="changePercent">Change</SortableHeader>
                        <SortableHeader column="volume">Volume</SortableHeader>
                        <SortableHeader column="marketCap">Mkt Cap</SortableHeader>
                        <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Signal</th>
                        <SortableHeader column="futureSignal">Future Rating</SortableHeader>
                        <SortableHeader column="volatility">Volatility</SortableHeader>
                        <SortableHeader column="rsi">RSI</SortableHeader>
                        <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">52W Range</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                    {stocks.map((stock) => (
                        <tr key={stock.id} className="hover:bg-gray-800/30 transition-colors">
                            <td className="px-3 py-3 text-sm text-gray-400">{stock.rank}</td>
                            <td className="px-3 py-3">
                                <div className="flex items-center gap-2">
                                    <TrendIcon trend={stock.trend} />
                                    <div>
                                        <div className="font-semibold text-white">{stock.symbol}</div>
                                        <div className="text-xs text-gray-400 truncate max-w-[150px]">{stock.name}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-3 py-3">
                                <span className="px-2 py-1 text-xs bg-gray-700 rounded text-gray-300">
                                    {stock.sector}
                                </span>
                            </td>
                            <td className="px-3 py-3 font-medium text-white">
                                ${stock.price.toFixed(2)}
                            </td>
                            <td className="px-3 py-3">
                                <div className={`font-medium ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                                    <span className="text-xs ml-1">
                                        ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                                    </span>
                                </div>
                            </td>
                            <td className="px-3 py-3 text-sm text-gray-300">
                                {formatNumber(stock.volume)}
                            </td>
                            <td className="px-3 py-3 text-sm text-gray-300">
                                {formatMarketCap(stock.marketCap)}
                            </td>
                            <td className="px-3 py-3">
                                <SignalBadge signal={stock.signal} />
                            </td>
                            <td className="px-3 py-3">
                                <FutureSignalBar value={stock.futureSignal} />
                            </td>
                            <td className="px-3 py-3 text-sm text-gray-300">
                                {stock.volatility}%
                            </td>
                            <td className="px-3 py-3">
                                <RSIIndicator value={stock.rsi} />
                            </td>
                            <td className="px-3 py-3 text-sm">
                                <div className="flex flex-col text-xs">
                                    <span className="text-green-400">H: ${stock.high52w}</span>
                                    <span className="text-red-400">L: ${stock.low52w}</span>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
