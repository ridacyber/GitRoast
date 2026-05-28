# GitRoast - GitHub Profile Roaster

An AI-powered GitHub profile roaster with a cyber aesthetic. Enter any GitHub username and get a witty roast along with actionable improvement tips.

## Features

- **AI-Powered Roasts**: Uses Groq API to generate hilarious but constructive roasts
- **GitHub Integration**: Fetches real data from GitHub API including repos, stars, languages, and more
- **Cyber Aesthetic**: Neon green/cyan theme with scanlines, glitch effects, and terminal-style animations
- **Typing Animation**: Roast streams in character by character for that authentic terminal feel
- **Improvement Tips**: Get 3 actionable tips to improve your GitHub presence

## Tech Stack

- **Next.js 16** - React framework
- **Groq API** - AI for generating roasts
- **GitHub REST API** - Fetching profile data
- **Tailwind CSS** - Styling
- **JetBrains Mono** - Monospace font

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Groq API key (get one free at [console.groq.com](https://console.groq.com))

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory and add your Groq API key:
```
GROQ_API_KEY=your_actual_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

1. User enters a GitHub username
2. App fetches profile data from GitHub API (repos, stars, languages, bio, etc.)
3. Data is sent to Groq API with a prompt to generate a witty roast + 3 improvement tips
4. Results are displayed with cyber aesthetic effects and typing animation

## Deployment

Deploy on Vercel:

1. Import your repository on Vercel
2. Add `GROQ_API_KEY` as an environment variable in Vercel settings
3. Deploy

## Security

- API keys are stored in environment variables and never committed to the repository
- `.env.local` is included in `.gitignore` to prevent accidental exposure
- All API calls are made server-side through Next.js API routes
