import React, { useState } from 'react';
import { Palette, Download, Share2, Loader2, AspectRatio } from 'lucide-react';
import { generateImage } from '../services/geminiService';
import { LoadingState, GeneratedImage } from '../types';

const ImageStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9'>('1:1');
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [result, setResult] = useState<GeneratedImage | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;

    setLoading(LoadingState.LOADING);
    try {
      const url = await generateImage(prompt, aspectRatio);
      setResult({ url, prompt });
      setLoading(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoading(LoadingState.ERROR);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
        <header className="mb-8">
            <h1 className="text-3xl font-bold mb-2">AI 이미지 스튜디오</h1>
            <p className="text-slate-400">텍스트로 상상하는 이미지를 고화질로 생성하세요.</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-surface p-6 rounded-2xl border border-slate-800 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">프롬프트 (Prompt)</label>
                        <textarea 
                            className="w-full h-32 bg-background border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none transition-all"
                            placeholder="예: 미래 도시의 네온 사인 아래 서 있는 사이버펑크 고양이, 8k, 고화질"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">비율 (Aspect Ratio)</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button 
                                onClick={() => setAspectRatio('1:1')}
                                className={`p-3 rounded-xl border flex items-center justify-center transition-all ${aspectRatio === '1:1' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-background border-slate-700 text-slate-400'}`}
                            >
                                <span className="w-6 h-6 border-2 border-current rounded-sm mr-2"></span>
                                1:1 (Square)
                            </button>
                            <button 
                                onClick={() => setAspectRatio('16:9')}
                                className={`p-3 rounded-xl border flex items-center justify-center transition-all ${aspectRatio === '16:9' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-background border-slate-700 text-slate-400'}`}
                            >
                                <span className="w-8 h-4.5 border-2 border-current rounded-sm mr-2"></span>
                                16:9 (Wide)
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={!prompt || loading === LoadingState.LOADING}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {loading === LoadingState.LOADING ? (
                            <>
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                그리는 중...
                            </>
                        ) : (
                            <>
                                <Palette className="w-5 h-5 mr-2" />
                                이미지 생성하기
                            </>
                        )}
                    </button>
                </div>

                <div className="bg-surface/50 p-5 rounded-2xl border border-slate-800">
                    <h4 className="text-sm font-bold text-slate-300 mb-3">팁</h4>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                        <li>구체적인 묘사를 사용할수록 좋은 결과가 나옵니다.</li>
                        <li>화풍(예: 3D 렌더링, 수채화, 사진 실사)을 지정해보세요.</li>
                        <li>조명(예: 자연광, 네온 조명)을 언급하면 분위기가 살아납니다.</li>
                    </ul>
                </div>
            </div>

            {/* Display Area */}
            <div className="lg:col-span-2">
                <div className="h-[600px] bg-black/20 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden relative group">
                    {loading === LoadingState.LOADING && (
                        <div className="absolute inset-0 z-10 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center">
                            <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
                            <p className="text-emerald-400 font-medium animate-pulse">AI 아티스트가 작품을 만들고 있습니다...</p>
                        </div>
                    )}
                    
                    {!result && loading !== LoadingState.LOADING && (
                        <div className="text-center text-slate-600">
                            <Palette className="w-20 h-20 mx-auto mb-4 opacity-20" />
                            <p>프롬프트를 입력하여 이미지를 생성해보세요.</p>
                        </div>
                    )}

                    {result && (
                        <>
                            <img src={result.url} alt={result.prompt} className="max-w-full max-h-full object-contain shadow-2xl" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-white mb-4 line-clamp-2 text-sm">{result.prompt}</p>
                                <div className="flex gap-3">
                                    <a 
                                        href={result.url} 
                                        download="generated-image.png"
                                        className="flex-1 py-2 bg-white text-black rounded-lg font-bold flex items-center justify-center text-sm hover:bg-slate-200 transition-colors"
                                    >
                                        <Download className="w-4 h-4 mr-2" />
                                        다운로드
                                    </a>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

export default ImageStudio;