import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-4 py-8">
      <main className="w-full max-w-3xl space-y-8">
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#00ff99] glitch">Privacy Policy</h1>
          <p className="text-[#00ffff] opacity-80">Last updated: May 28, 2026</p>
        </div>

        <div className="space-y-6">
          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Overview</h2>
            <div className="text-[#00ffff] space-y-2">
              <p>GitRoast is a free tool that analyzes public GitHub profiles and generates AI-powered feedback. I am committed to being transparent about how the app works and what data is involved.</p>
            </div>
          </section>

          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Data I Access</h2>
            <div className="text-[#00ffff] space-y-2">
              <p>GitRoast fetches publicly available information from the GitHub REST API, including your username, bio, repository names, languages, and activity. This is the same information anyone can view by visiting your GitHub profile directly.</p>
            </div>
          </section>

          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Data I Do Not Collect</h2>
            <div className="text-[#00ffff] space-y-2">
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>I do not store any GitHub data on my servers</li>
                <li>I do not collect your name, email address, or any personal information</li>
                <li>I do not use cookies or track your usage</li>
                <li>I do not require you to create an account</li>
              </ul>
            </div>
          </section>

          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Third-Party Services</h2>
            <div className="text-[#00ffff] space-y-2">
              <p>GitRoast uses the Groq API to generate roast and feedback content. The GitHub username and associated public profile data you submit is sent to Groq for processing. Please refer to Groq's privacy policy for information on how they handle data.</p>
            </div>
          </section>

          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Children's Privacy</h2>
            <div className="text-[#00ffff] space-y-2">
              <p>GitRoast is not directed at children under the age of 13 and I do not knowingly collect any information from children.</p>
            </div>
          </section>

          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Changes to This Policy</h2>
            <div className="text-[#00ffff] space-y-2">
              <p>I may update this privacy policy from time to time. Any changes will be reflected on this page with an updated date.</p>
            </div>
          </section>

          <section className="p-6 border-2 border-[#00ff99] shadow-[0_0_12px_#00ff99] bg-black">
            <h2 className="text-2xl font-bold text-[#00ff99] mb-4">Contact</h2>
            <div className="text-[#00ffff] space-y-2">
              <p>If you have any questions about this privacy policy, you can reach me at info@tawakalstudio.com.</p>
            </div>
          </section>
        </div>

        <div className="text-center pt-8">
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-transparent border-2 border-[#00ff99] text-[#00ff99] font-bold hover:bg-[#00ff99] hover:text-black transition-all shadow-[0_0_12px_#00ff99]"
          >
            Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
