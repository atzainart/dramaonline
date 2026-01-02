'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useUserStore } from '@/store/useUserStore';
import Navbar from '@/components/Navbar';
import { useRouter } from 'next/navigation';
import DramaCard from '@/components/DramaCard';
import { Drama } from '@/types';
import Link from 'next/link';
import { Upload, User as UserIcon, Clock, Film } from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuthStore();
  const { favorites, history } = useUserStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!mounted || !user) return null;

  // Calculate stats
  const totalWatched = history.length;
  // Mock calculation for time (sum of durations or just count)
  // Since we only store last timestamp, we don't have total time accumulated.
  // We'll just show count.
  
  const historyDramas: Drama[] = history.map(h => ({
      bookId: h.bookId,
      bookName: h.bookName,
      cover: h.cover,
      chapterCount: 0,
      introduction: '',
  }));

  const favoriteDramas: Drama[] = favorites.map(f => ({
      bookId: f.bookId,
      bookName: f.bookName,
      cover: f.cover,
      score: f.score,
      chapterCount: 0,
      introduction: '',
  }));

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="pt-24 px-4 md:px-16 max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
           <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-red-600">
              <img src={user.avatar || 'https://github.com/shadcn.png'} alt={user.name} className="w-full h-full object-cover" />
           </div>
           <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
              <p className="text-gray-400 mb-4">{user.email}</p>
              
              <div className="flex gap-4 justify-center md:justify-start">
                 <div className="bg-[#181818] px-4 py-2 rounded flex items-center gap-2">
                    <Film className="text-red-500 w-5 h-5" />
                    <span>{totalWatched} Watched</span>
                 </div>
                 <div className="bg-[#181818] px-4 py-2 rounded flex items-center gap-2">
                    <Clock className="text-red-500 w-5 h-5" />
                    <span>{history.length} History</span>
                 </div>
              </div>

              {/* Admin Button Mock */}
              <div className="mt-4">
                 <Link href="/admin" className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded transition">
                    <Upload className="w-4 h-4" />
                    <span>Admin Upload Panel</span>
                 </Link>
              </div>
           </div>
        </div>

        {/* Favorites Section */}
        <div className="mb-12">
           <h2 className="text-2xl font-bold mb-6 border-l-4 border-red-600 pl-4">My List</h2>
           {favoriteDramas.length > 0 ? (
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {favoriteDramas.map(drama => (
                   <DramaCard key={drama.bookId} drama={drama} />
                ))}
             </div>
           ) : (
             <p className="text-gray-500">No favorites yet.</p>
           )}
        </div>

        {/* History Section */}
        <div className="mb-12">
           <h2 className="text-2xl font-bold mb-6 border-l-4 border-red-600 pl-4">Watch History</h2>
           {historyDramas.length > 0 ? (
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {historyDramas.map(drama => (
                   <DramaCard key={drama.bookId} drama={drama} />
                ))}
             </div>
           ) : (
             <p className="text-gray-500">No history yet.</p>
           )}
        </div>
      </div>
    </div>
  );
}
