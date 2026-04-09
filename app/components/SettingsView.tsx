'use client';

import { useState, useEffect, useRef } from 'react';
import { Save, Server, Shield, Bot, Key, Timer, RefreshCw, Eye, EyeOff, Terminal } from 'lucide-react';

export default function SettingsView() {
  const [settings, setSettings] = useState<any>({
    primary_model: 'gemini-1.5-pro',
    fallback_model: 'gemini-1.5-flash',
    mcp_enabled: 'true',
    autopost_enabled: 'false',
    rate_limit_threshold: '60',
    retry_strategy: 'exponential',
    max_retries: '3',
    rate_limit_facebook: '30',
    rate_limit_x: '50',
    rate_limit_youtube: '10',
    retry_strategy_autopost: 'exponential',
    retry_delay_autopost: '5000',
    retry_strategy_scrape: 'linear',
    retry_delay_scrape: '2000',
    retry_strategy_summarize: 'immediate',
    retry_delay_summarize: '1000',
    retry_strategy_review: 'exponential',
    retry_delay_review: '3000',
    retry_multiplier_autopost: '2.0',
    retry_jitter_autopost: '1000',
    retry_multiplier_scrape: '2.0',
    retry_jitter_scrape: '500',
    retry_multiplier_summarize: '1.5',
    retry_jitter_summarize: '200',
    retry_multiplier_review: '2.0',
    retry_jitter_review: '500',
    log_level_autopost: 'INFO',
    log_dest_autopost: 'console',
    log_level_scrape: 'INFO',
    log_dest_scrape: 'console',
    log_level_summarize: 'INFO',
    log_dest_summarize: 'console',
    log_level_review: 'INFO',
    log_dest_review: 'console',
    fallback_on_error: 'true',
    fallback_on_timeout: 'true',
    latency_threshold: '10000'
  });
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [lastSavedTime, setLastSavedTime] = useState<Date | null>(null);
  const [showApiKey, setShowApiKey] = useState(false);

  const settingsRef = useRef(settings);
  const hasUnsavedChangesRef = useRef(hasUnsavedChanges);
  const isSavingRef = useRef(isSaving);

  useEffect(() => {
    settingsRef.current = settings;
    if (!isInitialLoad) {
      setHasUnsavedChanges(true);
      hasUnsavedChangesRef.current = true;
    }
  }, [settings, isInitialLoad]);

  useEffect(() => {
    isSavingRef.current = isSaving;
  }, [isSaving]);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings((prev: any) => ({ ...prev, ...data }));
        setIsInitialLoad(false);
        setHasUnsavedChanges(false);
        hasUnsavedChangesRef.current = false;
      }
    } catch (error) {
      console.error('Failed to fetch settings', error);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (settingsToSave = settings) => {
    setIsSaving(true);
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsToSave),
      });
      setHasUnsavedChanges(false);
      hasUnsavedChangesRef.current = false;
      setLastSavedTime(new Date());
    } catch (error) {
      console.error('Failed to save settings', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Auto-save interval
  useEffect(() => {
    const interval = setInterval(() => {
      if (hasUnsavedChangesRef.current && !isSavingRef.current) {
        handleSave(settingsRef.current);
      }
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Agent Configuration</h2>
          <p className="text-sm text-gray-500">Manage models, fallbacks, and integration settings.</p>
        </div>
        <div className="flex items-center gap-4">
          {hasUnsavedChanges && <span className="text-sm text-amber-600 font-medium">Unsaved changes...</span>}
          {!hasUnsavedChanges && lastSavedTime && <span className="text-sm text-gray-500">Saved at {lastSavedTime.toLocaleTimeString()}</span>}
          <button 
            onClick={() => handleSave(settings)}
            disabled={isSaving || (!hasUnsavedChanges && lastSavedTime !== null)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Models Configuration */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Bot className="w-5 h-5 text-blue-600" />
          <h3 className="font-medium">AI Models & Providers</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Primary Model (Default)</label>
              <select 
                value={settings.primary_model}
                onChange={(e) => setSettings({...settings, primary_model: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="gemini-1.5-pro">Gemini 1.5 Pro (Recommended)</option>
                <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                <option value="gemma-4">Gemma 4 (Local/Simulated)</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">The main model used for complex reasoning and browser automation.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fallback Model (Rate Limit)</label>
              <select 
                value={settings.fallback_model}
                onChange={(e) => setSettings({...settings, fallback_model: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="gemini-1.5-flash">Gemini 1.5 Flash (Fast)</option>
                <option value="gemma-2b">Gemma 2B (Local)</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Automatically switches to this model if the primary hits a rate limit.</p>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-1">API Key (Gemini)</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type={showApiKey ? "text" : "password"} 
                  value={settings.gemini_api_key || ''}
                  onChange={(e) => setSettings({...settings, gemini_api_key: e.target.value})}
                  placeholder="Enter your Gemini API Key"
                  className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Securely stored in the local SQLite database. Click &apos;Save Changes&apos; to apply.</p>
          </div>
        </div>
      </div>

      {/* Rate Limits & Fallback Logic */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Timer className="w-5 h-5 text-orange-600" />
          <h3 className="font-medium">Rate Limits & Fallback Logic</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Global Rate Limit (RPM)</label>
              <input 
                type="number" 
                value={settings.rate_limit_threshold || ''}
                onChange={(e) => setSettings({...settings, rate_limit_threshold: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="e.g., 60"
              />
              <p className="text-xs text-gray-500 mt-1">Requests per minute before fallback.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Retries</label>
              <input 
                type="number" 
                value={settings.max_retries || ''}
                onChange={(e) => setSettings({...settings, max_retries: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="e.g., 3"
              />
              <p className="text-xs text-gray-500 mt-1">Attempts upon failure.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Retry Strategy</label>
              <select 
                value={settings.retry_strategy || 'exponential'}
                onChange={(e) => setSettings({...settings, retry_strategy: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="exponential">Exponential Backoff</option>
                <option value="linear">Linear Delay</option>
                <option value="immediate">Immediate Retry</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Delay between retry attempts.</p>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Fallback Conditions</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                  <input
                    type="checkbox"
                    checked={settings.fallback_on_error === 'true'}
                    onChange={(e) => setSettings({...settings, fallback_on_error: e.target.checked ? 'true' : 'false'})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  API Errors (5xx)
                </label>
                <p className="text-xs text-gray-500 mt-1">Switch model on server errors.</p>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                  <input
                    type="checkbox"
                    checked={settings.fallback_on_timeout === 'true'}
                    onChange={(e) => setSettings({...settings, fallback_on_timeout: e.target.checked ? 'true' : 'false'})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  High Latency
                </label>
                <p className="text-xs text-gray-500 mt-1">Switch if response is too slow.</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Latency Threshold (ms)</label>
                <input
                  type="number"
                  value={settings.latency_threshold || ''}
                  onChange={(e) => setSettings({...settings, latency_threshold: e.target.value})}
                  disabled={settings.fallback_on_timeout !== 'true'}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  placeholder="e.g., 10000"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Service-Specific Rate Limits (Posts per Hour)</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Facebook</label>
                <input 
                  type="number" 
                  value={settings.rate_limit_facebook || ''}
                  onChange={(e) => setSettings({...settings, rate_limit_facebook: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 30"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">X (Twitter)</label>
                <input 
                  type="number" 
                  value={settings.rate_limit_x || ''}
                  onChange={(e) => setSettings({...settings, rate_limit_x: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">YouTube</label>
                <input 
                  type="number" 
                  value={settings.rate_limit_youtube || ''}
                  onChange={(e) => setSettings({...settings, rate_limit_youtube: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Task Retry Configuration */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-indigo-600" />
          <h3 className="font-medium">Advanced Task Retry Configuration</h3>
        </div>
        <div className="p-6 space-y-6">
          <p className="text-sm text-gray-500">Configure specific retry strategies and base delays (in milliseconds) for different types of automated tasks.</p>

          <div className="space-y-4">
            {/* Autopost */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-end border-b border-gray-100 pb-4">
              <div className="col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium text-gray-900">Autopost (Social Media)</label>
                <p className="text-xs text-gray-500 mt-1">Posting content to platforms.</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Strategy</label>
                <select
                  value={settings.retry_strategy_autopost || 'exponential'}
                  onChange={(e) => setSettings({...settings, retry_strategy_autopost: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="exponential">Exponential Backoff</option>
                  <option value="linear">Linear Delay</option>
                  <option value="immediate">Immediate Retry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Base Delay (ms)</label>
                <input
                  type="number"
                  value={settings.retry_delay_autopost || ''}
                  onChange={(e) => setSettings({...settings, retry_delay_autopost: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 5000"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Multiplier</label>
                <input
                  type="number"
                  step="0.1"
                  value={settings.retry_multiplier_autopost || ''}
                  onChange={(e) => setSettings({...settings, retry_multiplier_autopost: e.target.value})}
                  disabled={settings.retry_strategy_autopost !== 'exponential'}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  placeholder="e.g., 2.0"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Jitter (ms)</label>
                <input
                  type="number"
                  value={settings.retry_jitter_autopost || ''}
                  onChange={(e) => setSettings({...settings, retry_jitter_autopost: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 1000"
                />
              </div>
            </div>

            {/* Web Scraping */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-end border-b border-gray-100 pb-4">
              <div className="col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium text-gray-900">Web Scraping</label>
                <p className="text-xs text-gray-500 mt-1">Extracting data from websites.</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Strategy</label>
                <select
                  value={settings.retry_strategy_scrape || 'linear'}
                  onChange={(e) => setSettings({...settings, retry_strategy_scrape: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="exponential">Exponential Backoff</option>
                  <option value="linear">Linear Delay</option>
                  <option value="immediate">Immediate Retry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Base Delay (ms)</label>
                <input
                  type="number"
                  value={settings.retry_delay_scrape || ''}
                  onChange={(e) => setSettings({...settings, retry_delay_scrape: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 2000"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Multiplier</label>
                <input
                  type="number"
                  step="0.1"
                  value={settings.retry_multiplier_scrape || ''}
                  onChange={(e) => setSettings({...settings, retry_multiplier_scrape: e.target.value})}
                  disabled={settings.retry_strategy_scrape !== 'exponential'}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  placeholder="e.g., 2.0"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Jitter (ms)</label>
                <input
                  type="number"
                  value={settings.retry_jitter_scrape || ''}
                  onChange={(e) => setSettings({...settings, retry_jitter_scrape: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 500"
                />
              </div>
            </div>

            {/* Summarize Content */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-end border-b border-gray-100 pb-4">
              <div className="col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium text-gray-900">Summarize Content</label>
                <p className="text-xs text-gray-500 mt-1">Processing text with LLM.</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Strategy</label>
                <select
                  value={settings.retry_strategy_summarize || 'immediate'}
                  onChange={(e) => setSettings({...settings, retry_strategy_summarize: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="exponential">Exponential Backoff</option>
                  <option value="linear">Linear Delay</option>
                  <option value="immediate">Immediate Retry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Base Delay (ms)</label>
                <input
                  type="number"
                  value={settings.retry_delay_summarize || ''}
                  onChange={(e) => setSettings({...settings, retry_delay_summarize: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 1000"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Multiplier</label>
                <input
                  type="number"
                  step="0.1"
                  value={settings.retry_multiplier_summarize || ''}
                  onChange={(e) => setSettings({...settings, retry_multiplier_summarize: e.target.value})}
                  disabled={settings.retry_strategy_summarize !== 'exponential'}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  placeholder="e.g., 1.5"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Jitter (ms)</label>
                <input
                  type="number"
                  value={settings.retry_jitter_summarize || ''}
                  onChange={(e) => setSettings({...settings, retry_jitter_summarize: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 200"
                />
              </div>
            </div>

            {/* Write Review */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium text-gray-900">Write Review</label>
                <p className="text-xs text-gray-500 mt-1">Generating review content.</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Strategy</label>
                <select
                  value={settings.retry_strategy_review || 'exponential'}
                  onChange={(e) => setSettings({...settings, retry_strategy_review: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="exponential">Exponential Backoff</option>
                  <option value="linear">Linear Delay</option>
                  <option value="immediate">Immediate Retry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Base Delay (ms)</label>
                <input
                  type="number"
                  value={settings.retry_delay_review || ''}
                  onChange={(e) => setSettings({...settings, retry_delay_review: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 3000"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Multiplier</label>
                <input
                  type="number"
                  step="0.1"
                  value={settings.retry_multiplier_review || ''}
                  onChange={(e) => setSettings({...settings, retry_multiplier_review: e.target.value})}
                  disabled={settings.retry_strategy_review !== 'exponential'}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  placeholder="e.g., 2.0"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Jitter (ms)</label>
                <input
                  type="number"
                  value={settings.retry_jitter_review || ''}
                  onChange={(e) => setSettings({...settings, retry_jitter_review: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="e.g., 500"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Execution Logs Configuration */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-gray-700" />
          <h3 className="font-medium">Execution Logs Configuration</h3>
        </div>
        <div className="p-6 space-y-6">
          <p className="text-sm text-gray-500">Configure verbosity levels and log destinations for each task type.</p>

          <div className="space-y-4">
            {/* Autopost */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end border-b border-gray-100 pb-4">
              <div>
                <label className="block text-sm font-medium text-gray-900">Autopost (Social Media)</label>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Verbosity Level</label>
                <select
                  value={settings.log_level_autopost || 'INFO'}
                  onChange={(e) => setSettings({...settings, log_level_autopost: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="DEBUG">DEBUG</option>
                  <option value="INFO">INFO</option>
                  <option value="WARN">WARN</option>
                  <option value="ERROR">ERROR</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Log Destination</label>
                <select
                  value={settings.log_dest_autopost || 'console'}
                  onChange={(e) => setSettings({...settings, log_dest_autopost: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="console">Console</option>
                  <option value="file">File</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>

            {/* Web Scraping */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end border-b border-gray-100 pb-4">
              <div>
                <label className="block text-sm font-medium text-gray-900">Web Scraping</label>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Verbosity Level</label>
                <select
                  value={settings.log_level_scrape || 'INFO'}
                  onChange={(e) => setSettings({...settings, log_level_scrape: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="DEBUG">DEBUG</option>
                  <option value="INFO">INFO</option>
                  <option value="WARN">WARN</option>
                  <option value="ERROR">ERROR</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Log Destination</label>
                <select
                  value={settings.log_dest_scrape || 'console'}
                  onChange={(e) => setSettings({...settings, log_dest_scrape: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="console">Console</option>
                  <option value="file">File</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>

            {/* Summarize Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end border-b border-gray-100 pb-4">
              <div>
                <label className="block text-sm font-medium text-gray-900">Summarize Content</label>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Verbosity Level</label>
                <select
                  value={settings.log_level_summarize || 'INFO'}
                  onChange={(e) => setSettings({...settings, log_level_summarize: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="DEBUG">DEBUG</option>
                  <option value="INFO">INFO</option>
                  <option value="WARN">WARN</option>
                  <option value="ERROR">ERROR</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Log Destination</label>
                <select
                  value={settings.log_dest_summarize || 'console'}
                  onChange={(e) => setSettings({...settings, log_dest_summarize: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="console">Console</option>
                  <option value="file">File</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>

            {/* Write Review */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-900">Write Review</label>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Verbosity Level</label>
                <select
                  value={settings.log_level_review || 'INFO'}
                  onChange={(e) => setSettings({...settings, log_level_review: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="DEBUG">DEBUG</option>
                  <option value="INFO">INFO</option>
                  <option value="WARN">WARN</option>
                  <option value="ERROR">ERROR</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Log Destination</label>
                <select
                  value={settings.log_dest_review || 'console'}
                  onChange={(e) => setSettings({...settings, log_dest_review: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="console">Console</option>
                  <option value="file">File</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* MCP Configuration */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Server className="w-5 h-5 text-purple-600" />
          <h3 className="font-medium">Model Context Protocol (MCP)</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Enable MCP Server Connections</h4>
              <p className="text-sm text-gray-500">Allow the agent to connect to local tools and filesystems.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.mcp_enabled === 'true'}
                onChange={(e) => setSettings({...settings, mcp_enabled: e.target.checked ? 'true' : 'false'})}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          {settings.mcp_enabled === 'true' && (
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h5 className="text-sm font-medium mb-2">Connected MCP Servers</h5>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between bg-white p-2 border border-gray-200 rounded">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"/> Obsidian Vault Sync</span>
                  <span className="text-gray-500 font-mono text-xs">stdio://obsidian</span>
                </li>
                <li className="flex items-center justify-between bg-white p-2 border border-gray-200 rounded">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"/> Local File System</span>
                  <span className="text-gray-500 font-mono text-xs">stdio://fs</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Security & Automation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
          <Shield className="w-5 h-5 text-red-600" />
          <h3 className="font-medium">Security & Automation Limits</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Global Autopost Permission</h4>
              <p className="text-sm text-gray-500">Allow the agent to post to social media without manual review.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.autopost_enabled === 'true'}
                onChange={(e) => setSettings({...settings, autopost_enabled: e.target.checked ? 'true' : 'false'})}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
