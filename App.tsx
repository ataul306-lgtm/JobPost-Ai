import React, { useState, useCallback } from 'react';
import { 
  Sparkles, 
  MessageCircle, 
  Briefcase, 
  Send, 
  ShieldAlert, 
  RotateCcw, 
  Zap, 
  HelpCircle, 
  MousePointerClick, 
  Loader2,
  Key,
  Settings,
  Eye,
  EyeOff
} from 'lucide-react';
import { generateComments } from './services/geminiService';
import { CommentData, Platform, OFFER_EXAMPLES } from './types';
import CommentGroup from './components/CommentGroup';

const App: React.FC = () => {
  const [offerType, setOfferType] = useState('');
  const [platform, setPlatform] = useState<Platform>(Platform.Facebook);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CommentData | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // UI States
  const [showSettings, setShowSettings] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (!offerType.trim()) {
      setError("Please enter an offer type.");
      return;
    }
    
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await generateComments(offerType, platform, apiKey);
      setResults(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  }, [offerType, platform, apiKey]);

  const handleExampleClick = (example: string) => {
    setOfferType(example);
    if (results) {
      // Optional: Clear results when picking a new example to encourage re-generation
      // setResults(null); 
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/30 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <MessageCircle className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-900 tracking-tight leading-none flex items-center gap-2">
                JobPost AI 🇺🇸 <span className="text-xs font-normal bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">USA Edition</span>
              </h1>
              <p className="text-xs text-slate-500 font-medium">High-Conversion Comment Generator</p>
            </div>
          </div>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors hidden sm:block">
            Documentation
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Hero / Input Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden mb-10">
          <div className="p-6 md:p-8">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Sparkles className="text-amber-500 fill-amber-500/20" />
                Generate USA Job Engagement
              </h2>
              
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors border ${
                  showSettings 
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200' 
                    : 'text-slate-500 hover:text-indigo-600 border-transparent hover:bg-slate-50'
                }`}
              >
                <Settings className="w-4 h-4" />
                {showSettings ? 'Hide API Settings' : 'Configure API Key'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-6">
              
              {/* Collapsible API Key Input */}
              {showSettings && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 animate-fade-in">
                  <label htmlFor="apiKey" className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                    <Key className="w-4 h-4 text-indigo-500" />
                    Gemini API Key (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type={showKey ? "text" : "password"}
                      id="apiKey"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Enter your Gemini API key to override default..."
                      className="block w-full px-4 py-2 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow text-slate-900 placeholder-slate-400 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey(!showKey)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Leave blank to use the system default key if configured. Your key is never stored permanently.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Input: Offer Type */}
                <div className="space-y-2">
                  <label htmlFor="offer" className="block text-sm font-semibold text-slate-700">
                    1. What's the offer type?
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Briefcase className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      id="offer"
                      value={offerType}
                      onChange={(e) => setOfferType(e.target.value)}
                      placeholder="e.g. Remote Data Entry"
                      className="block w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow text-slate-900 placeholder-slate-400"
                    />
                  </div>
                  
                  {/* Chips */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {OFFER_EXAMPLES.slice(0, 5).map((ex) => (
                      <button
                        key={ex}
                        onClick={() => handleExampleClick(ex)}
                        className="text-xs bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 px-3 py-1.5 rounded-full border border-slate-200 transition-colors"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input: Platform */}
                <div className="space-y-2">
                  <label htmlFor="platform" className="block text-sm font-semibold text-slate-700">
                    2. Which platform?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {Object.values(Platform).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPlatform(p)}
                        className={`
                          flex items-center justify-center px-4 py-3 rounded-lg border text-sm font-medium transition-all
                          ${platform === p 
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-[1.02]' 
                            : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                          }
                        `}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !offerType}
              className={`
                w-full py-4 rounded-xl flex items-center justify-center gap-3 text-lg font-bold text-white shadow-lg transition-all
                ${loading || !offerType 
                  ? 'bg-slate-300 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 hover:shadow-indigo-500/30 transform active:scale-[0.99]'
                }
              `}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-6 h-6" />
                  Generating Strategies...
                </>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  Generate 100 Comments
                </>
              )}
            </button>
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                {error}
              </div>
            )}
          </div>
          
          {/* Progress Bar (Visual only for loading state) */}
          {loading && (
            <div className="h-1.5 bg-slate-100 w-full overflow-hidden">
              <div className="h-full bg-indigo-500 animate-progress origin-left"></div>
            </div>
          )}
        </div>

        {/* Results Section */}
        {results && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">Generated Strategy</h3>
              <button 
                onClick={handleGenerate}
                className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                <RotateCcw size={16} /> Regenerate
              </button>
            </div>

            <CommentGroup 
              title="Viral Comments (50)" 
              description="Short, punchy & relatable"
              comments={results.viral}
              colorClass="bg-emerald-500"
              icon={<Zap size={20} />}
            />

            <CommentGroup 
              title="Curiosity Comments (20)" 
              description="Teasers & Intrigue Hooks"
              comments={results.curiosity}
              colorClass="bg-amber-500"
              icon={<HelpCircle size={20} />}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CommentGroup 
                title="Soft CTA (10)" 
                description="Gentle Action Drivers"
                comments={results.softCTA}
                colorClass="bg-blue-500"
                icon={<MousePointerClick size={20} />}
              />
              
              <CommentGroup 
                title="Keyboard Fight Winning (10)" 
                description="Polite, professional, but strong"
                comments={results.keyboardFight}
                colorClass="bg-rose-500"
                icon={<ShieldAlert size={20} />}
              />
            </div>

            <CommentGroup 
              title="Follow-Up Comments (10)" 
              description="Re-engagement & Bumping"
              comments={results.followUp}
              colorClass="bg-purple-500"
              icon={<MessageCircle size={20} />}
            />

          </div>
        )}

        {/* Empty State / Placeholder */}
        {!results && !loading && (
          <div className="text-center py-20 opacity-60">
            <div className="inline-block p-6 rounded-full bg-indigo-50 mb-4">
              <Sparkles className="w-12 h-12 text-indigo-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-600">Ready to supercharge your job post?</h3>
            <p className="text-slate-400 max-w-md mx-auto mt-2">Select a platform and offer type above to generate 100 tailored comments in seconds.</p>
          </div>
        )}

      </main>

      {/* CSS for custom animation */}
      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 95%; }
        }
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;