'use client';

import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Database, Search, FileText, Download } from 'lucide-react';
import { format } from 'date-fns';

export default function MemoryView() {
  const [memories, setMemories] = useState<any[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<any | null>(null);

  const fetchMemory = async () => {
    try {
      const res = await fetch('/api/memory');
      if (res.ok) {
        const data = await res.json();
        setMemories(data);
        if (data.length > 0) setSelectedMemory(data[0]);
      }
    } catch (error) {
      console.error('Failed to fetch memory', error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMemory();
  }, []);

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Sidebar List */}
      <div className="w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search memory (QMD/SQLite)..."
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {memories.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-sm">
              No memory entries found.
            </div>
          ) : (
            memories.map((mem) => (
              <button
                key={mem.id}
                onClick={() => setSelectedMemory(mem)}
                className={`w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                  selectedMemory?.id === mem.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                }`}
              >
                <h4 className="font-medium text-gray-900 truncate">{mem.title}</h4>
                <p className="text-xs text-gray-500 mt-1">
                  {format(new Date(mem.created_at), 'MMM d, yyyy HH:mm')}
                </p>
                {mem.tags && (
                  <div className="flex gap-1 mt-2">
                    {mem.tags.split(',').map((tag: string) => (
                      <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-gray-200 text-gray-700 rounded">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Content View */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        {selectedMemory ? (
          <>
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{selectedMemory.title}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <Database className="w-3 h-3" /> SQLite ID: {selectedMemory.id}
                </p>
              </div>
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 bg-white px-3 py-1.5 rounded border border-gray-300 shadow-sm">
                <Download className="w-4 h-4" />
                Export to Obsidian
              </button>
            </div>
            <div className="flex-1 p-6 overflow-y-auto prose prose-sm max-w-none">
              <ReactMarkdown>{selectedMemory.content}</ReactMarkdown>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-4">
            <FileText className="w-12 h-12 opacity-20" />
            <p>Select a memory entry to view</p>
          </div>
        )}
      </div>
    </div>
  );
}
