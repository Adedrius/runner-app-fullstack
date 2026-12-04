function StatCard({ title, value, unit }) {
    return (
        <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">

            {/* Statistic title */}
            <p className="text-sm text-gray-400 mb-3">
                {title}
            </p>

            {/* Statistic value and unit */}
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">
                    {value}
                </span>

                <span className="text-sm text-gray-400">
                    {unit}
                </span>
            </div>

        </div>
    )
}

export default StatCard