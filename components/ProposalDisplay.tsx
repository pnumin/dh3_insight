import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, Youtube, Newspaper, Hash, BookOpen, Quote, Video, Book } from 'lucide-react';
import { ContentProposal, ContentType, AnalysisItem } from '../types';

interface ProposalDisplayProps {
  proposal: ContentProposal;
}

const ProposalDisplay: React.FC<ProposalDisplayProps> = ({ proposal }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!contentRef.current) return;

    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10; // Top margin

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${proposal.title}_기획안.pdf`);
    } catch (err) {
      console.error("PDF generation failed", err);
      alert("PDF 다운로드 중 오류가 발생했습니다.");
    }
  };

  const AnalysisCard = ({ icon: Icon, title, item, color }: { icon: any, title: string, item: AnalysisItem, color: string }) => (
    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 hover:shadow-md transition-shadow h-full flex flex-col">
      <div className={`flex items-center gap-2 mb-2 ${color}`}>
        <Icon className="w-5 h-5" />
        <h4 className="font-semibold text-sm uppercase tracking-wider">{title}</h4>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed mb-3 flex-grow">{item.finding}</p>
      <div className="text-xs text-slate-400 bg-white border border-slate-200 rounded px-2 py-1.5 mt-auto">
        <span className="font-semibold mr-1">Data:</span> {item.dataSource}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto animate-fadeIn">
      <div className="flex justify-end mb-4">
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all font-medium shadow-sm"
        >
          <Download className="w-4 h-4" />
          PDF 다운로드
        </button>
      </div>

      <div 
        ref={contentRef} 
        className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 p-8 md:p-12 relative"
      >
        {/* Header Decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"></div>

        {/* Title Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-4">
            {proposal.contentType === ContentType.VIDEO ? <Video className="w-3 h-3"/> : <Book className="w-3 h-3"/>}
            {proposal.contentType === ContentType.VIDEO ? 'Video Content Plan' : 'Storybook Plan'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight word-keep-all">
            {proposal.title}
          </h2>
          <p className="text-slate-500 font-medium text-lg">Target: {proposal.targetAudience}</p>
        </div>

        {/* 1. Data Analysis */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-bold">01</span>
            Data Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnalysisCard 
              icon={Youtube} 
              title="YouTube Sentiment" 
              item={proposal.dataAnalysis.youtubeSentiment}
              color="text-red-600"
            />
            <AnalysisCard 
              icon={Newspaper} 
              title="News Trends" 
              item={proposal.dataAnalysis.newsTrends}
              color="text-blue-600"
            />
            <AnalysisCard 
              icon={Hash} 
              title="SNS Keywords" 
              item={proposal.dataAnalysis.snsKeywords}
              color="text-pink-600"
            />
            <AnalysisCard 
              icon={BookOpen} 
              title="Historical Context" 
              item={proposal.dataAnalysis.historicalContext}
              color="text-amber-700"
            />
          </div>
        </div>

        {/* 2. Humanistic Insight */}
        <div className="mb-10 bg-indigo-900 rounded-xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Quote size={120} />
          </div>
          <h3 className="text-xl font-bold text-indigo-200 mb-4 flex items-center gap-3 relative z-10">
            <span className="w-8 h-8 rounded-lg bg-indigo-800 flex items-center justify-center text-indigo-300 text-sm font-bold">02</span>
            Humanistic Insight
          </h3>
          <p className="text-lg leading-relaxed text-indigo-50 relative z-10 font-light">
            {proposal.humanisticInsight}
          </p>
        </div>

        {/* 3. Creative Concept */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600 text-sm font-bold">03</span>
            Creative Concept
          </h3>
          <div className="bg-rose-50 border-l-4 border-rose-400 p-6 rounded-r-lg">
            <p className="text-slate-800 text-lg font-medium">{proposal.creativeConcept}</p>
          </div>
        </div>

        {/* 4. Storyline */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 text-sm font-bold">04</span>
            Storyline
          </h3>
          <div className="space-y-4">
            {proposal.storyline.map((line, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 mt-0.5">
                  {index + 1}
                </div>
                <p className="text-slate-700 leading-relaxed">{line}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Key Message */}
        <div className="border-t border-slate-200 pt-8 mt-12 text-center">
          <h4 className="text-sm text-slate-400 uppercase tracking-widest mb-3">Key Message</h4>
          <p className="text-2xl font-serif italic text-slate-800">
            "{proposal.keyMessage}"
          </p>
        </div>
        
        {/* Branding Footer */}
        <div className="mt-12 flex items-center justify-between text-slate-300 text-xs border-t border-slate-100 pt-4">
           <span>InsightFrame Generated</span>
           <span>{new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ProposalDisplay;