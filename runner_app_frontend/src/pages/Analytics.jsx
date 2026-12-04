import { useEffect, useState } from 'react'
import { getAllRuns } from '../services/runService'
import { filterRunsByRange } from '../utils/analyticsUtils'
import WeeklyMileageChart from '../components/WeeklyMileageChart'
import MonthlyMileageChart from '../components/MonthlyMileageChart'
import TrainingDistributionChart from '../components/TrainingDistributionChart'
import AnalyticsFilter from '../components/AnalyticsFilter'

function Analytics() {
    const [runs, setRuns] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedRange, setSelectedRange] = useState('all')

    // Retrieve running data from the backend
    useEffect(() => {
        async function fetchRuns() {
            try {
                const response = await getAllRuns()
                setRuns(response.data)
            } catch (err) {
                setError('Failed to retrieve running data.')
            } finally {
                setLoading(false)
            }
        }

        fetchRuns()
    }, [])

    // Filter runs for training distribution
    const filteredRuns = filterRunsByRange(runs, selectedRange)

    return (
        <main className="flex-1 min-w-0 p-8">

            <h1 className="text-3xl font-bold mb-2">
                Analytics
            </h1>

            <p className="text-gray-400 mb-8">
                Track your training volume, consistency and progress.
            </p>

            {loading && (
                <p className="text-gray-400">
                    Loading analytics...
                </p>
            )}

            {error && (
                <p className="text-red-400">
                    {error}
                </p>
            )}

            {!loading && !error && runs.length === 0 && (
                <p className="text-gray-400">
                    Add a run to start viewing your analytics.
                </p>
            )}

            {!loading && !error && runs.length > 0 && (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    {/* Weekly mileage */}
                    <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6 xl:col-span-2 min-w-0">

                        <h2 className="text-xl font-semibold mb-2">
                            Weekly Mileage
                        </h2>

                        <p className="text-sm text-gray-400 mb-6">
                            Total distance over the last 8 weeks
                        </p>

                        <WeeklyMileageChart runs={runs} />

                    </div>

                    {/* Monthly mileage */}
                    <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6 min-w-0">

                        <h2 className="text-xl font-semibold mb-2">
                            Monthly Mileage
                        </h2>

                        <p className="text-sm text-gray-400 mb-6">
                            Total distance over the last 6 months
                        </p>

                        <MonthlyMileageChart runs={runs} />

                    </div>

                    {/* Training distribution */}
                    <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6 min-w-0">

                        <h2 className="text-xl font-semibold mb-2">
                            Training Distribution
                        </h2>

                        <p className="text-sm text-gray-400 mb-6">
                            Distance by run type
                        </p>

                        <AnalyticsFilter
                            selectedRange={selectedRange}
                            onRangeChange={setSelectedRange}
                        />

                        {filteredRuns.length > 0 ? (
                            <TrainingDistributionChart
                                runs={filteredRuns}
                            />
                        ) : (
                            <div className="h-72 flex items-center justify-center text-gray-400">
                                No runs recorded during this period.
                            </div>
                        )}

                    </div>

                </div>
            )}

        </main>
    )
}

export default Analytics