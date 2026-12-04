import { durationToSeconds } from '../utils/runUtils'

function RunSpecificDetails({ run }) {

    // Format seconds into minutes and seconds
    function formatTime(totalSeconds) {
        const minutes = Math.floor(totalSeconds / 60)
        const seconds = totalSeconds % 60

        return `${minutes}:${String(seconds).padStart(2, '0')}`
    }

    // Retrieve information specific to each run type
    function getDetails() {
        switch (run.runType) {
            case 'Easy Run':
                return [
                    {
                        label: 'Perceived Effort',
                        value: `${run.effort}/10`
                    }
                ]

            case 'Tempo Run':
                return [
                    {
                        label: 'Tempo Pace',
                        value: `${formatTime(run.tempoPaceInSeconds)} min/km`
                    }
                ]

            case 'Interval Run':
                return [
                    {
                        label: 'Number of Intervals',
                        value: run.numIntervals
                    },
                    {
                        label: 'Interval Duration',
                        value: formatTime(
                            durationToSeconds(run.intervalDuration)
                        )
                    },
                    {
                        label: 'Recovery Duration',
                        value: formatTime(
                            durationToSeconds(run.recoveryDuration)
                        )
                    },
                    {
                        label: 'Interval Distance',
                        value: `${run.intervalDistance} km`
                    },
                    {
                        label: 'Recovery Distance',
                        value: `${run.recoveryDistance} km`
                    }
                ]

            case 'Long Run':
                return [
                    {
                        label: 'Target Distance',
                        value: `${run.targetDistance} km`
                    },
                    {
                        label: 'Target Completion',
                        value: `${(
                            run.distance / run.targetDistance * 100
                        ).toFixed(1)}%`
                    }
                ]

            default:
                return []
        }
    }

    return (
        <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">

            <h2 className="text-xl font-semibold mb-6">
                Training Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {getDetails().map(detail => (
                    <div key={detail.label}>

                        <p className="text-sm text-gray-400 mb-2">
                            {detail.label}
                        </p>

                        <p className="text-xl font-semibold">
                            {detail.value}
                        </p>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default RunSpecificDetails