// Convert seconds into ISO-8601 duration
export function toIsoDuration(seconds) {
    return `PT${seconds}S`
}

// Calculate total duration in seconds
export function getTotalSeconds(formData) {
    return (
        Number(formData.hours) * 3600 +
        Number(formData.minutes) * 60 +
        Number(formData.seconds)
    )
}

// Validate run information
export function validateRunForm(runType, formData) {
    const positive = value =>
        Number.isFinite(Number(value)) && Number(value) > 0

    const positiveInteger = value =>
        positive(value) && Number.isInteger(Number(value))

    if (!runType) {
        return 'Please select a run type.'
    }

    if (!positiveInteger(formData.runId)) {
        return 'Run ID must be a positive integer.'
    }

    if (!formData.date) {
        return 'Please select a date.'
    }

    const today = new Date()
    const selectedDate = new Date(`${formData.date}T00:00:00`)

    if (selectedDate > today) {
        return 'Run date cannot be in the future.'
    }

    if (formData.averageHeartRate !== '') {
        const heartRate = Number(formData.averageHeartRate)

        if (!Number.isInteger(heartRate) ||
            heartRate < 80 || heartRate > 230) {
            return 'Heart rate must be between 80 and 230 BPM.'
        }
    }

    // Validate non-interval runs
    if (runType !== 'Interval Run') {
        if (!positive(formData.distance)) {
            return 'Distance must be greater than zero.'
        }

        const hours = Number(formData.hours)
        const minutes = Number(formData.minutes)
        const seconds = Number(formData.seconds)

        if (![hours, minutes, seconds].every(Number.isInteger) ||
            hours < 0 || minutes < 0 || minutes > 59 ||
            seconds < 0 || seconds > 59 ||
            getTotalSeconds(formData) <= 0) {
            return 'Please enter a valid positive duration.'
        }
    }

    // Validate easy run
    if (runType === 'Easy Run') {
        const effort = Number(formData.effort)

        if (!Number.isInteger(effort) || effort < 1 || effort > 10) {
            return 'Effort must be between 1 and 10.'
        }
    }

    // Validate tempo run
    if (runType === 'Tempo Run') {
        if (!positiveInteger(formData.tempoPaceInSeconds)) {
            return 'Tempo pace must be a positive integer.'
        }
    }

    // Validate interval run
    if (runType === 'Interval Run') {
        if (!positiveInteger(formData.numIntervals)) {
            return 'Number of intervals must be a positive integer.'
        }

        if (!positiveInteger(formData.intervalDuration) ||
            !positiveInteger(formData.recoveryDuration)) {
            return 'Interval and recovery durations must be positive whole seconds.'
        }

        if (!positive(formData.intervalDistance)) {
            return 'Interval distance must be greater than zero.'
        }

        if (formData.recoveryDistance === '' ||
            !Number.isFinite(Number(formData.recoveryDistance)) ||
            Number(formData.recoveryDistance) < 0) {
            return 'Recovery distance cannot be negative or empty.'
        }
    }

    // Validate long run
    if (runType === 'Long Run') {
        if (!positive(formData.targetDistance)) {
            return 'Target distance must be greater than zero.'
        }
    }

    return null
}

// Construct the backend request payload
export function buildRunPayload(runType, formData) {
    const commonFields = {
        runId: Number(formData.runId),
        date: formData.date,
        averageHeartRate: formData.averageHeartRate === ''
            ? null
            : Number(formData.averageHeartRate)
    }

    const standardFields = {
        ...commonFields,
        distance: Number(formData.distance),
        duration: toIsoDuration(getTotalSeconds(formData))
    }

    switch (runType) {
        case 'Easy Run':
            return {
                ...standardFields,
                effort: Number(formData.effort)
            }

        case 'Tempo Run':
            return {
                ...standardFields,
                tempoPaceInSeconds: Number(formData.tempoPaceInSeconds)
            }

        case 'Interval Run':
            return {
                ...commonFields,
                numIntervals: Number(formData.numIntervals),
                intervalDuration: toIsoDuration(
                    Number(formData.intervalDuration)
                ),
                recoveryDuration: toIsoDuration(
                    Number(formData.recoveryDuration)
                ),
                intervalDistance: Number(formData.intervalDistance),
                recoveryDistance: Number(formData.recoveryDistance)
            }

        case 'Long Run':
            return {
                ...standardFields,
                targetDistance: Number(formData.targetDistance)
            }

        default:
            throw new Error('Invalid run type.')
    }
}