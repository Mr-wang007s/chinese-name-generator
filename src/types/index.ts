// 起名方式类型
export type NameGenerateType = 'parents' | 'poetry' | 'bazi';

// 性别类型
export type Gender = 'male' | 'female';

// 起名请求参数
export interface NameGenerateRequest {
  type: NameGenerateType;
  surname: string;
  motherSurname?: string;
  gender: Gender;
  birthDate?: string;
  birthTime?: string;
  preferences?: string;
}

// 五行类型
export type WuxingElement = '金' | '木' | '水' | '火' | '土';

// 五行分析结果
export interface WuxingAnalysis {
  金: number;
  木: number;
  水: number;
  火: number;
  土: number;
  missing: WuxingElement[];
  weak: WuxingElement[];
  strong: WuxingElement[];
  suggestion: string;
}

// 八字信息
export interface BaziInfo {
  yearPillar: {
    heavenlyStem: string;
    earthlyBranch: string;
  };
  monthPillar: {
    heavenlyStem: string;
    earthlyBranch: string;
  };
  dayPillar: {
    heavenlyStem: string;
    earthlyBranch: string;
  };
  hourPillar: {
    heavenlyStem: string;
    earthlyBranch: string;
  };
  wuxingAnalysis: WuxingAnalysis;
}

// 名字推荐结果
export interface NameResult {
  id: string;
  fullName: string;
  surname: string;
  givenName: string;
  meaning: string;
  wuxing: WuxingElement[];
  wuxingDetail: string;
  poetrySource?: string;
  poetryContent?: string;
  duplicateRate: number;
  duplicateCount: number;
  score: number;
}

// 起名响应
export interface NameGenerateResponse {
  success: boolean;
  names: NameResult[];
  baziInfo?: BaziInfo;
  error?: string;
}

// 重名查询请求
export interface DuplicateCheckRequest {
  fullName: string;
}

// 重名查询响应
export interface DuplicateCheckResponse {
  fullName: string;
  duplicateRate: number;
  duplicateCount: number;
  ranking: string;
}

// 收藏的名字
export interface FavoriteName extends NameResult {
  savedAt: number;
}
