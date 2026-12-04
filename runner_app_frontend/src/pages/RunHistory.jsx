import { useEffect, useState } from 'react'
import { getAllRuns } from '../services/runService'
import RunTable from '../components/RunTable'

function RunHistory() {
    const [runs, setRuns] = useState([])
    const [selectedType, setSelectedType] = useState('All')
    const [selectedDate, setSelectedDate] = useState('')

    // Retrieve all running records
    useEffect(() => {
        getAllRuns()
            .then(response => setRuns(response.data))
            .catch(error => console.error('Error retrieving runs:', error))
    }, [])

    // Extract available run types
    const runTypes = [...new Set(runs.map(run => run.runType))]

    // Filter and sort running records
    const filteredRuns = runs
        .filter(run =>
            selectedType === 'All' || run.runType === selectedType
        )
        .filter(run =>
            selectedDate === '' || run.date === selectedDate
        )
        .sort((a, b) =>
            b.date.localeCompare(a.date) || b.runId - a.runId
        )

    // Reset filters
    function resetFilters() {
        setSelectedType('All')
        setSelectedDate('')
    }

    return (
        <main className="p-8">

            <h1 className="text-3xl font-bold mb-2">
                Run History
            </h1>

            <p className="text-gray-400 mb-8">
                View and manage your recorded runs.
            </p>

            {/* Run filters */}
            <div className="flex flex-wrap items-end gap-4 mb-6">

                <div>
                    <label htmlFor="runType" className="block text-sm text-gray-400 mb-2">
                        Run Type
                    </label>

                    <select
                        id="runType"
                        value={selectedType}
                        onChange={e => setSelectedType(e.target.value)}
                        className="bg-[#171E28] border border-[#293340] rounded-lg px-4 py-2"
                    >
                        <option value="All">All Runs</option>

                        {runTypes.map(type => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="runDate" className="block text-sm text-gray-400 mb-2">
                        Date
                    </label>

                    <input
                        id="runDate"
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                        className="bg-[#171E28] border border-[#293340] rounded-lg px-4 py-2 scheme-dark"
                    />
                </div>

                <button
                    onClick={resetFilters}
                    className="px-4 py-2 rounded-lg border border-[#293340] text-gray-400 hover:text-white hover:bg-gray-800"
                >
                    Reset Filters
                </button>

            </div>

            {/* Number of matching runs */}
            <p className="text-sm text-gray-400 mb-4">
                Showing {filteredRuns.length} of {runs.length} runs
            </p>

            {/* Running records */}
            <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">
                {filteredRuns.length > 0 ? (
                    <RunTable runs={filteredRuns} />
                ) : (
                    <p className="text-gray-400 text-center py-6">
                        {runs.length === 0
                            ? 'No runs recorded yet.'
                            : 'No runs match your filters.'}
                    </p>
                )}
            </div>

        </main>
    )
}

export default RunHistory