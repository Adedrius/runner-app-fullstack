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

// Calculate monthly running distance
export function calculateMonthlyMileage(runs, numberOfMonths = 6) {
    const today = new Date()
    const months = new Map()

    for (let i = numberOfMonths - 1; i >= 0; i--) {
        const month = new Date(
            today.getFullYear(),
            today.getMonth() - i,
            1
        )

        const monthKey = getDateKey(month).slice(0, 7)

        months.set(monthKey, {
            month: month.toLocaleDateString('en-CA', {
                month: 'short',
                year: '2-digit'
            }),
            distance: 0
        })
    }

    runs.forEach(run => {
        const monthKey = run.date.slice(0, 7)

        if (months.has(monthKey)) {
            months.get(monthKey).distance += run.distance
        }
    })

    return Array.from(months.values()).map(month => ({
        ...month,
        distance: Number(month.distance.toFixed(2))
    }))
}

// Calculate distance distribution by run type
export function calculateTrainingDistribution(runs) {
    const distribution = new Map()

    runs.forEach(run => {
        const currentDistance = distribution.get(run.runType) || 0

        distribution.set(
            run.runType,
            currentDistance + run.distance
        )
    })

    return Array.from(distribution, ([name, distance]) => ({
        name,
        distance: Number(distance.toFixed(2))
    }))
}

// Filter runs by selected date range
export function filterRunsByRange(runs, range) {
    if (range === 'all') return runs

    const today = new Date()
    const startDate = new Date(today)

    startDate.setHours(0, 0, 0, 0)

    switch (range) {
        case '30':
            startDate.setDate(startDate.getDate() - 29)
            break

        case '90':
            startDate.setDate(startDate.getDate() - 89)
            break

        case '6m':
        case '12m': {
            const months = range === '6m' ? 6 : 12
            const originalDay = startDate.getDate()

            startDate.setDate(1)
            startDate.setMonth(startDate.getMonth() - months)

            const lastDay = new Date(
                startDate.getFullYear(),
                startDate.getMonth() + 1,
                0
            ).getDate()

            startDate.setDate(Math.min(originalDay, lastDay))
            break
        }

        default:
            return runs
    }

    const startKey = getDateKey(startDate)
    const todayKey = getDateKey(today)

    return runs.filter(run =>
        run.date >= startKey && run.date <= todayKey
    )
}