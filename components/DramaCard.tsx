'use client';

import { Drama } from '@/types';
import Link from 'next/link';
import { Play, Plus, Check } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';

interface DramaCardProps {
  drama: Drama;
}

export default function DramaCard({ drama }: DramaCardProps) {
  const { favorites, addToFavorites, removeFromFavorites } = useUserStore();
  const isFavorite = favorites.some((f) => f.bookId === drama.bookId);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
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

  const coverImage = drama.coverWap || drama.cover;

  return (
    <div className="group bg-[#141414] w-[160px] md:w-[200px] flex-shrink-0 relative hover:z-20 hover:scale-110 transition duration-200 delay-100 cursor-pointer">
      <Link href={`/drama/${drama.bookId}`}>
        <div className="relative aspect-[2/3] w-full rounded-md overflow-hidden">
            <img
            src={coverImage}
            alt={drama.bookName}
            className="object-cover w-full h-full rounded-md group-hover:opacity-90 sm:group-hover:opacity-0 delay-100 transition"
            loading="lazy"
            />
            <div className="opacity-0 absolute top-0 transition duration-200 delay-100 w-full h-full sm:group-hover:opacity-100 z-10 bg-[#141414] rounded-md shadow-xl p-2 flex flex-col justify-between border border-gray-800">
                <div className="h-[50%] overflow-hidden rounded-t-md relative">
                    <img src={coverImage} alt={drama.bookName} className="object-cover w-full h-full" />
                    <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-[#141414] to-transparent"></div>
                </div>
                <div className="flex flex-col gap-2 p-2">
                    <div className="flex flex-row items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition">
                            <Play className="text-black w-4 h-4 fill-black" />
                        </div>
                        <div 
                            className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition"
                            onClick={toggleFavorite}
                        >
                            {isFavorite ? <Check className="text-white w-4 h-4" /> : <Plus className="text-white w-4 h-4" />}
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-green-400 font-semibold text-xs">New</p>
                        <p className="text-white text-xs font-bold truncate">{drama.bookName}</p>
                        <div className="flex flex-row items-center gap-2 text-[10px] text-gray-400">
                            <span>{drama.chapterCount} Eps</span>
                            {drama.tags && <span className="truncate max-w-[80px]">{drama.tags[0]}</span>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </Link>
    </div>
  );
}
