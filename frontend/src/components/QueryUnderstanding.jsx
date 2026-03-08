import { HiLightBulb, HiTag } from 'react-icons/hi';

export default function QueryUnderstanding({ analysis }) {
    if (!analysis) return null;

    return (
        <div className="glass rounded-2xl p-5 animate-fade-in">
            <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <HiLightBulb className="w-4 h-4 text-amber-400" />
                AI Query Understanding
            </h3>

            <p className="text-sm text-primary-300 mb-3 italic">"{analysis.intent}"</p>

            {analysis.keywords && analysis.keywords.length > 0 && (
                <div>
                    <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Extracted Keywords</p>
                    <div className="flex flex-wrap gap-2">
                        {analysis.keywords.map((kw, i) => (
                            <span
                                key={i}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium
                           bg-amber-500/10 text-amber-300 border border-amber-500/20"
                            >
                                <HiTag className="w-3 h-3" />
                                {kw}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {analysis.key_phrases && analysis.key_phrases.length > 0 && (
                <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Key Phrases</p>
                    <div className="flex flex-wrap gap-2">
                        {analysis.key_phrases.map((phrase, i) => (
                            <span
                                key={i}
                                className="px-2.5 py-1 rounded-full text-xs font-medium
                           bg-primary-500/10 text-primary-300 border border-primary-500/20"
                            >
                                {phrase}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
