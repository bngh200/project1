import React, { useState } from 'react';
import { FileText, Copy, RefreshCw, Loader2, Video, Clock } from 'lucide-react';
import { generateScript } from '../services/geminiService';
import { ScriptResponse, LoadingState } from '../types';

const ScriptMaker: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [target, setTarget] = useState('');
  const [contentType, setContentType] = useState<'shorts' | 'long'>('shorts');
  const [generatedScript, setGeneratedScript] = useState<ScriptResponse | null>(null);
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerate = async () => {
    if (!topic || !target) return;

    setLoading(LoadingState.LOADING);
    try {
      const result = await generateScript(topic, target, contentType);
      setGeneratedScript(result);
      setLoading(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoading(LoadingState.ERROR);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('클립보드에 복사되었습니다.');
  };

  const formattedScript = generatedScript 
    ? `[제목] ${generatedScript.title}\n\n[오프닝]\n${generatedScript.opening}\n\n[본문]\n${generatedScript.body.join('\n')}\n\n[클로징]\n${generatedScript.closing}\n\n[태그]\n${generatedScript.tags.join(', ')}` 
    : '';

  return (
    <div className="grid lg:grid-cols-12 gap-8 h-[calc(100vh-8rem)]">
      {/* Input Section */}
      <div className="lg:col-span-4 space-y-6 overflow-y-auto pr-2">
        <div>
          <h1 className="text-2xl font-bold mb-2">AI 대본 메이커</h1>
          <p className="text-slate-400 text-sm">페르소나 설정으로 맞춤형 대본을 생성하세요.</p>
        </div>

        <div className="space-y-4 bg-surface p-6 rounded-2xl border border-slate-800">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">주제 (Topic)</label>
            <textarea
              className="w-full bg-background border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none h-24"
              placeholder="예: 초보자를 위한 주식 투자 시작하는 법"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">타겟 시청자</label>
            <input
              type="text"
              className="w-full bg-background border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              placeholder="예: 2030 사회초년생"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">콘텐츠 형식</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setContentType('shorts')}
                className={`flex items-center justify-center p-3 rounded-xl border transition-all ${
                  contentType === 'shorts'
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-background border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Clock className="w-4 h-4 mr-2" />
                숏폼 (1분 미만)
              </button>
              <button
                onClick={() => setContentType('long')}
                className={`flex items-center justify-center p-3 rounded-xl border transition-all ${
                  contentType === 'long'
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-background border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Video className="w-4 h-4 mr-2" />
                롱폼 (8분 이상)
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!topic || !target || loading === LoadingState.LOADING}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading === LoadingState.LOADING ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                대본 작성 중...
              </>
            ) : (
              '대본 생성하기'
            )}
          </button>
        </div>
      </div>

      {/* Output Section */}
      <div className="lg:col-span-8 bg-surface rounded-2xl border border-slate-800 flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between bg-surfaceHighlight/30">
          <h2 className="font-semibold flex items-center">
            <FileText className="w-5 h-5 mr-2 text-primary" />
            생성 결과
          </h2>
          {generatedScript && (
            <div className="flex space-x-2">
              <button 
                onClick={() => copyToClipboard(formattedScript)}
                className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                title="복사하기"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button 
                onClick={handleGenerate}
                className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                title="재생성"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {loading === LoadingState.LOADING ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-400 animate-pulse">AI가 창의적인 스토리를 구성하고 있습니다...</p>
            </div>
          ) : !generatedScript ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500">
              <FileText className="w-16 h-16 mb-4 opacity-20" />
              <p>주제와 타겟을 입력하고 대본을 생성해보세요.</p>
            </div>
          ) : (
            <div className="space-y-8 max-w-3xl mx-auto">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Title</span>
                <h2 className="text-2xl font-bold leading-tight">{generatedScript.title}</h2>
              </div>

              <div>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-2 block">Opening</span>
                <div className="bg-background/50 p-4 rounded-xl border border-slate-700/50 text-slate-200">
                  {generatedScript.opening}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Body</span>
                <div className="space-y-4">
                  {generatedScript.body.map((paragraph, idx) => (
                    <p key={idx} className="text-slate-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Closing</span>
                <div className="bg-background/50 p-4 rounded-xl border border-slate-700/50 text-slate-200">
                  {generatedScript.closing}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Tags</span>
                <div className="flex flex-wrap gap-2">
                  {generatedScript.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 text-sm border border-slate-700">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScriptMaker;