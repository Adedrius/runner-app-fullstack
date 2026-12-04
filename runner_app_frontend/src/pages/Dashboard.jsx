import { useEffect, useState } from 'react'
import { getAllRuns } from '../services/runService'
import StatCard from '../components/StatCard'

import RecentActivity from '../components/RecentActivity'
import {
    calculateTotalDistance,
    calculateTotalDuration,
    formatDuration,
    calculateLongestRun
} from '../utils/runUtils'

function Dashboard() {
    const [runs, setRuns] = useState([])

    // Retrieve runs from the backend
    useEffect(() => {
        getAllRuns()
            .then(response => {
                setRuns(response.data)
            })
            .catch(error => {
                console.error('Error retrieving runs:', error)
            })
    }, [])

    // Calculate dashboard statistics
    const totalDistance = calculateTotalDistance(runs)
    const totalDuration = calculateTotalDuration(runs)
    const longestRun = calculateLongestRun(runs)

    return (
        <main className="flex-1 min-w-0 p-8">

            <h1 className="text-3xl font-bold mb-2">
                Dashboard
            </h1>

            <p className="text-gray-400 mb-8">
                Your running performance at a glance.
            </p>

            {/* Running statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

                <StatCard
                    title="Total distance"
                    value={totalDistance.toFixed(1)}
                    unit="km"
                />

                <StatCard
                    title="Total runs"
                    value={runs.length}
                    unit="runs"
                />

                <StatCard
                    title="Running time"
                    value={formatDuration(totalDuration)}
                />

                <StatCard
                    title="Longest run"
                    value={longestRun.toFixed(1)}
                    unit="km"
                />

            </div>

            {/* Recent running activity */}
            <RecentActivity runs={runs} />
            
        </main>
    )
}

export default Dashboard