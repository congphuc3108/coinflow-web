import React from "react";

export default function CoinflowLanding() {
  const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS || "0xYourContractAddressHere";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-slate-100 font-sans">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-xl font-bold">BCB</div>
          <div>
            <h1 className="text-xl font-semibold">Baby Cool Boy</h1>
            <p className="text-sm text-slate-300">Meme token • Community-first • Play & Earn</p>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          <a href="#about" className="text-sm hover:underline">About</a>
          <a href="#tokenomics" className="text-sm hover:underline">Tokenomics</a>
          <a href="#roadmap" className="text-sm hover:underline">Roadmap</a>
          <a href="#community" className="text-sm hover:underline">Community</a>
          <a href="#" className="ml-2 inline-flex items-center gap-2 px-3 py-2 bg-emerald-500 text-slate-900 rounded-md text-sm font-semibold shadow-sm hover:brightness-95">Add to MetaMask</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Welcome to <span className="text-emerald-400">Baby Cool Boy</span></h2>
            <p className="mt-4 text-slate-300">A fun community-driven meme token. Play simple mini-games, win rewards, and join a friendly, active community. We focus on transparency, simplicity, and having fun.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#buy" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-slate-900 rounded-md font-medium">Buy on DEX</a>
              <a href="#whitepaper" className="inline-flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-md text-sm text-slate-200 hover:bg-white/5">Read Whitepaper</a>
              <button onClick={() => navigator.clipboard && navigator.clipboard.writeText(contractAddress)} className="inline-flex items-center gap-2 px-3 py-2 bg-slate-700 rounded-md text-sm">Copy Contract</button>
            </div>
            <div className="mt-6 text-slate-400 text-sm">
              <div>Contract: <span className="font-mono text-slate-200">{contractAddress}</span></div>
              <div className="mt-2">Network: <strong>BNB Smart Chain (BEP-20)</strong></div>
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 flex flex-col gap-4">
            <div className="h-44 rounded-lg bg-gradient-to-r from-emerald-600/30 to-emerald-300/10 flex items-center justify-center text-2xl font-bold">Game Preview</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white/3 rounded">Mini-game: Clicker</div>
              <div className="p-3 bg-white/3 rounded">Mini-game: Runner</div>
            </div>
            <div className="mt-2 text-sm text-slate-300">Want the game integrated? We can ship a small WebGL/Unity mini-game and embed it here — let us know.</div>
          </div>
        </section>

        <section id="tokenomics" className="mt-12 bg-white/5 rounded-2xl p-6">
          <h3 className="text-2xl font-semibold">Tokenomics</h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white/3 rounded">
              <h4 className="font-semibold">Total Supply</h4>
              <p className="mt-2 font-mono">1,000,000,000 BCB</p>
            </div>
            <div className="p-4 bg-white/3 rounded">
              <h4 className="font-semibold">Liquidity</h4>
              <p className="mt-2">50% locked to DEX</p>
            </div>
            <div className="p-4 bg-white/3 rounded">
              <h4 className="font-semibold">Treasury</h4>
              <p className="mt-2">10% team & development (vested)</p>
            </div>
          </div>
        </section>

        <section id="roadmap" className="mt-8 p-6 rounded-2xl bg-white/3">
          <h3 className="text-2xl font-semibold">Roadmap</h3>
          <ul className="mt-4 space-y-3 text-slate-200">
            <li>• Launch token & liquidity</li>
            <li>• Community airdrop</li>
            <li>• Mini-game alpha (web)</li>
            <li>• CEX listing outreach</li>
          </ul>
        </section>

        <section id="community" className="mt-8 p-6 rounded-2xl bg-white/5">
          <h3 className="text-2xl font-semibold">Join the community</h3>
          <p className="mt-2 text-slate-300">Follow and chat with us — we post announcements, airdrops, and livestream dates there.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="https://t.me/yourtelegram" target="_blank" rel="noreferrer" className="px-4 py-2 bg-sky-600 rounded">Telegram</a>
            <a href="https://twitter.com/yourtwitter" target="_blank" rel="noreferrer" className="px-4 py-2 bg-blue-600 rounded">Twitter</a>
            <a href="https://youtube.com/yourchannel" target="_blank" rel="noreferrer" className="px-4 py-2 bg-red-600 rounded">YouTube</a>
          </div>
        </section>

        <section id="whitepaper" className="mt-8 p-6 rounded-2xl bg-white/5 flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
            <h3 className="text-2xl font-semibold">Whitepaper (short)</h3>
            <p className="mt-3 text-slate-300">Baby Cool Boy is a community-first meme token that pairs simple on-boardable mini-games with token rewards. We prioritize fairness, transparency, and fun.</p>
            <ul className="mt-3 text-slate-200 list-disc list-inside">
              <li>Play & Earn mini-games</li>
              <li>Transparent tokenomics</li>
              <li>Community governance (future)</li>
            </ul>
          </div>
          <div className="w-48">
            <a href="/baby-cool-boy-whitepaper.pdf" className="block px-4 py-3 bg-emerald-500 rounded text-slate-900 text-center">Download PDF</a>
          </div>
        </section>

        <footer className="mt-12 py-8 text-center text-slate-400">
          <div className="max-w-2xl mx-auto">© {new Date().getFullYear()} Baby Cool Boy • Built with ❤️</div>
          <div className="mt-3 text-sm">Not financial advice. DYOR.</div>
        </footer>
      </main>
    </div>
  );
}
