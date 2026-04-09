'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Play, Pause, Trash2, Calendar, Clock, ChevronDown, ChevronUp, Terminal } from 'lucide-react';

export default function TasksView() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  const toggleExpand = (taskId: string) => {
    setExpandedTaskId(expandedTaskId === taskId ? null : taskId);
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.get('title'),
          type: formData.get('type'),
          platform: formData.get('platform'),
          schedule: formData.get('schedule'),
        }),
      });
      
      if (res.ok) {
        setIsAdding(false);
        fetchTasks();
      }
    } catch (error) {
      console.error('Failed to add task', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Automated Tasks & Cron</h2>
          <p className="text-sm text-gray-500">Manage your agent&apos;s scheduled and recurring tasks.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Task
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-medium mb-4">Create New Task</h3>
          <form onSubmit={handleAddTask} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                <input name="title" required type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="e.g., Daily Facebook Post" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Type</label>
                <select name="type" className="w-full p-2 border border-gray-300 rounded-md">
                  <option value="autopost">Autopost (Social Media)</option>
                  <option value="scrape">Web Scraping</option>
                  <option value="summarize">Summarize Content</option>
                  <option value="review">Write Review</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
                <select name="platform" className="w-full p-2 border border-gray-300 rounded-md">
                  <option value="facebook">Facebook</option>
                  <option value="x">X (Twitter)</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                  <option value="custom">Custom Website</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Schedule (Cron)</label>
                <input name="schedule" type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="0 9 * * * (Every day at 9 AM)" />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Task</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-medium text-gray-600">Task Name</th>
              <th className="p-4 font-medium text-gray-600">Type & Platform</th>
              <th className="p-4 font-medium text-gray-600">Schedule</th>
              <th className="p-4 font-medium text-gray-600">Status</th>
              <th className="p-4 font-medium text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">No tasks found. Create one to get started.</td>
              </tr>
            ) : (
              tasks.map((task) => (
                <React.Fragment key={task.id}>
                  <tr className="hover:bg-gray-50 border-b border-gray-100">
                    <td className="p-4 font-medium flex items-center gap-2">
                      <button 
                        onClick={() => toggleExpand(task.id)} 
                        className="p-1 hover:bg-gray-200 rounded text-gray-500 transition-colors"
                      >
                        {expandedTaskId === task.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {task.title}
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                        {task.type} - {task.platform}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" /> {task.schedule || 'Manual'}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        task.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded" title="Run Now"><Play className="w-4 h-4" /></button>
                        <button className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                  {expandedTaskId === task.id && (
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <td colSpan={5} className="p-0">
                        <div className="p-4 border-l-4 border-blue-500 bg-blue-50/30">
                          <div className="flex items-center gap-2 mb-3 text-sm font-medium text-gray-700">
                            <Terminal className="w-4 h-4" /> Execution Logs
                          </div>
                          <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs text-gray-300 overflow-x-auto max-h-64 overflow-y-auto shadow-inner">
                            <div className="space-y-2">
                              <div className="flex gap-4">
                                <span className="text-gray-500 shrink-0">[2026-04-09 09:00:00]</span>
                                <span className="text-blue-400 shrink-0 w-16">[INFO]</span>
                                <span className="text-gray-100">Task started: Initializing browser context...</span>
                              </div>
                              <div className="flex gap-4">
                                <span className="text-gray-500 shrink-0">[2026-04-09 09:00:05]</span>
                                <span className="text-purple-400 shrink-0 w-16">[ACTION]</span>
                                <span className="text-gray-100">Navigated to target platform URL</span>
                              </div>
                              <div className="flex gap-4">
                                <span className="text-gray-500 shrink-0">[2026-04-09 09:00:10]</span>
                                <span className="text-green-400 shrink-0 w-16">[SUCCESS]</span>
                                <span className="text-gray-100">Successfully authenticated using stored session</span>
                              </div>
                              <div className="flex gap-4">
                                <span className="text-gray-500 shrink-0">[2026-04-09 09:00:15]</span>
                                <span className="text-yellow-400 shrink-0 w-16">[WARN]</span>
                                <span className="text-gray-100">Element selector &apos;.post-btn&apos; not found, retrying with fallback selector...</span>
                              </div>
                              <div className="flex gap-4">
                                <span className="text-gray-500 shrink-0">[2026-04-09 09:00:18]</span>
                                <span className="text-purple-400 shrink-0 w-16">[ACTION]</span>
                                <span className="text-gray-100">Content posted successfully</span>
                              </div>
                              <div className="flex gap-4">
                                <span className="text-gray-500 shrink-0">[2026-04-09 09:00:20]</span>
                                <span className="text-green-400 shrink-0 w-16">[SUCCESS]</span>
                                <span className="text-gray-100">Task completed successfully. Cleaned up browser context.</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
