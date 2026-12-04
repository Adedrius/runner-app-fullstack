import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

import { calculateMonthlyMileage } from '../utils/analyticsUtils'

function MonthlyMileageChart({ runs }) {
    const data = calculateMonthlyMileage(runs)

    return (
        <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>

                    <CartesianGrid
                        stroke="#293340"
                        strokeDasharray="3 3"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="month"
                        stroke="#9CA3AF"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />

                    <YAxis
                        stroke="#9CA3AF"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        unit=" km"
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#171E28',
                            border: '1px solid #293340',
                            borderRadius: '8px',
                            color: '#FFFFFF'
                        }}
                        labelStyle={{ color: '#FFFFFF' }}
                        formatter={value => [`${value} km`, 'Distance']}
                    />

                    <Line
                        type="monotone"
                        dataKey="distance"
                        stroke="#22C55E"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#22C55E' }}
                        activeDot={{ r: 6 }}
                    />

                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export default MonthlyMileageChart