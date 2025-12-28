import React, { useState, useRef } from 'react';
import { Upload, CheckCircle, AlertCircle, Loader2, Sparkles, Image as ImageIcon } from 'lucide-react';
import { analyzeThumbnail } from '../services/geminiService';
import { ThumbnailAnalysis, LoadingState } from '../types';

const ThumbnailClinic: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ThumbnailAnalysis | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysis(null);
        setLoadingState(LoadingState.IDLE);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setLoadingState(LoadingState.LOADING);
    try {
      // Extract base64 data only
      const base64Data = selectedImage.split(',')[1];
      const result = await analyzeThumbnail(base64Data);
      setAnalysis(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="text-center space-y-4">
        <h1 className="text-3xl font-bold">AI 썸네일 클리닉</h1>
        <p className="text-slate-400">당신의 썸네일을 AI가 분석하여 클릭률을 높일 수 있는 솔루션을 제안합니다.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column: Upload & Preview */}
        <div className="space-y-6">
          <div 
            className={`relative aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all overflow-hidden bg-surface ${selectedImage ? 'border-primary/50' : 'border-slate-700 hover:border-slate-500'}`}
          >
            {selectedImage ? (
              <img src={selectedImage} alt="Thumbnail Preview" className="w-full h-full object-cover" />
            ) : (
              <div 
                className="text-center p-6 cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium mb-2">썸네일 이미지 업로드</h3>
                <p className="text-sm text-slate-500">JPG, PNG 파일 (Max 10MB)</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              className="hidden" 
            />
            {selectedImage && (
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-4 right-4 bg-black/60 hover:bg-black/80 text-white text-xs px-3 py-1.5 rounded-lg backdrop-blur-sm"
                >
                    이미지 변경
                </button>
            )}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!selectedImage || loadingState === LoadingState.LOADING}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center transition-all ${
              !selectedImage 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : loadingState === LoadingState.LOADING
                  ? 'bg-primary/70 text-white cursor-wait'
                  : 'bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/25 text-white'
            }`}
          >
            {loadingState === LoadingState.LOADING ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                분석 중...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                AI 분석 시작하기
              </>
            )}
          </button>
        </div>

        {/* Right Column: Analysis Result */}
        <div className="space-y-6">
          {loadingState === LoadingState.IDLE && !analysis && (
            <div className="h-full flex flex-col items-center justify-center p-8 rounded-2xl bg-surface/50 border border-slate-800 text-slate-500 text-center min-h-[300px]">
              <ImageIcon className="w-12 h-12 mb-4 opacity-20" />
              <p>이미지를 업로드하고 분석 버튼을 눌러주세요.</p>
            </div>
          )}

          {loadingState === LoadingState.ERROR && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center">
              <AlertCircle className="w-5 h-5 mr-3" />
              분석 중 오류가 발생했습니다. 다시 시도해주세요.
            </div>
          )}

          {analysis && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-6 rounded-2xl bg-surface border border-slate-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                <div className="relative z-10 flex items-center justify-between">
                   <div>
                       <p className="text-slate-400 text-sm">AI 예측 점수</p>
                       <div className="text-4xl font-bold text-white mt-1">{analysis.score}<span className="text-lg text-slate-500 font-normal">/100</span></div>
                   </div>
                   <div className="text-right">
                       <p className="text-slate-400 text-sm">예상 클릭률 (CTR)</p>
                       <div className="text-2xl font-bold text-green-400 mt-1">{analysis.ctrPrediction}</div>
                   </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="p-5 rounded-2xl bg-surface/50 border border-slate-800">
                    <h3 className="text-lg font-bold mb-4 flex items-center text-blue-400">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        잘된 점 (Strengths)
                    </h3>
                    <ul className="space-y-3">
                        {analysis.strengths.map((item, idx) => (
                            <li key={idx} className="flex items-start text-sm text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 mr-3 flex-shrink-0"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="p-5 rounded-2xl bg-surface/50 border border-slate-800">
                    <h3 className="text-lg font-bold mb-4 flex items-center text-secondary">
                        <AlertCircle className="w-5 h-5 mr-2" />
                        개선이 필요해요 (Improvements)
                    </h3>
                    <ul className="space-y-3">
                        {analysis.improvements.map((item, idx) => (
                            <li key={idx} className="flex items-start text-sm text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 mr-3 flex-shrink-0"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThumbnailClinic;