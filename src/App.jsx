import { useEffect, useState } from 'react'
import { getAllRuns } from './services/runService'

function App() {
    const [runs, setRuns] = useState([])

    // Retrieve runs when the component loads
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
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <h1 className="text-4xl font-bold text-green-500 mb-6">
                Running Tracker
            </h1>

            <pre>{JSON.stringify(runs, null, 2)}</pre>
        </div>
    )
}

export default App