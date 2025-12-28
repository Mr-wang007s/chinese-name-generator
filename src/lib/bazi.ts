import type { BaziInfo, WuxingAnalysis, WuxingElement } from "@/types";

// 天干
const HEAVENLY_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];

// 地支
const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

// 天干五行对应
const STEM_WUXING: Record<string, WuxingElement> = {
  甲: "木", 乙: "木",
  丙: "火", 丁: "火",
  戊: "土", 己: "土",
  庚: "金", 辛: "金",
  壬: "水", 癸: "水",
};

// 地支五行对应
const BRANCH_WUXING: Record<string, WuxingElement> = {
  子: "水", 丑: "土", 寅: "木", 卯: "木",
  辰: "土", 巳: "火", 午: "火", 未: "土",
  申: "金", 酉: "金", 戌: "土", 亥: "水",
};

// 地支藏干（主气）
const BRANCH_HIDDEN_STEMS: Record<string, string[]> = {
  子: ["癸"],
  丑: ["己", "癸", "辛"],
  寅: ["甲", "丙", "戊"],
  卯: ["乙"],
  辰: ["戊", "乙", "癸"],
  巳: ["丙", "庚", "戊"],
  午: ["丁", "己"],
  未: ["己", "丁", "乙"],
  申: ["庚", "壬", "戊"],
  酉: ["辛"],
  戌: ["戊", "辛", "丁"],
  亥: ["壬", "甲"],
};

// 计算年柱
function getYearPillar(year: number): { heavenlyStem: string; earthlyBranch: string } {
  // 以1984年甲子年为基准
  const baseYear = 1984;
  const diff = year - baseYear;
  const stemIndex = ((diff % 10) + 10) % 10;
  const branchIndex = ((diff % 12) + 12) % 12;
  
  return {
    heavenlyStem: HEAVENLY_STEMS[stemIndex],
    earthlyBranch: EARTHLY_BRANCHES[branchIndex],
  };
}

// 计算月柱
function getMonthPillar(year: number, month: number): { heavenlyStem: string; earthlyBranch: string } {
  // 月支固定：正月寅、二月卯...
  const monthBranchIndex = (month + 1) % 12;
  
  // 月干由年干推算
  const yearStem = getYearPillar(year).heavenlyStem;
  const yearStemIndex = HEAVENLY_STEMS.indexOf(yearStem);
  
  // 甲己之年丙作首，乙庚之年戊为头...
  const monthStemBase = [2, 4, 6, 8, 0][yearStemIndex % 5];
  const monthStemIndex = (monthStemBase + month - 1) % 10;
  
  return {
    heavenlyStem: HEAVENLY_STEMS[monthStemIndex],
    earthlyBranch: EARTHLY_BRANCHES[monthBranchIndex],
  };
}

// 计算日柱（简化算法）
function getDayPillar(year: number, month: number, day: number): { heavenlyStem: string; earthlyBranch: string } {
  // 使用基准日期计算
  const baseDate = new Date(1900, 0, 31); // 1900年1月31日是甲子日
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  
  const stemIndex = ((diffDays % 10) + 10) % 10;
  const branchIndex = ((diffDays % 12) + 12) % 12;
  
  return {
    heavenlyStem: HEAVENLY_STEMS[stemIndex],
    earthlyBranch: EARTHLY_BRANCHES[branchIndex],
  };
}

// 计算时柱
function getHourPillar(dayPillar: { heavenlyStem: string }, hour: number): { heavenlyStem: string; earthlyBranch: string } {
  // 时支：子时0, 丑时1...
  const hourBranchIndex = hour;
  
  // 时干由日干推算
  const dayStemIndex = HEAVENLY_STEMS.indexOf(dayPillar.heavenlyStem);
  
  // 甲己还加甲，乙庚丙作初...
  const hourStemBase = [0, 2, 4, 6, 8][dayStemIndex % 5];
  const hourStemIndex = (hourStemBase + hour) % 10;
  
  return {
    heavenlyStem: HEAVENLY_STEMS[hourStemIndex],
    earthlyBranch: EARTHLY_BRANCHES[hourBranchIndex],
  };
}

// 分析五行
function analyzeWuxing(bazi: Omit<BaziInfo, "wuxingAnalysis">): WuxingAnalysis {
  const wuxingCount: Record<WuxingElement, number> = {
    金: 0,
    木: 0,
    水: 0,
    火: 0,
    土: 0,
  };

  // 统计天干五行
  const stems = [
    bazi.yearPillar.heavenlyStem,
    bazi.monthPillar.heavenlyStem,
    bazi.dayPillar.heavenlyStem,
    bazi.hourPillar.heavenlyStem,
  ];
  
  stems.forEach((stem) => {
    const element = STEM_WUXING[stem];
    if (element) {
      wuxingCount[element] += 1.5; // 天干权重
    }
  });

  // 统计地支五行（包含藏干）
  const branches = [
    bazi.yearPillar.earthlyBranch,
    bazi.monthPillar.earthlyBranch,
    bazi.dayPillar.earthlyBranch,
    bazi.hourPillar.earthlyBranch,
  ];
  
  branches.forEach((branch) => {
    // 地支本气
    const element = BRANCH_WUXING[branch];
    if (element) {
      wuxingCount[element] += 1;
    }
    
    // 地支藏干
    const hiddenStems = BRANCH_HIDDEN_STEMS[branch] || [];
    hiddenStems.forEach((stem, index) => {
      const hiddenElement = STEM_WUXING[stem];
      if (hiddenElement) {
        // 主气权重高，余气权重低
        wuxingCount[hiddenElement] += index === 0 ? 0.5 : 0.3;
      }
    });
  });

  // 归一化为百分制
  const total = Object.values(wuxingCount).reduce((a, b) => a + b, 0);
  const normalized: Record<WuxingElement, number> = {
    金: Math.round((wuxingCount.金 / total) * 100),
    木: Math.round((wuxingCount.木 / total) * 100),
    水: Math.round((wuxingCount.水 / total) * 100),
    火: Math.round((wuxingCount.火 / total) * 100),
    土: Math.round((wuxingCount.土 / total) * 100),
  };

  // 判断缺失和偏弱
  const missing: WuxingElement[] = [];
  const weak: WuxingElement[] = [];
  const strong: WuxingElement[] = [];

  (Object.entries(normalized) as [WuxingElement, number][]).forEach(([element, value]) => {
    if (value === 0) {
      missing.push(element);
    } else if (value < 10) {
      weak.push(element);
    } else if (value > 30) {
      strong.push(element);
    }
  });

  // 生成建议
  let suggestion = "";
  if (missing.length > 0) {
    suggestion += `八字缺${missing.join("、")}，`;
  }
  if (weak.length > 0) {
    suggestion += `${weak.join("、")}偏弱，`;
  }
  
  const needElements = [...missing, ...weak];
  if (needElements.length > 0) {
    suggestion += `建议名字用字补充${needElements.join("、")}属性，以达到五行平衡。`;
  } else {
    suggestion = "八字五行较为均衡，起名时可根据个人喜好选择用字。";
  }

  return {
    ...normalized,
    missing,
    weak,
    strong,
    suggestion,
  };
}

// 主函数：计算八字
export function calculateBazi(birthDate: string, birthHour?: string): BaziInfo {
  const date = new Date(birthDate);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = birthHour ? parseInt(birthHour, 10) : 6; // 默认卯时

  const yearPillar = getYearPillar(year);
  const monthPillar = getMonthPillar(year, month);
  const dayPillar = getDayPillar(year, month, day);
  const hourPillar = getHourPillar(dayPillar, hour);

  const baziWithoutAnalysis = {
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
  };

  const wuxingAnalysis = analyzeWuxing(baziWithoutAnalysis);

  return {
    ...baziWithoutAnalysis,
    wuxingAnalysis,
  };
}

// 获取五行颜色类名
export function getWuxingColorClass(element: WuxingElement): string {
  const colorMap: Record<WuxingElement, string> = {
    金: "wuxing-metal",
    木: "wuxing-wood",
    水: "wuxing-water",
    火: "wuxing-fire",
    土: "wuxing-earth",
  };
  return colorMap[element] || "";
}
