'use client';

import { useUserStore } from '@/store/useUserStore';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ContinueWatchingList() {
  // Hydration fix
  const [mounted, setMounted] = useState(false);
  const history = useUserStore((state) => state.history);

  useEffect(() => {
    setMounted(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) return null;
  
  const watching = history.slice(0, 10); // Show last 10

  if (watching.length === 0) return null;

  return (
    <div className="px-4 md:px-16 my-8 space-y-4">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-4">Continue Watching</h2>
      <div className="flex flex-row overflow-x-scroll scrollbar-hide gap-4 pb-4">
        {watching.map((item) => (
          <div key={item.bookId} className="group w-[160px] md:w-[200px] flex-shrink-0 relative cursor-pointer hover:scale-105 transition duration-200">
            <Link href={`/drama/${item.bookId}`}>
                <div className="relative aspect-[2/3] w-full rounded-md overflow-hidden bg-gray-800">
                   <img src={item.cover} alt={item.bookName} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/50 transition">
                      <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                        <Play className="fill-white text-white ml-1" size={24} />
                      </div>
                   </div>
                   
                   {/* Progress Bar */}
                   {item.duration > 0 && (
                     <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-600">
                        <div 
                          className="h-full bg-red-600" 
                          style={{ width: `${Math.min((item.timestamp / item.duration) * 100, 100)}%` }}
                        ></div>
                     </div>
                   )}
                </div>
                <div className="mt-2 px-1">
                    <h3 className="text-sm font-bold text-white truncate">{item.bookName}</h3>
                    <p className="text-xs text-gray-400 truncate">{item.chapterName}</p>
                </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
