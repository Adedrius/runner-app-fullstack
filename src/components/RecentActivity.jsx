import { durationToSeconds, formatDuration } from '../utils/runUtils'

function RecentActivity({ runs }) {

    // Sort runs by most recent date and select the first five
    const recentRuns = [...runs]
        .sort((a, b) => b.date.localeCompare(a.date) || b.runId - a.runId)
        .slice(0, 5)

    // Assign colours to run types
    const runColors = {
        'Easy Run': 'text-green-400',
        'Tempo Run': 'text-blue-400',
        'Interval Run': 'text-yellow-400',
        'Long Run': 'text-purple-400',
        'Hill Run': 'text-orange-400'
    }

    return (
        <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6 mt-6">

            <h2 className="text-xl font-semibold mb-6">
                Recent Activity
            </h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left">

                    <thead className="text-sm text-gray-400">
                        <tr>
                            <th className="pb-4">Run Type</th>
                            <th className="pb-4">Date</th>
                            <th className="pb-4">Distance</th>
                            <th className="pb-4">Duration</th>
                            <th className="pb-4">Avg. Heart Rate</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentRuns.map(run => (
                            <tr
                                key={run.runId}
                                className="border-t border-[#293340]"
                            >
                                <td className={`py-4 font-medium ${runColors[run.runType] || 'text-white'}`}>
                                    {run.runType}
                                </td>

                                <td>{run.date}</td>

                                <td>{run.distance.toFixed(1)} km</td>

                                <td>
                                    {formatDuration(durationToSeconds(run.duration))}
                                </td>

                                <td>
                                    {run.averageHeartRate != null
                                        ? `${run.averageHeartRate} BPM`
                                        : 'N/A'}
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>

                {recentRuns.length === 0 && (
                    <p className="text-gray-400 text-center py-6">
                        No runs recorded yet.
                    </p>
                )}
            </div>

        </div>
    )
}

export default RecentActivity