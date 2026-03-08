import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#6366f1'];

export default function SimilarityChart({ distribution }) {
    if (!distribution) return null;

    const data = Object.entries(distribution).map(([range, count], i) => ({
        range,
        count,
        color: COLORS[i],
    }));

    return (
        <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                Similarity Distribution
            </h3>
            <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barSize={32}>
                        <XAxis
                            dataKey="range"
                            tick={{ fill: '#6b7280', fontSize: 11 }}
                            axisLine={{ stroke: '#374151' }}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fill: '#6b7280', fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                background: 'rgba(30,27,46,0.95)',
                                border: '1px solid rgba(99,102,241,0.3)',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '12px',
                            }}
                            cursor={{ fill: 'rgba(99,102,241,0.08)' }}
                        />
                        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                            {data.map((entry, i) => (
                                <Cell key={i} fill={entry.color} fillOpacity={0.8} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
