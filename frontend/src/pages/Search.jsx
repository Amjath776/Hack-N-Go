import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ResultCard from '../components/ResultCard';
import QueryUnderstanding from '../components/QueryUnderstanding';
import SimilarityChart from '../components/SimilarityChart';
import MetricsPanel from '../components/MetricsPanel';
import { semanticSearch } from '../api';
import { HiSearch, HiDocumentText } from 'react-icons/hi';

export default function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('q') || '');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Auto-search if query param exists
    useEffect(() => {
        const q = searchParams.get('q');
        if (q) {
            setQuery(q);
            doSearch(q);
        }
        // eslint-disable-next-line
    }, []);

    const doSearch = async (q) => {
        if (!q.trim()) return;
        setLoading(true);
        setError('');
        setSearchParams({ q });

        try {
            const data = await semanticSearch(q, 15);
            setResults(data);
        } catch (err) {
            setError(err.response?.data?.error || 'Search failed. Is the backend running?');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] hero-gradient">
            {/* Search header */}
            <div className="py-8 px-4 border-b border-white/5">
                <div className="max-w-3xl mx-auto">
                    <SearchBar initialQuery={query} onSearch={doSearch} />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Error */}
                {error && (
                    <div className="max-w-3xl mx-auto mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-8 text-gray-400">
                            <svg className="animate-spin w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>Generating embeddings and searching…</span>
                        </div>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="skeleton h-40 mb-4" />
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {!loading && !results && !error && (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                        <HiSearch className="w-16 h-16 mb-4 text-gray-700" />
                        <h2 className="text-xl font-semibold text-gray-400 mb-2">Search for documents</h2>
                        <p className="text-sm">Enter a natural language query to find semantically relevant documents</p>
                    </div>
                )}

                {/* Results */}
                {!loading && results && (
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main results column */}
                        <div className="lg:col-span-2 space-y-4">
                            {/* Result count */}
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-sm text-gray-400">
                                    <span className="text-white font-semibold">{results.results.length}</span> results
                                    from <span className="text-white">{results.total_documents_searched}</span> documents
                                </p>
                                <p className="text-xs text-gray-500 font-mono">
                                    {results.metrics.total_time_ms.toFixed(0)}ms
                                </p>
                            </div>

                            {results.results.length === 0 ? (
                                <div className="flex flex-col items-center py-16 text-gray-500">
                                    <HiDocumentText className="w-12 h-12 mb-3 text-gray-700" />
                                    <p className="text-sm">No documents found. Try a different query or seed the database.</p>
                                </div>
                            ) : (
                                results.results.map((r, i) => (
                                    <ResultCard key={r._id} result={r} rank={i} />
                                ))
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <QueryUnderstanding analysis={results.query_analysis} />
                            <MetricsPanel metrics={results.metrics} />
                            <SimilarityChart distribution={results.similarity_distribution} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
