// Convert ISO-8601 duration to seconds
export function durationToSeconds(duration) {
    const hours = Number(duration.match(/(\d+)H/)?.[1] || 0)
    const minutes = Number(duration.match(/(\d+)M/)?.[1] || 0)
    const seconds = Number(duration.match(/(\d+(?:\.\d+)?)S/)?.[1] || 0)

    return hours * 3600 + minutes * 60 + seconds
}

// Calculate total running distance
export function calculateTotalDistance(runs) {
    return runs.reduce((total, run) => total + run.distance, 0)
}

// Calculate total running time in seconds
export function calculateTotalDuration(runs) {
    return runs.reduce(
        (total, run) => total + durationToSeconds(run.duration), 0
    )
}

// Format duration into hours and minutes
export function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)

    return `${hours}h ${minutes}m`
}

// Calculate longest running distance
export function calculateLongestRun(runs) {
    return runs.reduce(
        (longest, run) => Math.max(longest, run.distance), 0
    )
}