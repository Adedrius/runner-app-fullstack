import { useEffect, useState } from 'react'
import { getAllRuns } from '../services/runService'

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

    return (
        <main className="flex-1 min-w-0 p-8">

            <h1 className="text-3xl font-bold mb-2">
                Dashboard
            </h1>

            <p className="text-gray-400 mb-8">
                Your running performance at a glance.
            </p>

            {/* Temporary API output */}
            <pre className="whitespace-pre-wrap break-words">
                {JSON.stringify(runs, null, 2)}
            </pre>

        </main>
    )
}

export default Dashboard