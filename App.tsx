import React, { useState } from 'react';
import { generateProposal } from './services/geminiService';
import InputSection from './components/InputSection';
import ProposalDisplay from './components/ProposalDisplay';
import { ContentProposal, LoadingState } from './types';
import { Brain } from 'lucide-react';

const App: React.FC = () => {
  const [proposal, setProposal] = useState<ContentProposal | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>({ isLoading: false, step: '' });
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (topic: string) => {
    setLoadingState({ isLoading: true, step: '데이터 분석 및 인문학적 연결 탐색 중...' });
    setError(null);
    setProposal(null);

    try {
      // Simulate step progression for UX
      setTimeout(() => setLoadingState(prev => ({ ...prev, step: '역사적 자료와 뉴스 트렌드 분석 중...' })), 1500);
      setTimeout(() => setLoadingState(prev => ({ ...prev, step: '창의적 내러티브 구성 중...' })), 3000);

      const result = await generateProposal(topic);
      setProposal(result);
    } catch (err: any) {
      setError(err.message || '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoadingState({ isLoading: false, step: '' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">InsightFrame</span>
          </div>
          <div className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
            Powered by Gemini 3
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8">
        
        {!proposal && !loadingState.isLoading && (
          <div className="w-full flex-grow flex flex-col justify-center">
             <InputSection onGenerate={handleGenerate} isLoading={loadingState.isLoading} />
          </div>
        )}

        {loadingState.isLoading && (
          <div className="flex flex-col items-center justify-center py-20 animate-fadeIn">
            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              <Brain className="absolute inset-0 m-auto text-indigo-600 w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">기획안 생성 중</h3>
            <p className="text-slate-500">{loadingState.step}</p>
          </div>
        )}

        {error && (
          <div className="w-full max-w-2xl bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl text-center mb-8">
            <p className="font-medium">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="mt-3 text-sm underline hover:text-red-800"
            >
              다시 시도하기
            </button>
          </div>
        )}

        {proposal && !loadingState.isLoading && (
          <div className="w-full">
             <div className="mb-8 flex justify-center">
                <button 
                  onClick={() => setProposal(null)}
                  className="text-sm text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-1"
                >
                  ← 새로운 주제 입력하기
                </button>
             </div>
             <ProposalDisplay proposal={proposal} />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} InsightFrame. Creative Intelligence for Humans.
          </p>
        </div>
      </footer>
      
      {/* Global CSS adjustments for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .word-keep-all {
          word-break: keep-all;
        }
      `}</style>
    </div>
  );
};

export default App;