'use client';

import { Drama } from '@/types';
import { Play, Info } from 'lucide-react';
import Link from 'next/link';

interface HeroProps {
  drama: Drama;
}

export default function Hero({ drama }: HeroProps) {
  if (!drama) return null;

  return (
    <div className="relative h-[56.25vw] max-h-[80vh] w-full">
      <div className="absolute top-0 left-0 w-full h-full">
        <img
          src={drama.coverWap}
          alt={drama.bookName}
          className="w-full h-full object-cover brightness-[60%]"
        />
        <div className="absolute bottom-0 w-full h-[40%] bg-gradient-to-t from-[#141414] to-transparent"></div>
      </div>

      <div className="absolute top-[30%] md:top-[40%] left-4 md:left-16 w-[90%] md:w-[40%] flex flex-col gap-4">
        <h1 className="text-white text-2xl md:text-5xl lg:text-6xl font-bold drop-shadow-xl">
          {drama.bookName}
        </h1>
        <p className="text-white text-[10px] md:text-lg drop-shadow-md line-clamp-3">
          {drama.introduction}
        </p>
        <div className="flex flex-row items-center gap-3 mt-4">
          <Link 
            href={`/drama/${drama.bookId}`}
            className="bg-white text-black px-4 md:px-8 py-2 md:py-3 rounded flex flex-row items-center gap-2 hover:bg-opacity-80 transition font-semibold"
          >
            <Play className="w-4 h-4 md:w-6 md:h-6 fill-black" />
            Play
          </Link>
          <button className="bg-gray-500/70 text-white px-4 md:px-8 py-2 md:py-3 rounded flex flex-row items-center gap-2 hover:bg-opacity-50 transition font-semibold">
            <Info className="w-4 h-4 md:w-6 md:h-6" />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}
