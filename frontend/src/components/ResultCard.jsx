import { useState } from 'react';
import { HiTag, HiClock, HiChevronDown, HiChevronUp, HiLightBulb } from 'react-icons/hi';
import { findSimilar } from '../api';

export default function ResultCard({ result, rank }) {
    const [expanded, setExpanded] = useState(false);
    const [similar, setSimilar] = useState(null);
    const [loadingSimilar, setLoadingSimilar] = useState(false);

    const scorePercent = Math.round(result.similarity * 100);

    const scoreColor =
        scorePercent >= 70 ? 'from-emerald-500 to-emerald-400' :
            scorePercent >= 50 ? 'from-primary-500 to-primary-400' :
                scorePercent >= 30 ? 'from-amber-500 to-amber-400' :
                    'from-rose-500 to-rose-400';

    const scoreTextColor =
        scorePercent >= 70 ? 'text-emerald-400' :
            scorePercent >= 50 ? 'text-primary-400' :
                scorePercent >= 30 ? 'text-amber-400' :
                    'text-rose-400';

    const handleSimilar = async () => {
        if (similar) { setSimilar(null); return; }
        setLoadingSimilar(true);
        try {
            const data = await findSimilar(result._id, 4);
            setSimilar(data.similar);
        } catch (err) {
            console.error('Could not load similar:', err);
        }
        setLoadingSimilar(false);
    };

    return (
        <div className="glass rounded-2xl card-hover animate-slide-up" style={{ animationDelay: `${rank * 80}ms` }}>
            <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center
                             text-sm font-bold text-primary-400 border border-primary-500/20">
                            {rank + 1}
                        </span>
                        <h3 className="text-lg font-semibold text-white truncate">{result.title}</h3>
                    </div>

                    {/* Score badge */}
                    <div className={`flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full
                           bg-gradient-to-r ${scoreColor} bg-opacity-10`}
                        style={{ background: `linear-gradient(135deg, rgba(99,102,241,0.1), rgba(217,70,239,0.1))` }}>
                        <span className={`text-sm font-bold ${scoreTextColor}`}>{scorePercent}%</span>
                        <span className="text-xs text-gray-400">match</span>
                    </div>
                </div>

                {/* Score bar */}
                <div className="h-1.5 rounded-full bg-surface-800 overflow-hidden mb-4">
                    <div
                        className={`h-full rounded-full bg-gradient-to-r ${scoreColor} transition-all duration-1000 ease-out`}
                        style={{ width: `${scorePercent}%` }}
                    />
                </div>

                {/* Snippet */}
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    {expanded ? result.content : result.snippet}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
                           bg-accent-500/10 text-accent-300 border border-accent-500/20">
                        {result.category}
                    </span>
                    {result.tags?.map((tag, i) => (
                        <span key={i} className="tag-chip">
                            <HiTag className="w-3 h-3 mr-1" />
                            {tag}
                        </span>
                    ))}
                    {result.created_at && (
                        <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                            <HiClock className="w-3 h-3" />
                            {new Date(result.created_at).toLocaleDateString()}
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary-300 transition-colors"
                    >
                        {expanded ? <HiChevronUp className="w-4 h-4" /> : <HiChevronDown className="w-4 h-4" />}
                        {expanded ? 'Show less' : 'Show more'}
                    </button>
                    <button
                        onClick={handleSimilar}
                        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-accent-300 transition-colors ml-3"
                    >
                        <HiLightBulb className="w-4 h-4" />
                        {loadingSimilar ? 'Loading…' : similar ? 'Hide similar' : 'Similar docs'}
                    </button>
                </div>

                {/* Similar documents panel */}
                {similar && (
                    <div className="mt-4 pt-4 border-t border-white/5 animate-fade-in">
                        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                            Similar Documents
                        </h4>
                        <div className="space-y-2">
                            {similar.map((s, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl glass-light">
                                    <div className="min-w-0 mr-3">
                                        <p className="text-sm font-medium text-white truncate">{s.title}</p>
                                        <p className="text-xs text-gray-500">{s.category}</p>
                                    </div>
                                    <span className="text-xs font-mono text-primary-400 flex-shrink-0">
                                        {Math.round(s.similarity * 100)}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
