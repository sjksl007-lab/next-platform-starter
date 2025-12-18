'use client';

export function StockFilters({
    sectors,
    selectedSector,
    onSectorChange,
    selectedSignal,
    onSignalChange,
    searchQuery,
    onSearchChange
}) {
    const signals = ['all', 'Strong Buy', 'Buy', 'Hold', 'Neutral'];

    return (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
            <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-1">Search</label>
                    <input
                        type="text"
                        placeholder="Search by symbol or name..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded text-white placeholder-gray-500 focus:border-primary focus:outline-none"
                    />
                </div>

                {/* Sector Filter */}
                <div className="sm:w-48">
                    <label className="block text-sm text-gray-400 mb-1">Sector</label>
                    <select
                        value={selectedSector}
                        onChange={(e) => onSectorChange(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded text-white focus:border-primary focus:outline-none"
                    >
                        <option value="all">All Sectors</option>
                        {sectors.map(sector => (
                            <option key={sector} value={sector}>{sector}</option>
                        ))}
                    </select>
                </div>

                {/* Signal Filter */}
                <div className="sm:w-40">
                    <label className="block text-sm text-gray-400 mb-1">Signal</label>
                    <select
                        value={selectedSignal}
                        onChange={(e) => onSignalChange(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded text-white focus:border-primary focus:outline-none"
                    >
                        {signals.map(signal => (
                            <option key={signal} value={signal}>
                                {signal === 'all' ? 'All Signals' : signal}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
