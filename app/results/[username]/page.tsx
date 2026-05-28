'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import TypingText from '@/components/TypingText';

interface RoastData {
  roast: string;
  tips: string[];
  profile: {
    login: string;
    name: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    avatar_url: string;
  };
}

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const username = params.username as string;
  const [data, setData] = useState<RoastData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRoast = async () => {
      try {
        const response = await fetch(`/api/roast?username=${username}`);
        if (!response.ok) {
          throw new Error('Failed to fetch roast');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoast();
  }, [username]);

  const handleRoastFriend = () => {
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black">
        <div className="text-[#00ff99] text-2xl animate-pulse">Analyzing GitHub profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black px-8">
        <div className="text-red-500 text-2xl mb-4">Error: {error}</div>
        <button
          onClick={handleRoastFriend}
          className="px-6 py-3 bg-transparent border-2 border-[#00ff99] text-[#00ff99] font-bold hover:bg-[#00ff99] hover:text-black transition-all shadow-[0_0_12px_#00ff99]"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-4 py-8">
      <main className="w-full max-w-3xl space-y-8">
        {/* Profile Header */}
        <div className="flex items-center gap-4 p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
          <img
            src={data.profile.avatar_url}
            alt={data.profile.login}
            className="w-20 h-20 rounded-full border-2 border-[#00ff99]"
          />
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-[#00ff99]">{data.profile.name || data.profile.login}</h2>
            <p className="text-[#00ffff] opacity-80">@{data.profile.login}</p>
            {data.profile.bio && <p className="text-sm text-[#00ff99] opacity-70 mt-2">{data.profile.bio}</p>}
            <div className="flex gap-4 mt-2 text-sm text-[#00ff99] opacity-60">
              <span>{data.profile.public_repos} repos</span>
              <span>{data.profile.followers} followers</span>
              <span>{data.profile.following} following</span>
            </div>
          </div>
        </div>

        {/* Roast Card */}
        <div className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
          <h3 className="text-2xl font-bold text-[#00ff99] mb-4 glitch">THE ROAST</h3>
          <div className="text-[#00ffff] text-lg leading-relaxed">
            <TypingText text={data.roast} />
          </div>
        </div>

        {/* Improvement Tips */}
        <div className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
          <h3 className="text-2xl font-bold text-[#00ff99] mb-4">IMPROVEMENT TIPS</h3>
          <ul className="space-y-3">
            {data.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 text-[#00ffff]">
                <span className="text-[#00ff99] font-bold">{index + 1}.</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Roast a Friend Button */}
        <button
          onClick={handleRoastFriend}
          className="w-full px-6 py-4 bg-transparent border-2 border-[#00ff99] text-[#00ff99] font-bold text-lg hover:bg-[#00ff99] hover:text-black transition-all shadow-[0_0_12px_#00ff99] hover:shadow-[0_0_24px_#00ff99]"
        >
          ROAST A FRIEND
        </button>
      </main>
    </div>
  );
}
