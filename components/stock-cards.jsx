export function StatsCard({ title, value, subtitle, icon, color = 'primary' }) {
    const colorClasses = {
        primary: 'bg-primary/20 text-primary',
        green: 'bg-green-500/20 text-green-400',
        red: 'bg-red-500/20 text-red-400',
        yellow: 'bg-yellow-500/20 text-yellow-400',
        blue: 'bg-blue-500/20 text-blue-400'
    };

    return (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-gray-400 text-sm">{title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{value}</p>
                    {subtitle && (
                        <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
                    )}
                </div>
                {icon && (
                    <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}

export function TopMoverCard({ stock, type = 'gainer' }) {
    const isGainer = type === 'gainer';

    return (
        <div className={`bg-gray-800/50 rounded-lg p-4 border ${isGainer ? 'border-green-500/30' : 'border-red-500/30'}`}>
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{stock.symbol}</span>
                        <span className={`text-xs px-1.5 py-0.5 rounded ${isGainer ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {stock.signal}
                        </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[120px]">{stock.name}</p>
                </div>
                <div className="text-right">
                    <p className="font-medium text-white">${stock.price.toFixed(2)}</p>
                    <p className={`text-sm font-semibold ${isGainer ? 'text-green-400' : 'text-red-400'}`}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </p>
                </div>
            </div>
        </div>
    );
}

export function SectorBreakdown({ stocks }) {
    const sectorCounts = stocks.reduce((acc, stock) => {
        acc[stock.sector] = (acc[stock.sector] || 0) + 1;
        return acc;
    }, {});

    const sortedSectors = Object.entries(sectorCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 6);

    const maxCount = Math.max(...Object.values(sectorCounts));

    const sectorColors = {
        'Technology': 'bg-blue-500',
        'Healthcare': 'bg-green-500',
        'Finance': 'bg-yellow-500',
        'Energy': 'bg-orange-500',
        'Consumer Goods': 'bg-purple-500',
        'Industrial': 'bg-gray-500',
        'Communications': 'bg-pink-500',
        'Real Estate': 'bg-teal-500',
        'Materials': 'bg-indigo-500',
        'Utilities': 'bg-cyan-500'
    };

    return (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">Sector Breakdown</h3>
            <div className="space-y-3">
                {sortedSectors.map(([sector, count]) => (
                    <div key={sector}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-300">{sector}</span>
                            <span className="text-gray-400">{count}</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${sectorColors[sector] || 'bg-gray-500'} rounded-full`}
                                style={{ width: `${(count / maxCount) * 100}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function SignalDistribution({ stocks }) {
    const signalCounts = stocks.reduce((acc, stock) => {
        acc[stock.signal] = (acc[stock.signal] || 0) + 1;
        return acc;
    }, {});

    const signals = ['Strong Buy', 'Buy', 'Hold', 'Neutral'];
    const signalColors = {
        'Strong Buy': 'bg-green-500',
        'Buy': 'bg-green-400',
        'Hold': 'bg-yellow-400',
        'Neutral': 'bg-gray-400'
    };

    const total = stocks.length;

    return (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">Signal Distribution</h3>
            <div className="flex h-4 rounded-full overflow-hidden mb-3">
                {signals.map(signal => {
                    const count = signalCounts[signal] || 0;
                    const percentage = (count / total) * 100;
                    if (percentage === 0) return null;
                    return (
                        <div
                            key={signal}
                            className={signalColors[signal]}
                            style={{ width: `${percentage}%` }}
                            title={`${signal}: ${count} (${percentage.toFixed(1)}%)`}
                        />
                    );
                })}
            </div>
            <div className="grid grid-cols-2 gap-2">
                {signals.map(signal => {
                    const count = signalCounts[signal] || 0;
                    return (
                        <div key={signal} className="flex items-center gap-2 text-sm">
                            <div className={`w-3 h-3 rounded ${signalColors[signal]}`} />
                            <span className="text-gray-300">{signal}</span>
                            <span className="text-gray-500">({count})</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
