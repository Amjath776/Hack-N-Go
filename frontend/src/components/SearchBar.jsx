import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiSearch, HiSparkles } from 'react-icons/hi';

const SUGGESTIONS = [
    'Find documents about climate change policies in Europe',
    'Machine learning in healthcare diagnostics',
    'Renewable energy and sustainable business',
    'Quantum computing breakthrough research',
    'Mental health in the digital age',
];

export default function SearchBar({ initialQuery = '', onSearch, large = false }) {
    const [query, setQuery] = useState(initialQuery);
    const [focused, setFocused] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        if (onSearch) {
            onSearch(query.trim());
        } else {
            navigate(`/search?q=${encodeURIComponent(query.trim())}`);
        }
    };

    const handleSuggestion = (s) => {
        setQuery(s);
        if (onSearch) {
            onSearch(s);
        } else {
            navigate(`/search?q=${encodeURIComponent(s)}`);
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            <form onSubmit={handleSubmit}>
                <div
                    className={`search-glow flex items-center gap-3 rounded-2xl transition-all duration-300
            ${large ? 'px-6 py-5' : 'px-4 py-3'}
            ${focused
                            ? 'glass border-primary-500/40 shadow-lg shadow-primary-500/10'
                            : 'glass border-primary-500/10'
                        }`}
                >
                    <HiSearch className={`${large ? 'w-6 h-6' : 'w-5 h-5'} text-primary-400 flex-shrink-0`} />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setTimeout(() => setFocused(false), 200)}
                        placeholder="Ask anything… e.g. 'climate change policies in Europe'"
                        className={`flex-1 bg-transparent outline-none placeholder-gray-500 text-white
              ${large ? 'text-lg' : 'text-base'}`}
                        id="search-input"
                    />
                    <button
                        type="submit"
                        className={`flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-500
              text-white font-medium rounded-xl transition-all duration-200
              hover:from-primary-500 hover:to-accent-600 hover:shadow-lg hover:shadow-primary-500/25
              active:scale-95
              ${large ? 'px-6 py-2.5 text-base' : 'px-4 py-2 text-sm'}`}
                        id="search-button"
                    >
                        <HiSparkles className="w-4 h-4" />
                        Search
                    </button>
                </div>
            </form>

            {/* Suggestions */}
            {large && (
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    {SUGGESTIONS.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => handleSuggestion(s)}
                            className="px-3 py-1.5 rounded-full text-xs font-medium text-gray-400
                         glass-light hover:text-primary-300 hover:border-primary-500/30
                         transition-all duration-200 cursor-pointer"
                        >
                            {s}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
