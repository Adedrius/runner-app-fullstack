import RunTable from './RunTable'

function RecentActivity({ runs }) {

    // Select the five most recent runs
    const recentRuns = [...runs]
        .sort((a, b) => b.date.localeCompare(a.date) || b.runId - a.runId)
        .slice(0, 5)

    return (
        <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6 mt-6">

            <h2 className="text-xl font-semibold mb-6">
                Recent Activity
            </h2>

            <RunTable runs={recentRuns} />

        </div>
    )
}

export default RecentActivity