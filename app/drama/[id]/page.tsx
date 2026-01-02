'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { dramaService } from '@/lib/api';
import { Drama, Episode } from '@/types';
import { Play, Star, ChevronLeft, ChevronRight, List } from 'lucide-react';
import useUserStore from '@/store/useUserStore';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function DramaDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [drama, setDrama] = useState<Drama | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState(true);
  const [videoSrc, setVideoSrc] = useState<string>('');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const { addToHistory, addToFavorites, removeFromFavorites, favorites } = useUserStore();

  const isFavorite = favorites.some((fav) => fav.bookId === id);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [dramaData, episodesData] = await Promise.all([
          dramaService.getDetail(id),
          dramaService.getEpisodes(id)
        ]);
        
        setDrama(dramaData);
        
        // Handle episodes data structure (sometimes APIs wrap arrays)
        const episodeList = Array.isArray(episodesData) ? episodesData : (episodesData as any).data || [];
        setEpisodes(episodeList);
        
        if (episodeList.length > 0) {
          // Check if user has history
          const userStore = useUserStore.getState();
          const historyItem = userStore.history.find(h => h.bookId === id);
          
          if (historyItem) {
            const lastEp = episodeList.find(e => e.chapterId === historyItem.chapterId);
            if (lastEp) {
              setCurrentEpisode(lastEp);
              // We'll set the time after video loads
            } else {
              setCurrentEpisode(episodeList[0]);
            }
          } else {
            setCurrentEpisode(episodeList[0]);
          }
        }
      } catch (error) {
        console.error('Error fetching drama details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  useEffect(() => {
    if (currentEpisode) {
      // Construct video URL
      // Assuming cdnList has items, and we pick the best quality or default
      if (currentEpisode.cdnList && currentEpisode.cdnList.length > 0) {
        const cdn = currentEpisode.cdnList[0];
        const videoPath = cdn.videoPathList.find(v => v.isDefault) || cdn.videoPathList[0];
        
        if (videoPath?.videoPath) {
          const path = videoPath.videoPath;
          if (path.startsWith('http')) {
            setVideoSrc(path);
          } else {
             setVideoSrc(`${cdn.cdnDomain}${path}`);
          }
        }
      }
      
      // Update history when episode changes
      if (drama) {
         addToHistory({
            bookId: drama.bookId,
            bookName: drama.bookName,
            cover: drama.cover || drama.coverWap || '',
            chapterId: currentEpisode.chapterId,
            chapterName: currentEpisode.chapterName,
            timestamp: 0, // Reset timestamp for new episode unless we are resuming
            duration: 0
         });
      }
    }
  }, [currentEpisode, drama, addToHistory]);

  const handleTimeUpdate = () => {
    if (videoRef.current && drama && currentEpisode) {
      const currentTime = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      
      // Throttle updates ideally, but for now simple
      if (currentTime > 5) { // Only save after 5 seconds
        addToHistory({
            bookId: drama.bookId,
            bookName: drama.bookName,
            cover: drama.cover || drama.coverWap || '',
            chapterId: currentEpisode.chapterId,
            chapterName: currentEpisode.chapterName,
            timestamp: currentTime,
            duration: duration
         });
      }
    }
  };

  const handleEnded = () => {
    // Autoplay next episode
    const currentIndex = episodes.findIndex(e => e.chapterId === currentEpisode?.chapterId);
    if (currentIndex >= 0 && currentIndex < episodes.length - 1) {
      setCurrentEpisode(episodes[currentIndex + 1]);
    }
  };

  const toggleFavorite = () => {
    if (!drama) return;
    if (isFavorite) {
      removeFromFavorites(drama.bookId);
    } else {
      addToFavorites({
        bookId: drama.bookId,
        bookName: drama.bookName,
        cover: drama.cover || drama.coverWap || '',
        score: drama.score || 0
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!drama) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Drama not found</h1>
          <Link href="/" className="text-primary hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Player Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-xl border border-gray-800">
              {videoSrc ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleEnded}
                  poster={drama.cover || drama.coverWap}
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">Video source not available</p>
                </div>
              )}
            </div>
            
            <div className="mt-4">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{drama.bookName}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-green-500 font-semibold">{drama.score ? `${drama.score} Match` : 'New'}</span>
                <span className="text-gray-400">{drama.chapterCount} Episodes</span>
                <button 
                  onClick={toggleFavorite}
                  className="flex items-center space-x-2 text-gray-300 hover:text-white transition"
                >
                  <Star className={`w-6 h-6 ${isFavorite ? 'fill-primary text-primary' : ''}`} />
                  <span>{isFavorite ? 'Remove from List' : 'Add to List'}</span>
                </button>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                {drama.introduction}
              </p>
              
              {drama.tagV3s && (
                <div className="flex flex-wrap gap-2">
                  {drama.tagV3s.map(tag => (
                    <span key={tag.tagId} className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">
                      {tag.tagName}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Episodes List */}
          <div className="lg:col-span-1">
            <div className="bg-[#181818] rounded-lg p-4 h-[600px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center">
                  <List className="w-5 h-5 mr-2" /> Episodes
                </h2>
                <span className="text-sm text-gray-400">{episodes.length} Total</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-2">
                {episodes.map((ep) => (
                  <button
                    key={ep.chapterId}
                    onClick={() => setCurrentEpisode(ep)}
                    className={`w-full text-left p-3 rounded transition flex items-center group ${
                      currentEpisode?.chapterId === ep.chapterId 
                        ? 'bg-primary text-white' 
                        : 'bg-[#2a2a2a] hover:bg-[#333]'
                    }`}
                  >
                    <div className="mr-3 flex-shrink-0">
                      <Play className={`w-4 h-4 ${currentEpisode?.chapterId === ep.chapterId ? 'fill-white' : 'fill-gray-400 group-hover:fill-white'}`} />
                    </div>
                    <div>
                      <div className="text-sm font-medium line-clamp-1">Episode {ep.chapterIndex}</div>
                      <div className={`text-xs ${currentEpisode?.chapterId === ep.chapterId ? 'text-gray-200' : 'text-gray-400'}`}>
                        {ep.chapterName}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
