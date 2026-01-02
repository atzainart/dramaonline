import DramaList from '@/components/DramaList';
import ContinueWatchingList from '@/components/ContinueWatchingList';
import Hero from '@/components/Hero';
import { dramaService } from '@/lib/api';

export default async function Home() {
  let latestDramas = [];
  let trendingDramas = [];
  let koreanDramas = [];
  let chineseDramas = [];
  let indonesianDramas = [];

  try {
    // Parallel fetching for performance
    const [latest, trending, korea, china, indo] = await Promise.allSettled([
      dramaService.getLatest(),
      dramaService.getTrending(),
      dramaService.search('korea'),
      dramaService.search('china'),
      dramaService.search('indonesia')
    ]);

    if (latest.status === 'fulfilled') latestDramas = latest.value;
    if (trending.status === 'fulfilled') trendingDramas = trending.value;
    if (korea.status === 'fulfilled') koreanDramas = korea.value;
    if (china.status === 'fulfilled') chineseDramas = china.value;
    if (indo.status === 'fulfilled') indonesianDramas = indo.value;

  } catch (error) {
    console.error('Failed to fetch data', error);
  }

  // Fallback hero if trending is empty
  const heroDrama = trendingDramas[0] || latestDramas[0];

  return (
    <main className="relative min-h-screen pb-20">
      {heroDrama && <Hero drama={heroDrama} />}
      
      <div className="relative z-10 -mt-20 md:-mt-32 space-y-8">
        <ContinueWatchingList />
        <DramaList title="Trending Now" dramas={trendingDramas} />
        <DramaList title="New Releases" dramas={latestDramas} />
        <DramaList title="Indonesian Dramas" dramas={indonesianDramas} />
        <DramaList title="Korean Dramas" dramas={koreanDramas} />
        <DramaList title="Chinese Dramas" dramas={chineseDramas} />
      </div>
    </main>
  );
}
