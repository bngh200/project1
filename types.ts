export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ScriptResponse {
  title: string;
  opening: string;
  body: string[];
  closing: string;
  tags: string[];
}

export interface ThumbnailAnalysis {
  score: number;
  strengths: string[];
  improvements: string[];
  ctrPrediction: string;
}

export interface TrendItem {
  keyword: string;
  volume: string;
  category: string;
  insight: string;
}

export interface GeneratedImage {
    url: string;
    prompt: string;
}
