import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  created_at: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  size: number;
}

async function fetchGitHubData(username: string) {
  const profileResponse = await fetch(`https://api.github.com/users/${username}`, {
    headers: {
      Accept: 'application/vnd.github.v3+json',
    },
  });

  if (!profileResponse.ok) {
    throw new Error('GitHub user not found');
  }

  const profile: GitHubProfile = await profileResponse.json();

  const reposResponse = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
    {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    }
  );

  const repos: GitHubRepo[] = reposResponse.ok ? await reposResponse.json() : [];

  const languages = repos.reduce((acc: Record<string, number>, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  return {
    profile,
    repos,
    stats: {
      totalRepos: repos.length,
      languages,
      totalStars,
      totalForks,
      accountAge: Math.floor((Date.now() - new Date(profile.created_at).getTime()) / (1000 * 60 * 60 * 24)),
    },
  };
}

async function generateRoast(githubData: any) {
  const { profile, repos, stats } = githubData;

  const prompt = `You are a witty, sarcastic GitHub profile roaster. Analyze this GitHub profile and provide a hilarious but constructive roast.

GitHub User: ${profile.login}
Name: ${profile.name || 'Not provided'}
Bio: ${profile.bio || 'No bio'}
Followers: ${profile.followers}
Following: ${profile.following}
Public Repos: ${profile.public_repos}
Account Age: ${stats.accountAge} days
Total Stars: ${stats.totalStars}
Total Forks: ${stats.totalForks}
Languages: ${Object.entries(stats.languages).map(([lang, count]) => `${lang}: ${count}`).join(', ')}

Recent Repos:
${repos.slice(0, 5).map((repo: any) => `- ${repo.name} (${repo.language || 'No language'}, ${repo.stargazers_count} stars)`).join('\n')}

Provide your response in this exact JSON format:
{
  "roast": "Your hilarious roast here (2-3 sentences, be witty but not mean)",
  "tips": [
    "Specific improvement tip 1",
    "Specific improvement tip 2",
    "Specific improvement tip 3"
  ]
}

Make the roast funny but constructive. Focus on their coding patterns, repository quality, bio, or engagement level. The tips should be genuinely helpful for improving their GitHub presence and professional reputation. Ensure all spelling and grammar are perfect.`;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: 'You are a witty GitHub profile roaster. Always respond with valid JSON.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    model: 'llama-3.3-70b-versatile',
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const content = completion.choices[0]?.message?.content || '{}';
  return JSON.parse(content);
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const username = searchParams.get('username');

    if (!username) {
      return NextResponse.json({ error: 'Username is required' }, { status: 400 });
    }

    const githubData = await fetchGitHubData(username);
    const roastResult = await generateRoast(githubData);

    return NextResponse.json({
      roast: roastResult.roast,
      tips: roastResult.tips,
      profile: githubData.profile,
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to roast profile' },
      { status: 500 }
    );
  }
}
