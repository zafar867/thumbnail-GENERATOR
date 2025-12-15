import React, { useState } from 'react';
import { Youtube, Zap } from 'lucide-react';
import { InputSection } from './components/InputSection';
import { ResultSection } from './components/ResultSection';
import { GenerationConfig, GenerationStatus, ThumbnailData } from './types';
import { generateThumbnailImage } from './services/geminiService';

const App: React.FC = () => {
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [thumbnail, setThumbnail] = useState<ThumbnailData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (config: GenerationConfig) => {
    setStatus(GenerationStatus.LOADING);
    setError(null);
    setThumbnail(null);

    try {
      const imageUrl = await generateThumbnailImage(config);
      
      const newThumbnail: ThumbnailData = {
        id: Date.now().toString(),
        imageUrl,
        prompt: config.topic,
        createdAt: Date.now(),
        referenceImage: config.referenceImage,
      };

      setThumbnail(newThumbnail);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred.');
      setStatus(GenerationStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 selection:bg-brand-500 selection:text-white">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        
        {/* Header */}
        <header className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-dark-surface border border-dark-border px-4 py-1.5 rounded-full text-sm text-brand-300 mb-2">
            <Zap size={14} className="fill-brand-300" />
            <span>Powered by Gemini 2.5 Flash</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-indigo-400">ViralThumb</span> AI
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Create high-performing, click-worthy YouTube thumbnails in seconds. 
            <br className="hidden md:block"/>
            Optimized for maximum CTR and cinematic impact.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Input */}
          <div className="order-2 lg:order-1">
             <div className="lg:sticky lg:top-8">
                <InputSection onGenerate={handleGenerate} status={status} />
                
                {/* Social Proof / Stats (Visual decoration) */}
                <div className="mt-8 grid grid-cols-3 gap-4 text-center opacity-50">
                   <div>
                      <div className="text-2xl font-bold text-white">16:9</div>
                      <div className="text-xs text-gray-400">Optimized Ratio</div>
                   </div>
                   <div>
                      <div className="text-2xl font-bold text-white">HD</div>
                      <div className="text-xs text-gray-400">Crisp Detail</div>
                   </div>
                   <div>
                      <div className="text-2xl font-bold text-white">CTR</div>
                      <div className="text-xs text-gray-400">Boosted</div>
                   </div>
                </div>
             </div>
          </div>

          {/* Right Column: Result */}
          <div className="order-1 lg:order-2">
             <ResultSection thumbnail={thumbnail} status={status} error={error} />
             
             {/* Preview Placeholders / Gallery suggestion could go here */}
             {!thumbnail && status === GenerationStatus.IDLE && (
                <div className="mt-8">
                   <h3 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider text-center lg:text-left">Recent Viral Styles</h3>
                   <div className="grid grid-cols-3 gap-2 opacity-40 hover:opacity-100 transition-opacity">
                      <div className="aspect-video bg-gradient-to-br from-purple-900 to-blue-900 rounded-lg border border-white/10"></div>
                      <div className="aspect-video bg-gradient-to-br from-red-900 to-orange-900 rounded-lg border border-white/10"></div>
                      <div className="aspect-video bg-gradient-to-br from-emerald-900 to-teal-900 rounded-lg border border-white/10"></div>
                   </div>
                </div>
             )}
          </div>
        </div>

        <footer className="mt-20 text-center text-gray-600 text-sm border-t border-dark-border pt-8">
          <p>
            Designed for Creators. Generated by Google Gemini.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
