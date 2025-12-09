import { Twitter, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface WordDefinition {
  word: string;
  definition: string;
  example: string;
  author: string;
}

function Home() {
  const [copied, setCopied] = useState(false);
  const contractAddress = "8nT5PU4XSuQZs3Z8CB9WN83EBSsvTN7d7Biw8qPnpump";

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const definitions: WordDefinition[] = [
    {
      word: "Kirkmaxxing",
      definition: "The act of achieving maximum Kirk energy; operating at peak performance while maintaining absolute composure under pressure.",
      example: "Bro was kirkmaxxing during that presentation, didn't even break a sweat.",
      author: "jiksol"
    },
    {
      word: "Kirk Mode",
      definition: "A state of intense focus and determination where nothing can distract you from your goals.",
      example: "I entered Kirk Mode and finished the entire project in one night.",
      author: "Saiyan"
    },
    {
      word: "To Kirk Out",
      definition: "To spontaneously make an incredibly bold or impressive decision that pays off spectacularly.",
      example: "He totally kirked out when he bet it all on that trade and won big.",
      author: "Chrs"
    },
    {
      word: "Kirk Check",
      definition: "A reality check delivered with such precision and truth that it leaves no room for debate.",
      example: "She gave him a kirk check when he said he'd be a millionaire by next week.",
      author: "Rusty"
    },
    {
      word: "Kirkless",
      definition: "Lacking the courage, conviction, or charisma to make things happen; the opposite of kirk energy.",
      example: "His approach was completely kirkless, no wonder he didn't get the job.",
      author: "Niczzy"
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-cover bg-center relative"
        style={{ backgroundImage: 'url(/kirk_bgg.jpeg)' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="text-center max-w-5xl mx-auto relative z-10">
          <h1 className="text-7xl md:text-9xl font-black mb-12 uppercase tracking-tight leading-none drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            <span className="text-white">welcome to the </span>
            <span
              className="bg-gradient-to-r from-red-600 via-white to-blue-600 bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(to right, #B22234 0%, #B22234 33%, #FFFFFF 33%, #FFFFFF 66%, #3C3B6E 66%, #3C3B6E 100%)'
              }}
            >
              kirk
            </span>
            <span className="text-white">tionairy</span>
          </h1>

          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <a
                href="https://pump.fun/coin/8nT5PU4XSuQZs3Z8CB9WN83EBSsvTN7d7Biw8qPnpump"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent hover:bg-white/10 text-white px-8 rounded font-semibold transition-all border-2 border-white shadow-md h-[56px] flex items-center justify-center"
              >
                Get $Kirk
              </a>

              <button
                onClick={handleCopy}
                className="bg-transparent hover:bg-white/10 text-white px-6 rounded font-mono text-sm transition-all inline-flex items-center gap-3 border-2 border-white shadow-md min-w-[300px] sm:min-w-[400px] h-[56px]"
              >
                <span className="flex-1 text-left">CA: {contractAddress}</span>
                {copied ? (
                  <Check size={18} className="flex-shrink-0" />
                ) : (
                  <Copy size={18} className="flex-shrink-0" />
                )}
              </button>
            </div>

            <a
              href="https://x.com/i/communities/1998123639510819158"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-200 text-black px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg"
            >
              <Twitter size={20} />
              Follow on X
            </a>
          </div>

          <div className="mt-12 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </div>

      <div className="relative py-24 px-4 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 3px)',
            backgroundSize: '100% 50px'
          }}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
              The Kirktionairy
            </h2>
            <div className="w-24 h-1 bg-white mx-auto"></div>
          </div>

          <div className="grid gap-8 md:gap-12">
            {definitions.map((def, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute -left-4 top-0 text-8xl font-black text-white/5 select-none">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="relative bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-2xl p-8 md:p-10 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
                  <div className="flex items-start gap-6">
                    <div className="hidden md:block text-6xl font-black text-white/10 select-none min-w-[80px]">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                          {def.word}
                        </h3>
                        <div className="hidden sm:block text-white/20 text-5xl font-serif">"</div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <p className="text-xl text-gray-300 leading-relaxed">
                            {def.definition}
                          </p>
                        </div>

                        <div className="relative pl-6 border-l-2 border-white/20">
                          <div className="absolute -left-2 top-0 w-4 h-4 bg-white rounded-full"></div>
                          <p className="text-lg text-gray-400 italic leading-relaxed">
                            "{def.example}"
                          </p>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                          <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {def.author.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Submitted by</p>
                            <p className="text-base text-white font-semibold">{def.author}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 pb-24">
            <Link
              to="/submissions"
              className="inline-block bg-white hover:bg-gray-200 text-black px-12 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg uppercase tracking-wide"
            >
              Submit Your Word
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
