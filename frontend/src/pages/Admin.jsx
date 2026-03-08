import { useState, useEffect, useCallback } from 'react';
import DocumentForm from '../components/DocumentForm';
import { getDocuments, getDocumentStats, createDocument, deleteDocument } from '../api';
import {
  HiPlus, HiTrash, HiRefresh, HiDatabase,
  HiTag, HiClock, HiCollection, HiChip
} from 'react-icons/hi';

export default function Admin() {
  const [docs, setDocs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [docData, statData] = await Promise.all([
        getDocuments(1, 100),
        getDocumentStats(),
      ]);
      setDocs(docData.documents);
      setStats(statData);
    } catch (err) {
      console.error('Failed to load data:', err);
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleCreate = async (form) => {
    setCreating(true);
    try {
      const data = await createDocument(form);
      showToast(`✅ "${data.document.title}" added (embedding: ${data.embedding_time_ms.toFixed(0)}ms)`);
      loadData();
      setShowForm(false);
    } catch (err) {
      showToast('❌ Failed to create document');
    }
    setCreating(false);
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      await deleteDocument(id);
      showToast(`🗑️ "${title}" deleted`);
      loadData();
    } catch (err) {
      showToast('❌ Failed to delete document');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] hero-gradient">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Admin Panel</h1>
            <p className="text-sm text-gray-400">Manage documents, view stats, and seed data</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              className="flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-sm text-gray-300
                         hover:text-white hover:border-primary-500/30 transition-all"
              id="refresh-button"
            >
              <HiRefresh className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500
                         text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all"
              id="add-doc-button"
            >
              <HiPlus className="w-4 h-4" />
              Add Document
            </button>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="fixed top-20 right-4 z-50 glass rounded-xl px-5 py-3 text-sm text-white animate-slide-up shadow-2xl">
            {toast}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">

          {/* ── Main Content ───────────────────────────────────────────────── */}
          <div className="lg:col-span-2">

            {/* Add Document Form */}
            {showForm && (
              <div className="glass rounded-2xl p-6 mb-6 animate-slide-up">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <HiPlus className="w-5 h-5 text-primary-400" />
                  New Document
                </h2>
                <DocumentForm onSubmit={handleCreate} loading={creating} />
              </div>
            )}

            {/* Document list */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <HiCollection className="w-5 h-5 text-primary-400" />
                  Documents
                </h2>
                <span className="text-xs text-gray-500">{docs.length} total</span>
              </div>

              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="skeleton h-20" />
                  ))}
                </div>
              ) : docs.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <HiDatabase className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <p>No documents yet. Add one above or seed the database.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                  {docs.map((doc) => (
                    <div
                      key={doc._id}
                      className="glass-light rounded-xl p-4 card-hover group"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-white truncate mb-1">
                            {doc.title}
                          </h3>
                          <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                            {doc.content?.substring(0, 150)}…
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs
                                             bg-accent-500/10 text-accent-300 border border-accent-500/20">
                              {doc.category}
                            </span>
                            {doc.tags?.slice(0, 3).map((tag, i) => (
                              <span key={i} className="tag-chip text-[10px]">
                                <HiTag className="w-2.5 h-2.5 mr-0.5" />
                                {tag}
                              </span>
                            ))}
                            <span className="text-[10px] text-gray-600 flex items-center gap-1">
                              <HiClock className="w-3 h-3" />
                              {new Date(doc.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(doc._id, doc.title)}
                          className="flex-shrink-0 p-2 rounded-lg text-gray-600 hover:text-rose-400
                                     hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100"
                          title="Delete document"
                        >
                          <HiTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── Sidebar Stats ──────────────────────────────────────────────── */}
          <div className="space-y-6">
            {/* Quick stats */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                Database Statistics
              </h3>
              {stats ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-3 bg-primary-500/10 border border-primary-500/20 text-center">
                      <HiDatabase className="w-5 h-5 text-primary-400 mx-auto mb-1" />
                      <p className="text-2xl font-bold text-primary-400">{stats.total}</p>
                      <p className="text-xs text-gray-500">Total Docs</p>
                    </div>
                    <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-500/20 text-center">
                      <HiChip className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                      <p className="text-2xl font-bold text-emerald-400">{stats.with_embeddings}</p>
                      <p className="text-xs text-gray-500">With Embeddings</p>
                    </div>
                  </div>

                  {/* Categories */}
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Categories</p>
                    <div className="space-y-2">
                      {stats.categories?.map((cat, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">{cat.name}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-1.5 rounded-full bg-surface-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                                style={{ width: `${(cat.count / stats.total) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-500 font-mono w-6 text-right">{cat.count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="skeleton h-20" />
                  <div className="skeleton h-32" />
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-300 mb-3">💡 Quick Start</h3>
              <ol className="space-y-2 text-xs text-gray-400 list-decimal list-inside">
                <li>Start the AI service on port 8000</li>
                <li>Start the backend on port 3001</li>
                <li>Run <code className="text-primary-300 font-mono">node seed.js</code> to load 150 sample documents</li>
                <li>Go to the Search page and try a query!</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
