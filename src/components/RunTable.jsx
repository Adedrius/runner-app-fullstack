import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRunById } from '../services/runService'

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
                <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6 mt-6">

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
            )}

        </main>
    )
}

export default RunDetails