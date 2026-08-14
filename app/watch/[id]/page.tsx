'use client';
import { useState } from 'react';
import { Settings, Maximize, Volume2, SkipForward } from 'lucide-react';

export default function WatchPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Player Container */}
      <div className="w-full aspect-video bg-black relative group">
        <video 
          src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" 
          className="w-full h-full"
          controls
        />
        {/* Custom Controls Overlay (Optional if you want to build your own) */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
           {/* Add your custom controls here */}
        </div>
      </div>

      {/* Episode Selector Sidebar */}
      <div className="px-4 md:px-12 py-6">
        <h2 className="text-xl font-bold mb-4">Episodes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {Array(24).fill(0).map((_, i) => (
            <button key={i} className={`p-3 rounded text-sm font-medium text-left ${i === 0 ? 'bg-blue-600 text-white' : 'bg-[#1a1a1a] hover:bg-[#252525]'}`}>
              Ep {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
