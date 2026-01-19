import React, { useState } from 'react';
import { Sparkles, Search } from 'lucide-react';

interface InputSectionProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onGenerate, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onGenerate(input.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-3 tracking-tight">
          데이터와 인문학의 만남, <span className="text-indigo-600">InsightFrame</span>
        </h1>
        <p className="text-slate-500 text-lg">
          주제를 입력하면 데이터 분석과 인문학적 통찰이 담긴 창의적 콘텐츠 기획안을 설계합니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-white rounded-xl shadow-xl flex items-center p-2 border border-slate-100">
          <Search className="w-6 h-6 text-slate-400 ml-4" />
          <input
            type="text"
            className="w-full p-4 text-lg text-slate-700 outline-none placeholder:text-slate-300 bg-transparent"
            placeholder="어떤 주제로 콘텐츠를 만들고 싶으신가요? (예: 번아웃, 1인 가구, AI와 예술)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`
              flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white shadow-md transition-all duration-300
              ${isLoading || !input.trim() 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30 transform hover:-translate-y-0.5'
              }
            `}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>기획하기</span>
              </>
            )}
          </button>
        </div>
      </form>
      
      {/* Sample Topics */}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {["MZ세대의 레트로 열풍", "도시의 고독", "반려 식물 키우기", "디지털 디톡스"].map((sample) => (
          <button
            key={sample}
            onClick={() => setInput(sample)}
            className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
          >
            #{sample}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InputSection;