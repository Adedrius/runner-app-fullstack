function AnalyticsFilter({ selectedRange, onRangeChange }) {
    const ranges = [
        { label: '30 Days', value: '30' },
        { label: '90 Days', value: '90' },
        { label: '6 Months', value: '6m' },
        { label: '12 Months', value: '12m' },
        { label: 'All Time', value: 'all' }
    ]

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            {ranges.map(range => (
                <button
                    key={range.value}
                    onClick={() => onRangeChange(range.value)}
                    aria-pressed={selectedRange === range.value}
                    className={`px-4 py-2 rounded-lg text-sm
                        font-medium transition-colors
                        ${selectedRange === range.value
                            ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                            : 'bg-[#141A23] text-gray-400 border border-[#293340] hover:text-white'
                        }`}
                >
                    {range.label}
                </button>
            ))}
        </div>
    )
}

export default AnalyticsFilter