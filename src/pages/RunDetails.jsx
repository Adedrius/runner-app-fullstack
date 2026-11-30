import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRunById } from '../services/runService'
import { durationToSeconds, formatDuration } from '../utils/runUtils'
import StatCard from '../components/StatCard'
import RunSpecificDetails from '../components/RunSpecificDetails'

function RunDetails() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [run, setRun] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Retrieve individual run from the backend
    useEffect(() => {
        async function fetchRun() {
            setLoading(true)
            setError('')

            try {
                const response = await getRunById(id)
                setRun(response.data)
            } catch (err) {
                setError('Failed to retrieve run details.')
            } finally {
                setLoading(false)
            }
        }

        fetchRun()
    }, [id])

    // Calculate average pace
    function calculatePace(distance, duration) {
        if (distance <= 0) return 'N/A'

        const totalSeconds = durationToSeconds(duration)
        const paceSeconds = Math.round(totalSeconds / distance)

        const minutes = Math.floor(paceSeconds / 60)
        const seconds = paceSeconds % 60

        return `${minutes}:${String(seconds).padStart(2, '0')}`
    }

    return (
        <main className="p-8">

            <button
                onClick={() => navigate('/runs')}
                className="text-gray-400 hover:text-white mb-6"
            >
                Back to Run History
            </button>

            <h1 className="text-3xl font-bold mb-2">
                Run Details
            </h1>

            {loading && (
                <p className="text-gray-400">
                    Loading run details...
                </p>
            )}

            {error && (
                <p className="text-red-400">
                    {error}
                </p>
            )}

            {!loading && !error && run && (
                <div className="space-y-6 mt-6">

                    {/* Run information */}
                    <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">

                        <h2 className="text-2xl font-semibold">
                            {run.runType}
                        </h2>

                        <p className="text-gray-400 mt-2">
                            {run.date}
                        </p>

                        <p className="text-gray-400 mt-2">
                            Run ID: {run.runId}
                        </p>

                    </div>

                    {/* Individual run statistics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                        <StatCard
                            title="Distance"
                            value={run.distance.toFixed(2)}
                            unit="km"
                        />

                        <StatCard
                            title="Duration"
                            value={formatDuration(
                                durationToSeconds(run.duration)
                            )}
                        />

                        <StatCard
                            title="Average Pace"
                            value={calculatePace(
                                run.distance,
                                run.duration
                            )}
                            unit="min/km"
                        />

                        <StatCard
                            title="Average Heart Rate"
                            value={run.averageHeartRate ?? 'N/A'}
                            unit={run.averageHeartRate ? 'BPM' : ''}
                        />

                    </div>

                    {/* Run-specific information */}
                    <RunSpecificDetails run={run} />

                    {/* Backend-generated run summary */}
                    {run.runSummary && (
                        <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">

                            <h2 className="text-xl font-semibold mb-4">
                                Run Summary
                            </h2>

                            <p className="text-gray-400 whitespace-pre-line">
                                {run.runSummary}
                            </p>

                        </div>
                    )}

                </div>
            )}

        </main>
    )
}

export default RunDetails