import { useState } from 'react';
import { HiPlus, HiTag, HiX } from 'react-icons/hi';

const CATEGORIES = [
    'Technology', 'Science', 'Business', 'Health',
    'Environment', 'Education', 'Society',
];

export default function DocumentForm({ onSubmit, loading }) {
    const [form, setForm] = useState({
        title: '',
        content: '',
        category: 'Technology',
        tags: [],
    });
    const [tagInput, setTagInput] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addTag = () => {
        const tag = tagInput.trim();
        if (tag && !form.tags.includes(tag)) {
            setForm({ ...form, tags: [...form.tags, tag] });
            setTagInput('');
        }
    };

    const removeTag = (tag) => {
        setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title || !form.content) return;
        onSubmit(form);
        setForm({ title: '', content: '', category: 'Technology', tags: [] });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Title</label>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Document title"
                    required
                    className="w-full px-4 py-3 rounded-xl glass-light bg-transparent text-white
                     placeholder-gray-500 outline-none focus:border-primary-500/40 transition-colors"
                    id="doc-title-input"
                />
            </div>

            {/* Content */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Content</label>
                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    placeholder="Document content — this text will be used to generate the embedding vector"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl glass-light bg-transparent text-white
                     placeholder-gray-500 outline-none focus:border-primary-500/40 transition-colors resize-none"
                    id="doc-content-input"
                />
            </div>

            {/* Category */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Category</label>
                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl glass-light bg-surface-900 text-white outline-none
                     focus:border-primary-500/40 transition-colors"
                    id="doc-category-select"
                >
                    {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>

            {/* Tags */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Tags</label>
                <div className="flex gap-2 mb-2">
                    <input
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                        placeholder="Add a tag"
                        className="flex-1 px-4 py-2.5 rounded-xl glass-light bg-transparent text-white
                       placeholder-gray-500 outline-none text-sm"
                        id="doc-tag-input"
                    />
                    <button
                        type="button"
                        onClick={addTag}
                        className="px-3 py-2 rounded-xl bg-primary-500/15 text-primary-300 hover:bg-primary-500/25
                       transition-colors border border-primary-500/20"
                    >
                        <HiPlus className="w-5 h-5" />
                    </button>
                </div>
                {form.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {form.tags.map((tag) => (
                            <span key={tag} className="tag-chip group">
                                <HiTag className="w-3 h-3 mr-1" />
                                {tag}
                                <button
                                    type="button"
                                    onClick={() => removeTag(tag)}
                                    className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <HiX className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading || !form.title || !form.content}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500
                   text-white font-semibold transition-all duration-200
                   hover:from-primary-500 hover:to-accent-600 hover:shadow-lg hover:shadow-primary-500/25
                   disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                id="doc-submit-button"
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Generating Embedding…
                    </span>
                ) : (
                    <span className="flex items-center justify-center gap-2">
                        <HiPlus className="w-5 h-5" />
                        Add Document
                    </span>
                )}
            </button>
        </form>
    );
}
