import { useNavigate } from 'react-router-dom'
import { durationToSeconds, formatDuration } from '../utils/runUtils'

function RunTable({ runs }) {
    const navigate = useNavigate()

    const runTypeColors = {
        'Easy Run': 'text-green-400',
        'Tempo Run': 'text-yellow-400',
        'Interval Run': 'text-blue-400',
        'Long Run': 'text-purple-400'
    }

    if (runs.length === 0) {
        return (
            <p className="text-gray-400 py-4">
                No runs found.
            </p>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left">

                <thead>
                    <tr className="border-b border-[#293340] text-gray-400 text-sm">
                        <th className="py-3 px-4">Run Type</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Distance</th>
                        <th className="py-3 px-4">Duration</th>
                        <th className="py-3 px-4">Avg. Heart Rate</th>
                    </tr>
                </thead>

                <tbody>
                    {runs.map(run => (
                        <tr
                            key={run.runId}
                            onClick={() => navigate(`/runs/${run.runId}`)}
                            className="border-b border-[#293340] cursor-pointer hover:bg-[#222B36] transition-colors"
                        >
                            <td className={`py-4 px-4 font-medium ${
                                runTypeColors[run.runType] || 'text-gray-400'
                            }`}>
                                {run.runType}
                            </td>

                            <td className="py-4 px-4">
                                {run.date}
                            </td>

                            <td className="py-4 px-4">
                                {run.distance.toFixed(2)} km
                            </td>

                            <td className="py-4 px-4">
                                {formatDuration(
                                    durationToSeconds(run.duration)
                                )}
                            </td>

                            <td className="py-4 px-4">
                                {run.averageHeartRate
                                    ? `${run.averageHeartRate} BPM`
                                    : 'N/A'}
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    )
}

export default RunTable