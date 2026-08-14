'use client';
import { useState } from 'react';
import { Play, Star, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';

export default function AnimePage() {
  const [activeGenre, setActiveGenre] = useState('All');
  
  // Mock Data - Replace with your API call later
  const allAnime = [
    { id: 1, title: "Solo Leveling", image: "https://image.tmdb.org/t/p/w500/5gMKpW9gNcWjP8c9b5j2k.jpg", genres: ["Action", "Fantasy"], rating: 9.8, status: "Ongoing" },
    { id: 2, title: "Jujutsu Kaisen", image: "https://image.tmdb.org/t/p/w500/1q3L5W5b7d0b.jpg", genres: ["Action", "Supernatural"], rating: 9.5, status: "Completed" },
    { id: 3, title: "One Piece", image: "https://image.tmdb.org/t/p/w500/1q3L5W5b7d0b.jpg", genres: ["Adventure", "Action"], rating: 9.9, status: "Ongoing" },
    { id: 4, title: "Chainsaw Man", image: "https://image.tmdb.org/t/p/w500/1q3L5W5b7d0b.jpg", genres: ["Action", "Horror"], rating: 9.4, status: "Completed" },
    { id: 5, title: "Spy x Family", image: "https://image.tmdb.org/t/p/w500/1q3L5W5b7d0b.jpg", genres: ["Comedy", "Action"], rating: 9.2, status: "Ongoing" },
    { id: 6, title: "Attack on Titan", image: "https://image.tmdb.org/t/p/w500/1q3L5W5b7d0b.jpg", genres: ["Action", "Drama"], rating: 9.8, status: "Completed" },
  ];

  const genres = ['All', ...Array.from(new Set(allAnime.flatMap(a => a.genres)))];

  const filteredAnime = activeGenre === 'All' 
    ? allAnime 
    : allAnime.filter(a => a.genres.includes(activeGenre));

  return (
    <div className="min-h-screen pb-10">
      {/* Hero Section */}
      <div className="relative w-full h-[500px] overflow-hidden group">
        <img 
          src="https://image.tmdb.org/t/p/original/r2J52ZetnYpVH2ibI70kFJlX8gT.jpg" 
          alt="Hero" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full md:w-2/3 z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-2 text-white drop-shadow-lg">Solo Leveling</h1>
          <p className="text-gray-300 mb-4 line-clamp-2">After being deemed the weakest hunter, Sung Jin-Woo gains a unique power that allows him to level up without limit.</p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
              <Play size={20} fill="currentColor" /> Watch Now
            </button>
            <button className="flex items-center gap-2 bg-gray-800/80 backdrop-blur px-6 py-3 rounded-full font-semibold hover:bg-gray-700 transition">
              <Star size={20} className="text-yellow-500" /> My List
            </button>
          </div>
        </div>
      </div>

      {/* Genre Filter Bar */}
      <div className="px-4 md:px-12 mt-6">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeGenre === genre 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-[#1a1a1a] text-gray-400 hover:bg-gray-800'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Anime Grid */}
      <div className="px-4 md:px-12 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold border-l-4 border-blue-600 pl-3">Latest Updates</h2>
          <Link href="#" className="text-sm text-blue-500 hover:underline">View All</Link>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredAnime.map((anime) => (
            <Link key={anime.id} href={`/anime/${anime.id}`} className="group relative aspect-[2/3] rounded-xl overflow-hidden bg-[#1a1a1a] cursor-pointer">
              <img 
                src={anime.image} 
                alt={anime.title} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-50 group-hover:scale-100">
                  <Play size={48} className="text-white drop-shadow-lg" fill="currentColor" />
                </div>
              </div>

              {/* Rating Badge */}
              <div className="absolute top-2 right-2 bg-black/80 px-1.5 py-0.5 rounded flex items-center gap-1 text-xs font-bold">
                <Star size={12} className="text-yellow-500 fill-yellow-500" /> {anime.rating}
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/90 to-transparent">
                <h3 className="text-sm font-semibold truncate">{anime.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
