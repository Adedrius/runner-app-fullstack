import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

import { calculateWeeklyMileage } from '../utils/analyticsUtils'

function WeeklyMileageChart({ runs }) {
    const data = calculateWeeklyMileage(runs)

    return (
        <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>

                    <CartesianGrid
                        stroke="#293340"
                        strokeDasharray="3 3"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="week"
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
                        cursor={{ fill: '#293340' }}
                    />

                    <Bar
                        dataKey="distance"
                        fill="#22C55E"
                        radius={[5, 5, 0, 0]}
                        maxBarSize={55}
                    />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default WeeklyMileageChart