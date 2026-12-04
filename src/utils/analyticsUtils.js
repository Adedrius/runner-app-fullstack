// Retrieve the Monday of a given week
function getWeekStart(date) {
    const start = new Date(date)
    const day = start.getDay()

    start.setDate(start.getDate() - ((day + 6) % 7))
    start.setHours(0, 0, 0, 0)

    return start
}

// Format a date as a local date key
function getDateKey(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

// Calculate weekly running distance
export function calculateWeeklyMileage(runs, numberOfWeeks = 8) {
    const currentWeek = getWeekStart(new Date())
    const weeks = new Map()

    for (let i = numberOfWeeks - 1; i >= 0; i--) {
        const week = new Date(currentWeek)

        week.setDate(week.getDate() - i * 7)

        weeks.set(getDateKey(week), {
            week: week.toLocaleDateString('en-CA', {
                month: 'short',
                day: 'numeric'
            }),
            distance: 0
        })
    }

    runs.forEach(run => {
        const runDate = new Date(`${run.date}T00:00:00`)
        const weekKey = getDateKey(getWeekStart(runDate))

        if (weeks.has(weekKey)) {
            weeks.get(weekKey).distance += run.distance
        }
    })

    return Array.from(weeks.values()).map(week => ({
        ...week,
        distance: Number(week.distance.toFixed(2))
    }))
}