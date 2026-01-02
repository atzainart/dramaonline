'use client';

import { Drama } from '@/types';
import DramaCard from './DramaCard';

interface DramaListProps {
  title: string;
  dramas: Drama[];
}

export default function DramaList({ title, dramas }: DramaListProps) {
  if (!dramas || dramas.length === 0) return null;

  return (
    <div className="px-4 md:px-16 my-8 space-y-4">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-4">{title}</h2>
      <div className="group relative">
        <div className="flex flex-row overflow-x-scroll scrollbar-hide gap-4 pb-4">
          {dramas.map((drama) => (
            <DramaCard key={drama.bookId} drama={drama} />
          ))}
        </div>
      </div>
    </div>
  );
}
