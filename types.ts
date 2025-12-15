export interface ThumbnailData {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: number;
  referenceImage?: string;
}

export interface GenerationConfig {
  topic: string;
  emotion: string;
  style: string;
  includeText: boolean;
  textOverlay?: string;
  referenceImage?: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export type AspectRatio = '16:9' | '4:3' | '1:1';
