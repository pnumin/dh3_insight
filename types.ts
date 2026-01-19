export enum ContentType {
  VIDEO = 'VIDEO',
  STORYBOOK = 'STORYBOOK'
}

export interface AnalysisItem {
  finding: string;
  dataSource: string;
}

export interface ContentProposal {
  topic: string;
  title: string;
  targetAudience: string;
  contentType: ContentType;
  dataAnalysis: {
    youtubeSentiment: AnalysisItem;
    newsTrends: AnalysisItem;
    snsKeywords: AnalysisItem;
    historicalContext: AnalysisItem;
  };
  humanisticInsight: string;
  creativeConcept: string;
  storyline: string[];
  keyMessage: string;
}

export interface LoadingState {
  isLoading: boolean;
  step: string; // e.g., "데이터 분석 중...", "인문학적 연결 중...", "기획안 작성 중..."
}