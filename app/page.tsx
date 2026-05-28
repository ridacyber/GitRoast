'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setIsLoading(true);
      router.push(`/results/${username.trim()}`);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-black">
      <main className="flex flex-col items-center justify-center gap-12 px-8 py-16 w-full max-w-2xl">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-[#00ff99] glitch">
            GitRoast
          </h1>
          <p className="text-lg md:text-xl text-[#00ffff] opacity-80">
            AI-Powered GitHub Profile Roaster
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm text-[#00ff99] opacity-70">
              Enter GitHub Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g., octocat"
              className="w-full px-4 py-3 bg-black border-2 border-[#00ff99] text-[#00ff99] placeholder-[#00ff99] placeholder-opacity-30 focus:outline-none focus:shadow-[0_0_12px_#00ff99] transition-all"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !username.trim()}
            className="w-full px-6 py-3 bg-transparent border-2 border-[#00ff99] text-[#00ff99] font-bold hover:bg-[#00ff99] hover:text-black disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_12px_#00ff99] hover:shadow-[0_0_24px_#00ff99]"
          >
            {isLoading ? 'ROASTING...' : 'ROAST ME'}
          </button>
        </form>

        <div className="text-center text-sm text-[#00ff99] opacity-50">
          <p>Powered by Groq AI & GitHub API</p>
        </div>
      </main>

      <footer className="text-center text-sm text-[#00ff99] opacity-50 pb-4">
        <Link href="/privacy" className="hover:opacity-80 transition-opacity">
          Privacy Policy
        </Link>
      </footer>
    </div>
  );
}
