import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormInput from '../components/FormInput'

import {
    getAllRuns,
    createEasyRun,
    createTempoRun,
    createIntervalRun,
    createLongRun
} from '../services/runService'

import {
    validateRunForm,
    buildRunPayload
} from '../utils/runFormUtils'

function AddRun() {
    const navigate = useNavigate()

    const [runType, setRunType] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    // Store common and run-specific fields
    const [formData, setFormData] = useState({
        date: '',
        distance: '',
        hours: '',
        minutes: '',
        seconds: '',
        averageHeartRate: '',
        effort: '',
        tempoPaceInSeconds: '',
        numIntervals: '',
        intervalDuration: '',
        recoveryDuration: '',
        intervalDistance: '',
        recoveryDistance: '',
        targetDistance: ''
    })

    const runTypes = [
        'Easy Run',
        'Tempo Run',
        'Interval Run',
        'Long Run'
    ]

    // Update form values dynamically
    function handleChange(e) {
        const { name, value } = e.target

        setFormData(previous => ({
            ...previous,
            [name]: value
        }))

        setError('')
    }

    // Generate reusable input fields
    function renderInput(label, name, options = {}) {
        return (
            <FormInput
                label={label}
                id={name}
                name={name}
                type="number"
                value={formData[name]}
                onChange={handleChange}
                disabled={loading}
                {...options}
            />
        )
    }

    // Submit run to the backend
    async function handleSubmit(e) {
        e.preventDefault()

        if (loading) return

        setError('')
        setLoading(true)

        try {
            // Generate the next available run ID
            const response = await getAllRuns()
            const runs = response.data

            const nextId = runs.reduce(
                (max, run) => Math.max(max, run.runId),
                0
            ) + 1

            const submissionData = {
                ...formData,
                runId: nextId
            }

            // Validate form information
            const validationError = validateRunForm(
                runType,
                submissionData
            )

            if (validationError) {
                setError(validationError)
                return
            }

            // Construct the request payload
            const payload = buildRunPayload(
                runType,
                submissionData
            )

            // Call the appropriate API endpoint
            switch (runType) {
                case 'Easy Run':
                    await createEasyRun(payload)
                    break

                case 'Tempo Run':
                    await createTempoRun(payload)
                    break

                case 'Interval Run':
                    await createIntervalRun(payload)
                    break

                case 'Long Run':
                    await createLongRun(payload)
                    break

                default:
                    throw new Error('Invalid run type.')
            }

            // Redirect to Run History
            navigate('/runs')

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to save run. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="p-8">

            <h1 className="text-3xl font-bold mb-2">
                Add Run
            </h1>

            <p className="text-gray-400 mb-8">
                Record a new running activity.
            </p>

            <form
                onSubmit={handleSubmit}
                className="bg-[#171E28] border border-[#293340] rounded-xl p-6 max-w-3xl"
            >

                <h2 className="text-xl font-semibold mb-6">
                    Select Run Type
                </h2>

                {/* Run type selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {runTypes.map(type => (
                        <button
                            key={type}
                            type="button"
                            disabled={loading}
                            onClick={() => {
                                setRunType(type)
                                setError('')
                            }}
                            className={`p-4 border rounded-lg text-left transition-colors ${
                                runType === type
                                    ? 'border-green-400 bg-green-400/10 text-green-400'
                                    : 'border-[#293340] text-gray-400 hover:border-gray-500'
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {runType && (
                    <div className="mt-8 space-y-6">

                        <h2 className="text-xl font-semibold">
                            Run Information
                        </h2>

                        {/* Common fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {renderInput('Date', 'date', {
                                type: 'date',
                                required: true
                            })}

                            {renderInput('Average Heart Rate (BPM)', 'averageHeartRate', {
                                min: 80,
                                max: 230,
                                placeholder: '145'
                            })}

                        </div>

                        {/* Non-interval run fields */}
                        {runType !== 'Interval Run' && (
                            <>
                                {renderInput('Distance (km)', 'distance', {
                                    min: 0.01,
                                    step: 0.01,
                                    required: true
                                })}

                                <div className="grid grid-cols-3 gap-4">

                                    {renderInput('Hours', 'hours', {
                                        min: 0,
                                        placeholder: '0'
                                    })}

                                    {renderInput('Minutes', 'minutes', {
                                        min: 0,
                                        max: 59,
                                        placeholder: '0'
                                    })}

                                    {renderInput('Seconds', 'seconds', {
                                        min: 0,
                                        max: 59,
                                        placeholder: '0'
                                    })}

                                </div>
                            </>
                        )}

                        {/* Easy run fields */}
                        {runType === 'Easy Run' && (
                            renderInput('Perceived Effort (1-10)', 'effort', {
                                min: 1,
                                max: 10,
                                required: true
                            })
                        )}

                        {/* Tempo run fields */}
                        {runType === 'Tempo Run' && (
                            renderInput('Tempo Pace (seconds/km)', 'tempoPaceInSeconds', {
                                min: 1,
                                placeholder: '240',
                                required: true
                            })
                        )}

                        {/* Interval run fields */}
                        {runType === 'Interval Run' && (
                            <div className="space-y-4">

                                <h2 className="text-xl font-semibold">
                                    Interval Information
                                </h2>

                                {renderInput('Number of Intervals', 'numIntervals', {
                                    min: 1,
                                    required: true
                                })}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                    {renderInput('Interval Duration (seconds)', 'intervalDuration', {
                                        min: 1,
                                        required: true
                                    })}

                                    {renderInput('Recovery Duration (seconds)', 'recoveryDuration', {
                                        min: 1,
                                        required: true
                                    })}

                                    {renderInput('Interval Distance (km)', 'intervalDistance', {
                                        min: 0.01,
                                        step: 0.01,
                                        required: true
                                    })}

                                    {renderInput('Recovery Distance (km)', 'recoveryDistance', {
                                        min: 0,
                                        step: 0.01,
                                        required: true
                                    })}

                                </div>

                                <p className="text-sm text-gray-400">
                                    Total distance and duration are calculated automatically by the backend.
                                </p>

                            </div>
                        )}

                        {/* Long run fields */}
                        {runType === 'Long Run' && (
                            renderInput('Target Distance (km)', 'targetDistance', {
                                min: 0.01,
                                step: 0.01,
                                required: true
                            })
                        )}

                        {/* Error message */}
                        {error && (
                            <div role="alert" className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-4">
                                {error}
                            </div>
                        )}

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Saving Run...' : 'Save Run'}
                        </button>

                    </div>
                )}

            </form>

        </main>
    )
}

export default AddRun