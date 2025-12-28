import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Search, TrendingUp, ExternalLink, Loader2 } from 'lucide-react';
import { analyzeTrends } from '../services/geminiService';
import { TrendItem, LoadingState } from '../types';

const COLORS = ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B'];

const TrendAnalysis: React.FC = () => {
  const [category, setCategory] = useState('유튜브 인기 급상승');
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);

  const fetchTrends = async (searchTerm: string) => {
    setLoading(LoadingState.LOADING);
    try {
      const data = await analyzeTrends(searchTerm);
      setTrends(data);
      setLoading(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoading(LoadingState.ERROR);
    }
  };

  useEffect(() => {
    // Initial load
    fetchTrends(category);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTrends(category);
  };

  // Transform data for chart (mock volume for visualization since API returns qualitative volume mostly)
  const chartData = trends.map((item, index) => ({
    name: item.keyword.length > 8 ? item.keyword.substring(0,8) + '...' : item.keyword,
    fullKeyword: item.keyword,
    volume: item.volume === '매우 높음' ? 100 : item.volume === '높음' ? 80 : 60, // Mock mapping
    displayVolume: item.volume
  }));

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">실시간 트렌드 분석</h1>
          <p className="text-slate-400">구글 검색 트렌드를 기반으로 지금 뜨는 키워드를 발굴합니다.</p>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input 
            type="text" 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-surface border border-slate-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary w-64"
            placeholder="관심 분야 입력 (예: 먹방)"
          />
          <button 
            type="submit"
            className="bg-primary hover:bg-primary/90 text-white p-2.5 rounded-xl transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </form>
      </header>

      {loading === LoadingState.LOADING ? (
        <div className="h-[400px] flex flex-col items-center justify-center bg-surface rounded-2xl border border-slate-800">
           <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
           <p className="text-slate-400">실시간 데이터를 수집하고 분석 중입니다...</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
          {/* Chart Section */}
          <div className="bg-surface p-6 rounded-2xl border border-slate-800">
             <h3 className="text-lg font-bold mb-6 flex items-center">
               <TrendingUp className="w-5 h-5 mr-2 text-primary" />
               트렌드 키워드 볼륨
             </h3>
             <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#F8FAFC' }}
                      cursor={{ fill: '#334155', opacity: 0.4 }}
                    />
                    <Bar dataKey="volume" radius={[0, 4, 4, 0]} barSize={32}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>

          {/* List Section */}
          <div className="space-y-4">
            {trends.map((item, idx) => (
              <div key={idx} className="bg-surface p-5 rounded-2xl border border-slate-800 hover:border-slate-600 transition-all group">
                <div className="flex justify-between items-start mb-2">
                   <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-700 text-xs font-bold text-slate-300">
                        {idx + 1}
                      </span>
                      <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{item.keyword}</h4>
                   </div>
                   <span className={`text-xs px-2 py-1 rounded-full border ${
                     item.volume === '매우 높음' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                     item.volume === '높음' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                     'bg-blue-500/10 text-blue-400 border-blue-500/20'
                   }`}>
                     {item.volume}
                   </span>
                </div>
                <div className="pl-9">
                   <p className="text-sm text-slate-400 mb-2">{item.insight}</p>
                   <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded">{item.category}</span>
                   </div>
                </div>
              </div>
            ))}
            
            {trends.length === 0 && (
                <div className="text-center p-12 text-slate-500">
                    데이터가 없습니다. 다른 검색어를 입력해보세요.
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendAnalysis;