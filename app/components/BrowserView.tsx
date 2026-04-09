'use client';

import { useState } from 'react';
import { Search, RefreshCw, ArrowLeft, ArrowRight, Home, Play, Square, MousePointer2, Keyboard, Camera, Star, Globe } from 'lucide-react';

export default function BrowserView() {
  const [url, setUrl] = useState('https://example.com');
  const [inputUrl, setInputUrl] = useState('https://example.com');
  const [isRecording, setIsRecording] = useState(false);

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let finalUrl = inputUrl;
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = 'https://' + finalUrl;
    }
    setUrl(finalUrl);
    setInputUrl(finalUrl);
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      {/* Browser Toolbar */}
      <div className="h-14 border-b border-gray-200 flex items-center px-4 gap-2 bg-gray-50 shrink-0">
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded hover:bg-gray-200 text-gray-600"><ArrowLeft className="w-4 h-4" /></button>
          <button className="p-1.5 rounded hover:bg-gray-200 text-gray-600"><ArrowRight className="w-4 h-4" /></button>
          <button className="p-1.5 rounded hover:bg-gray-200 text-gray-600"><RefreshCw className="w-4 h-4" /></button>
          <button className="p-1.5 rounded hover:bg-gray-200 text-gray-600"><Home className="w-4 h-4" /></button>
        </div>
        
        <form onSubmit={handleNavigate} className="flex-1 flex items-center">
          <div className="relative w-full max-w-2xl mx-auto">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className="w-full h-8 pl-9 pr-4 rounded-full border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter URL or search..."
            />
          </div>
        </form>

        <div className="flex items-center gap-2 border-l border-gray-300 pl-4 ml-2">
          <button className="p-1.5 rounded hover:bg-gray-200 text-gray-600" title="Screen Capture">
            <Camera className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setIsRecording(!isRecording)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              isRecording ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
          >
            {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4" />}
            {isRecording ? 'Stop Recording' : 'Record Action'}
          </button>
        </div>
      </div>

      {/* Bookmark Bar */}
      <div className="h-8 border-b border-gray-200 bg-white flex items-center px-4 gap-4 text-xs text-gray-600 shrink-0">
        <button className="flex items-center gap-1.5 hover:bg-gray-100 px-2 py-1 rounded transition-colors">
          <Star className="w-3 h-3" /> Bookmarks
        </button>
        <div className="w-px h-4 bg-gray-300"></div>
        <button className="flex items-center gap-1.5 hover:bg-gray-100 px-2 py-1 rounded transition-colors">
          <div className="w-3 h-3 bg-blue-500 rounded-sm flex items-center justify-center text-[8px] text-white font-bold">G</div> Google
        </button>
        <button className="flex items-center gap-1.5 hover:bg-gray-100 px-2 py-1 rounded transition-colors">
          <div className="w-3 h-3 bg-gray-800 rounded-sm flex items-center justify-center text-[8px] text-white font-bold">GH</div> GitHub
        </button>
        <button className="flex items-center gap-1.5 hover:bg-gray-100 px-2 py-1 rounded transition-colors">
          <div className="w-3 h-3 bg-red-600 rounded-sm flex items-center justify-center text-[8px] text-white font-bold">YT</div> YouTube
        </button>
      </div>

      {/* Agent Overlay / Status */}
      {isRecording && (
        <div className="bg-red-50 border-b border-red-100 p-2 flex items-center justify-center gap-4 text-sm text-red-700">
          <span className="flex items-center gap-1 animate-pulse"><div className="w-2 h-2 bg-red-500 rounded-full" /> Recording agent actions...</span>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1"><MousePointer2 className="w-3 h-3" /> Click tracking active</span>
            <span className="flex items-center gap-1"><Keyboard className="w-3 h-3" /> Keystroke tracking active</span>
          </div>
        </div>
      )}

      {/* Browser Content */}
      <div className="flex-1 relative bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center text-gray-400 flex-col gap-4 p-8 text-center">
          <Globe className="w-16 h-16 opacity-20" />
          <div>
            <p className="font-medium text-gray-600 mb-2">Live Browser View (Simulated)</p>
            <p className="text-sm max-w-md mx-auto">
              In a full production environment, this area would stream the headless browser view (Puppeteer/Playwright) via WebRTC or VNC. 
              Due to web preview constraints, direct cross-origin iframe embedding is limited.
            </p>
            <p className="text-sm mt-4 font-mono bg-gray-200 p-2 rounded inline-block">
              Target URL: {url}
            </p>
          </div>
        </div>
        {/* Note: We don't use an actual iframe here by default because most modern sites block it via X-Frame-Options, which looks broken. */}
      </div>
    </div>
  );
}
