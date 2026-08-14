'use client';
import { useState } from 'react';
import { Play, Calendar, Star, Info, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function AnimeDetail({ params }: { params: { id: string } }) {
  // Mock Data for detail view
  const anime = {
    id: 1,
    title: "Solo Leveling",
    banner: "https://image.tmdb.org/t/p/original/r2J52ZetnYpVH2ibI70kFJlX8gT.jpg",
    poster: "https://image.tmdb.org/t/p/w500/5gMKpW9gNcWjP8c9b5j2k.jpg",
    synopsis: "Ten years ago, the Gate appeared and connected the real world with the realm of monsters. To combat these merciless human-like monsters, ordinary people received superhuman powers and became known as 'Hunters.' Twenty-year-old Sung Jinwoo, the weakest of the hunters, is killed in a double dungeon while trying to protect his party...",
    genres: ["Action", "Fantasy", "Adventure"],
    status: "Ongoing",
    rating: 9.8,
    year: 2024,
    episodes: Array(12).fill(null).map((_, i) => ({
      id: i + 1,
      title: `Episode ${i + 1}`,
      number: i + 1,
      duration: "24m",
      releaseDate: "2024-01-07"
    }))
  };

  const [activeTab, setActiveTab] = useState('episodes');
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="min-h-screen pb-10 bg-[#0f0f0f]">
      {/* Hero Banner */}
      <div className="relative h-[400px] md:h-[500px] w-full">
        <img 
          src={anime.banner} 
          alt={anime.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />
        
        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 flex flex-col md:flex-row gap-6 items-end md:items-end">
          <img 
            src={anime.poster} 
            alt={anime.title} 
            className="w-24 md:w-32 lg:w-40 rounded-lg shadow-2xl border-2 border-gray-800 hidden md:block" 
          />
          <div className="flex-1 pb-4">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{anime.title}</h1>
            <div className="flex flex-wrap gap-3 text-sm text-gray-300 mb-4">
              <span className="flex items-center gap-1"><Calendar size={14} /> {anime.year}</span>
              <span className="flex items-center gap-1"><Star size={14} className="text-yellow-500" /> {anime.rating}</span>
              <span className="px-2 py-0.5 bg-green-600/20 text-green-400 rounded">{anime.status}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {anime.genres.map(g => (
                <span key={g} className="px-3 py-1 bg-gray-800 rounded-full text-xs font-medium border border-gray-700">{g}</span>
              ))}
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                <Play size={20} fill="currentColor" /> Watch Now
              </button>
              <button className="px-4 py-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                + My List
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Synopsis & Content */}
      <div className="px-4 md:px-12 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-[#1a1a1a] p-6 rounded-xl mb-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Info size={20} className="text-blue-500" /> Synopsis
            </h2>
            <p className="text-gray-300 leading-relaxed">{anime.synopsis}</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-gray-800 mb-6">
            <button 
              onClick={() => setActiveTab('episodes')}
              className={`pb-3 px-2 font-medium transition border-b-2 ${activeTab === 'episodes' ? 'border-blue-500 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
            >
              Episodes ({anime.episodes.length})
            </button>
            <button 
              onClick={() => setActiveTab('related')}
              className={`pb-3 px-2 font-medium transition border-b-2 ${activeTab === 'related' ? 'border-blue-500 text-white' : 'border-transparent text-gray-400 hover:text-white'}`}
            >
              Related
            </button>
          </div>

          {activeTab === 'episodes' && (
            <div className="space-y-4">
              {anime.episodes.map((ep) => (
                <div key={ep.number} className="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg hover:bg-[#252525] transition cursor-pointer group">
                  <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-xs font-mono text-gray-500">
                    EP {ep.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-200 group-hover:text-blue-400 transition">{ep.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{ep.duration} • {ep.releaseDate}</p>
                  </div>
                  <button className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition">
                    <Play size={14} fill="currentColor" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'related' && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Placeholder related anime */}
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="aspect-[2/3] bg-[#1a1a1a] rounded-lg animate-pulse" />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar (Desktop) */}
        <div className="hidden lg:block">
          <div className="bg-[#1a1a1a] p-6 rounded-xl sticky top-24">
            <h3 className="text-lg font-bold mb-4">You might also like</h3>
            <div className="space-y-4">
               {[1,2,3].map(i => (
                 <div key={i} className="flex gap-3">
                   <div className="w-12 h-16 bg-gray-800 rounded" />
                   <div className="flex-1">
                     <div className="h-3 w-24 bg-gray-800 rounded mb-2" />
                     <div className="h-2 w-16 bg-gray-800 rounded" />
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
