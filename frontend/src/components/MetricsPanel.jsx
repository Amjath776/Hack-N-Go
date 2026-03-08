import { HiClock, HiChip, HiLightningBolt } from 'react-icons/hi';

export default function MetricsPanel({ metrics }) {
    if (!metrics) return null;

    const items = [
        {
            label: 'Embedding Time',
            value: `${metrics.embedding_time_ms?.toFixed(1)}ms`,
            icon: HiChip,
            color: 'text-primary-400',
            bgColor: 'bg-primary-500/10',
            borderColor: 'border-primary-500/20',
        },
        {
            label: 'Search Time',
            value: `${metrics.search_time_ms?.toFixed(1)}ms`,
            icon: HiLightningBolt,
            color: 'text-emerald-400',
            bgColor: 'bg-emerald-500/10',
            borderColor: 'border-emerald-500/20',
        },
        {
            label: 'Total Latency',
            value: `${metrics.total_time_ms?.toFixed(1)}ms`,
            icon: HiClock,
            color: 'text-accent-400',
            bgColor: 'bg-accent-500/10',
            borderColor: 'border-accent-500/20',
        },
    ];

    return (
        <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Performance Metrics
            </h3>
            <div className="grid grid-cols-3 gap-3">
                {items.map((item, i) => (
                    <div key={i} className={`rounded-xl p-3 ${item.bgColor} border ${item.borderColor} text-center`}>
                        <item.icon className={`w-5 h-5 ${item.color} mx-auto mb-1.5`} />
                        <p className={`text-lg font-bold font-mono ${item.color}`}>{item.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
