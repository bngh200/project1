import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Image, FileText, Palette, TrendingUp, Menu, X } from 'lucide-react';
import Home from './pages/Home';
import ThumbnailClinic from './pages/ThumbnailClinic';
import ScriptMaker from './pages/ScriptMaker';
import ImageStudio from './pages/ImageStudio';
import TrendAnalysis from './pages/TrendAnalysis';

const SidebarLink = ({ to, icon: Icon, label, onClick }: { to: string; icon: React.ElementType; label: string; onClick?: () => void }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        isActive 
          ? 'bg-primary/20 text-primary font-bold' 
          : 'text-gray-400 hover:bg-surfaceHighlight hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'group-hover:text-white'}`} />
      <span>{label}</span>
    </Link>
  );
};

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <HashRouter>
      <div className="flex h-screen overflow-hidden bg-background text-white selection:bg-primary/30">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:flex flex-col w-64 border-r border-slate-800 bg-surface/50 backdrop-blur-xl">
          <div className="p-6">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              U-Maker
            </h1>
            <p className="text-xs text-slate-400 mt-1">Creator's AI Suite</p>
          </div>
          
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
            <SidebarLink to="/" icon={LayoutDashboard} label="홈 (Dashboard)" />
            <SidebarLink to="/thumbnail" icon={Image} label="AI 썸네일 클리닉" />
            <SidebarLink to="/script" icon={FileText} label="AI 대본 메이커" />
            <SidebarLink to="/studio" icon={Palette} label="AI 이미지 스튜디오" />
            <SidebarLink to="/trend" icon={TrendingUp} label="트렌드 분석" />
          </nav>

          <div className="p-4 border-t border-slate-800">
            <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-slate-700/50">
              <p className="text-xs text-slate-300 font-medium">Pro Plan 사용 중</p>
              <p className="text-[10px] text-slate-500 mt-1">남은 크레딧: ∞</p>
            </div>
          </div>
        </aside>

        {/* Mobile Header */}
        <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-background/90 backdrop-blur-md border-b border-slate-800 z-50 flex items-center justify-between px-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            U-Maker
          </h1>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-300">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-background pt-20 px-4">
             <nav className="flex flex-col space-y-2">
                <SidebarLink to="/" icon={LayoutDashboard} label="홈" onClick={() => setIsMobileMenuOpen(false)} />
                <SidebarLink to="/thumbnail" icon={Image} label="AI 썸네일 클리닉" onClick={() => setIsMobileMenuOpen(false)} />
                <SidebarLink to="/script" icon={FileText} label="AI 대본 메이커" onClick={() => setIsMobileMenuOpen(false)} />
                <SidebarLink to="/studio" icon={Palette} label="AI 이미지 스튜디오" onClick={() => setIsMobileMenuOpen(false)} />
                <SidebarLink to="/trend" icon={TrendingUp} label="트렌드 분석" onClick={() => setIsMobileMenuOpen(false)} />
             </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto md:pt-0 pt-16">
          <div className="max-w-7xl mx-auto p-4 md:p-8 min-h-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/thumbnail" element={<ThumbnailClinic />} />
              <Route path="/script" element={<ScriptMaker />} />
              <Route path="/studio" element={<ImageStudio />} />
              <Route path="/trend" element={<TrendAnalysis />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;