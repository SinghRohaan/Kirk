import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';

function Submissions() {
  const [formData, setFormData] = useState({
    name: '',
    word: '',
    definition: '',
    example: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', word: '', definition: '', example: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="relative py-20 px-4 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 3px)',
            backgroundSize: '100% 50px'
          }}></div>
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Kirktionairy</span>
          </Link>

          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase tracking-tight">
              Submit Your Word
            </h1>
            <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Got a Kirk-inspired term? Share it with the community and become part of the Kirktionairy!
            </p>
          </div>

          {submitted ? (
            <div className="bg-gradient-to-br from-green-900/50 to-green-950/50 rounded-2xl p-12 border border-green-500/30 text-center">
              <CheckCircle size={64} className="text-green-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-4">Submission Received!</h2>
              <p className="text-lg text-gray-300 mb-2">
                Thank you for contributing to the Kirktionairy!
              </p>
              <p className="text-gray-400">
                Your word "{formData.word}" has been submitted and will be reviewed soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl">
              <div className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-white font-bold text-lg mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-black/50 border-2 border-white/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-white/60 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label htmlFor="word" className="block text-white font-bold text-lg mb-3">
                    Kirk Word
                  </label>
                  <input
                    type="text"
                    id="word"
                    name="word"
                    value={formData.word}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Kirkmaxxing"
                    className="w-full bg-black/50 border-2 border-white/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-white/60 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label htmlFor="definition" className="block text-white font-bold text-lg mb-3">
                    Definition
                  </label>
                  <textarea
                    id="definition"
                    name="definition"
                    value={formData.definition}
                    onChange={handleChange}
                    required
                    placeholder="What does this word mean?"
                    rows={4}
                    className="w-full bg-black/50 border-2 border-white/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-white/60 focus:outline-none transition-colors text-lg resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="example" className="block text-white font-bold text-lg mb-3">
                    Example Usage
                  </label>
                  <textarea
                    id="example"
                    name="example"
                    value={formData.example}
                    onChange={handleChange}
                    required
                    placeholder="Use it in a sentence"
                    rows={3}
                    className="w-full bg-black/50 border-2 border-white/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-white/60 focus:outline-none transition-colors text-lg resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-gray-200 text-black px-8 py-5 rounded-lg font-bold text-xl transition-colors shadow-lg uppercase tracking-wide"
                >
                  Submit Word
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Submissions;
