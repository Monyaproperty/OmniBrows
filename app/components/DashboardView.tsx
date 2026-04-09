'use client';

import { Activity, CheckCircle2, Clock, PlayCircle } from 'lucide-react';

export default function DashboardView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Activity className="text-blue-500" />} label="Active Tasks" value="3" />
        <StatCard icon={<CheckCircle2 className="text-green-500" />} label="Completed Today" value="12" />
        <StatCard icon={<Clock className="text-orange-500" />} label="Scheduled" value="5" />
        <StatCard icon={<Database className="text-purple-500" />} label="Memory Entries" value="1,204" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <ActivityItem title="Posted to Facebook Page" time="10 mins ago" status="success" />
            <ActivityItem title="Scraped product prices from Shopee" time="1 hour ago" status="success" />
            <ActivityItem title="Summarized tech news article" time="2 hours ago" status="success" />
            <ActivityItem title="Failed to login to X (Twitter)" time="5 hours ago" status="error" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">System Status</h2>
          <div className="space-y-4">
            <StatusItem label="Primary Model (Gemma 4 / Gemini)" status="Operational" color="bg-green-500" />
            <StatusItem label="Fallback Model (Gemini Flash)" status="Standby" color="bg-blue-500" />
            <StatusItem label="Puppeteer Engine" status="Running" color="bg-green-500" />
            <StatusItem label="SQLite Database" status="Connected" color="bg-green-500" />
            <StatusItem label="MCP Connection" status="Active" color="bg-green-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
      <div className="p-3 bg-gray-50 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function ActivityItem({ title, time, status }: { title: string, time: string, status: 'success' | 'error' | 'pending' }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`mt-1 w-2 h-2 rounded-full ${status === 'success' ? 'bg-green-500' : status === 'error' ? 'bg-red-500' : 'bg-yellow-500'}`} />
      <div>
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
  );
}

function StatusItem({ label, status, color }: { label: string, status: string, color: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">{status}</span>
        <div className={`w-2 h-2 rounded-full ${color}`} />
      </div>
    </div>
  );
}

// Need to import Database icon for the dashboard
import { Database } from 'lucide-react';
