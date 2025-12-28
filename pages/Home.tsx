import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, PlayCircle, BarChart3, Wand2, FileText } from 'lucide-react';

const FeatureCard = ({ title, desc, icon: Icon, to, color }: { title: string; desc: string; icon: any; to: string; color: string }) => (
  <Link to={to} className="group relative overflow-hidden rounded-2xl bg-surface border border-slate-800 p-6 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
    <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon className="w-24 h-24 transform rotate-12" />
    </div>
    <div className="relative z-10">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} bg-opacity-20`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-slate-400 text-sm mb-4">{desc}</p>
      <div className="flex items-center text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
        시작하기 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </Link>
);

const Home: React.FC = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900/50 via-background to-background border border-slate-800 p-8 md:p-12">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
            <Zap className="w-3 h-3 mr-2" />
            AI 기반 크리에이터 솔루션 v2.0
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            당신의 콘텐츠에 <br />
            <span className="text-primary">AI의 숨결</span>을 불어넣으세요
          </h1>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            썸네일 보정부터 대본 작성, 트렌드 분석까지.<br />
            U-Maker가 크리에이터님의 성공 확률을 극대화합니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/thumbnail" className="px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-colors shadow-lg shadow-primary/25">
              지금 무료로 시작하기
            </Link>
            <Link to="/trend" className="px-6 py-3 rounded-xl bg-surface border border-slate-700 hover:bg-slate-700 text-white font-medium transition-colors">
              트렌드 확인하기
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "생성된 대본", value: "12,000+", color: "text-blue-400" },
          { label: "평균 클릭률 상승", value: "+45%", color: "text-green-400" },
          { label: "활성 크리에이터", value: "8,500+", color: "text-purple-400" },
          { label: "AI 분석 정확도", value: "94.2%", color: "text-pink-400" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-surface/50 border border-slate-800 p-4 rounded-xl text-center">
            <div className={`text-2xl md:text-3xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">주요 기능</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            title="AI 썸네일 클리닉" 
            desc="AI 시선 추적 예측 및 자동 보정으로 클릭률을 높여보세요."
            icon={Wand2}
            to="/thumbnail"
            color="bg-purple-500"
          />
          <FeatureCard 
            title="페르소나 대본 생성" 
            desc="타겟 시청자가 끝까지 시청할 수 있는 흡입력 있는 대본."
            icon={FileText}
            to="/script"
            color="bg-pink-500"
          />
          <FeatureCard 
            title="실시간 트렌드 분석" 
            desc="구글 검색 데이터를 기반으로 지금 뜨는 소재를 발굴합니다."
            icon={BarChart3}
            to="/trend"
            color="bg-blue-500"
          />
          <FeatureCard 
            title="AI 이미지 스튜디오" 
            desc="저작권 걱정 없는 고퀄리티 소스 이미지를 생성하세요."
            icon={PlayCircle}
            to="/studio"
            color="bg-emerald-500"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;