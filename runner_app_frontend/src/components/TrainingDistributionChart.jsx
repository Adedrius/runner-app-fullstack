import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'

import { calculateTrainingDistribution } from '../utils/analyticsUtils'

const RUN_COLORS = {
    'Easy Run': '#22C55E',
    'Tempo Run': '#F59E0B',
    'Interval Run': '#EF4444',
    'Long Run': '#3B82F6'
}

function TrainingDistributionChart({ runs }) {
    const data = calculateTrainingDistribution(runs)

    const totalDistance = data.reduce(
        (total, run) => total + run.distance,
        0
    )

    return (
        <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                    <Pie
                        data={data}
                        dataKey="distance"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        innerRadius="50%"
                        outerRadius="75%"
                        paddingAngle={3}
                        stroke="none"
                    >
                        {data.map(entry => (
                            <Cell
                                key={entry.name}
                                fill={RUN_COLORS[entry.name] || '#6B7280'}
                            />
                        ))}
                    </Pie>

                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#171E28',
                            border: '1px solid #293340',
                            borderRadius: '8px'
                        }}
                        itemStyle={{ color: '#FFFFFF' }}
                        formatter={(value, name) => {
                            const percentage = totalDistance > 0
                                ? (value / totalDistance * 100).toFixed(1)
                                : '0.0'

                            return [
                                `${value} km (${percentage}%)`,
                                name
                            ]
                        }}
                    />

                    <Legend
                        iconType="circle"
                        iconSize={10}
                        formatter={value => (
                            <span className="text-sm text-gray-400">
                                {value}
                            </span>
                        )}
                    />

                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}

export default TrainingDistributionChart