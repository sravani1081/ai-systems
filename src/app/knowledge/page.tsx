'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Plus, Search, FileText, FolderPlus, UploadCloud } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { KnowledgeDocument } from '../../types';
import { LocalRAGEngine } from '../../simulation/ragEngine';

export default function KnowledgeBasePage() {
  const store = useStore();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Architecture');
  const [content, setContent] = useState('');

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const docId = 'doc-' + Math.random().toString(36).substr(2, 7);
    const chunks = LocalRAGEngine.chunkDocument(docId, content, 50, 10);

    const newDoc: KnowledgeDocument = {
      id: docId,
      collectionId: 'col-1',
      title,
      category,
      fileSizeKb: Number((content.length / 1024).toFixed(1)),
      chunkCount: chunks.length,
      content,
      tags: ['Custom', category],
      createdAt: new Date().toISOString(),
    };

    store.documents.unshift(newDoc);
    store.saveToStorage();
    toast('success', 'Document Ingested', `Generated ${chunks.length} local vector chunks for "${title}".`);
    setIsModalOpen(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-blue-400" />
            Knowledge Base Document Management
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Ingest, chunk, and index technical markdown and JSON documentation for local RAG retrieval.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/rag"
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium rounded-xl transition-all"
          >
            <Search className="w-3.5 h-3.5 text-blue-400" />
            Launch RAG Inspector
          </Link>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            Ingest Document
          </button>
        </div>
      </div>

      {/* Documents List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {store.documents.map(doc => (
          <div key={doc.id} className="glass-panel p-6 rounded-2xl space-y-4 glass-panel-hover">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  {doc.title}
                </h3>
                <span className="text-xs text-slate-400 mt-0.5 block">{doc.category} • {doc.fileSizeKb} KB</span>
              </div>
              <Badge variant="purple">{doc.chunkCount} Vector Chunks</Badge>
            </div>

            <p className="text-xs text-slate-300 line-clamp-3 bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono">
              {doc.content}
            </p>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
              <span>Tags: {doc.tags.join(', ')}</span>
              <span>Added: {doc.createdAt.split('T')[0]}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ingest Knowledge Document" subtitle="Chunk & index text in local vector database.">
        <form onSubmit={handleAddDocument} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Document Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. REST API Authentication Specs"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
            <input
              type="text"
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Document Content Text</label>
            <textarea
              rows={6}
              required
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Paste raw documentation text to chunk and index..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-medium rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-xl shadow-lg neural-glow"
            >
              Chunk & Index Document
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
