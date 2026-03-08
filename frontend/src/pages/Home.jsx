import SearchBar from '../components/SearchBar';
import { HiSparkles, HiDatabase, HiLightningBolt, HiCube } from 'react-icons/hi';

const FEATURES = [
    {
        icon: HiSparkles,
        title: 'Semantic Understanding',
        desc: 'AI converts your natural language query into a vector embedding, understanding meaning — not just keywords.',
        color: 'from-primary-500 to-primary-400',
    },
    {
        icon: HiDatabase,
        title: 'Vector Search',
        desc: 'MongoDB stores document embeddings and performs cosine similarity search across your entire collection.',
        color: 'from-accent-500 to-accent-400',
    },
    {
        icon: HiLightningBolt,
        title: 'Instant Ranking',
        desc: 'Results are ranked by semantic relevance with similarity scores so you find what matters most.',
        color: 'from-emerald-500 to-emerald-400',
    },
    {
        icon: HiCube,
        title: 'AI-Powered Insights',
        desc: 'Query analysis, similarity distribution charts, and document recommendations — built in.',
        color: 'from-amber-500 to-amber-400',
    },
];

export default function Home() {
    return (
        <div className="hero-gradient min-h-[calc(100vh-4rem)]">
            {/* ── Hero Section ──────────────────────────────────────────────────── */}
            <section className="pt-20 pb-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-xs font-medium text-primary-300 mb-8 animate-fade-in">
                        <span className="pulse-dot" />
                        Powered by sentence-transformers &bull; all-MiniLM-L6-v2
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-slide-up">
                        <span className="gradient-text">Semantic Search</span>
                        <br />
                        <span className="text-white">for MongoDB</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up"
                        style={{ animationDelay: '100ms' }}>
                        Type natural language queries and discover documents by <strong className="text-white">meaning</strong>,
                        not just keywords. AI embeddings power context-aware search across your entire document collection.
                    </p>

                    {/* Search Bar */}
                    <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                        <SearchBar large />
                    </div>
                </div>
            </section>

            {/* ── How It Works ──────────────────────────────────────────────────── */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl font-bold text-center text-white mb-4">How It Works</h2>
                    <p className="text-center text-gray-400 mb-12 max-w-xl mx-auto">
                        Traditional search matches keywords. Semantic search understands <em>meaning</em>.
                    </p>

                    {/* Comparison */}
                    <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
                        <div className="glass rounded-2xl p-6 border-rose-500/20">
                            <h3 className="text-lg font-semibold text-rose-400 mb-3">❌ Keyword Search</h3>
                            <p className="text-sm text-gray-400 mb-3">
                                Query: <span className="text-white font-mono text-xs">"climate change policies"</span>
                            </p>
                            <p className="text-xs text-gray-500">
                                Only matches documents containing the exact words "climate", "change", or "policies".
                                Misses related documents about "global warming regulations" or "environmental legislation".
                            </p>
                        </div>
                        <div className="glass rounded-2xl p-6 border-emerald-500/30" style={{ borderColor: 'rgba(34,197,94,0.2)' }}>
                            <h3 className="text-lg font-semibold text-emerald-400 mb-3">✅ Semantic Search</h3>
                            <p className="text-sm text-gray-400 mb-3">
                                Query: <span className="text-white font-mono text-xs">"climate change policies"</span>
                            </p>
                            <p className="text-xs text-gray-500">
                                Understands the <em>meaning</em> and finds documents about global warming, carbon emissions,
                                environmental regulations, green deals — even without exact keyword matches.
                            </p>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {FEATURES.map((f, i) => (
                            <div
                                key={i}
                                className="glass rounded-2xl p-6 card-hover animate-slide-up"
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} bg-opacity-10
                                 flex items-center justify-center mb-4`}
                                    style={{ background: `linear-gradient(135deg, rgba(99,102,241,0.15), rgba(217,70,239,0.1))` }}>
                                    <f.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Architecture ──────────────────────────────────────────────────── */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl font-bold text-center text-white mb-12">System Architecture</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            { name: 'React Frontend', tech: 'Vite + TailwindCSS', port: ':5173', color: 'primary' },
                            { name: 'Node.js Backend', tech: 'Express + Mongoose', port: ':3001', color: 'accent' },
                            { name: 'AI Service', tech: 'FastAPI + Transformers', port: ':8000', color: 'emerald' },
                        ].map((s, i) => (
                            <div key={i} className="glass rounded-2xl p-5 text-center card-hover">
                                <div className={`text-xs font-mono text-${s.color}-400 mb-2`}>{s.port}</div>
                                <h3 className="text-base font-bold text-white mb-1">{s.name}</h3>
                                <p className="text-xs text-gray-500">{s.tech}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center mt-4">
                        <div className="glass rounded-2xl px-6 py-3 text-center">
                            <span className="text-xs font-mono text-amber-400">:27017</span>
                            <h3 className="text-base font-bold text-white">MongoDB</h3>
                            <p className="text-xs text-gray-500">Vector Storage</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-white/5">
                <p className="text-center text-xs text-gray-600">
                    Semantic Search Engine &bull; Built for Hackathon Demo &bull; MongoDB + AI Embeddings
                </p>
            </footer>
        </div>
    );
}
