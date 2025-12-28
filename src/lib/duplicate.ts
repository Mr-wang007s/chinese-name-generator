// 姓氏人口占比数据（基于全国人口普查数据估算，单位：万分比）
const SURNAME_FREQUENCY: Record<string, number> = {
  // 前100大姓
  王: 720, 李: 710, 张: 680, 刘: 510, 陈: 450,
  杨: 320, 赵: 290, 黄: 260, 周: 250, 吴: 240,
  徐: 200, 孙: 190, 胡: 160, 朱: 150, 高: 140,
  林: 140, 何: 130, 郭: 130, 马: 130, 罗: 120,
  梁: 110, 宋: 110, 郑: 100, 谢: 100, 韩: 90,
  唐: 90, 冯: 85, 于: 85, 董: 80, 萧: 80,
  程: 75, 曹: 75, 袁: 70, 邓: 70, 许: 70,
  傅: 65, 沈: 65, 曾: 65, 彭: 60, 吕: 60,
  苏: 55, 卢: 55, 蒋: 55, 蔡: 55, 贾: 50,
  丁: 50, 魏: 50, 薛: 50, 叶: 45, 阎: 45,
  余: 45, 潘: 45, 杜: 45, 戴: 40, 夏: 40,
  钟: 40, 汪: 40, 田: 40, 任: 35, 姜: 35,
  范: 35, 方: 35, 石: 35, 姚: 35, 谭: 30,
  廖: 30, 邹: 30, 熊: 30, 金: 30, 陆: 30,
  郝: 25, 孔: 25, 白: 25, 崔: 25, 康: 25,
  毛: 25, 邱: 25, 秦: 25, 江: 25, 史: 20,
  顾: 20, 侯: 20, 邵: 20, 孟: 20, 龙: 20,
  万: 20, 段: 20, 漕: 18, 钱: 18, 汤: 18,
  尹: 18, 黎: 18, 易: 18, 常: 15, 武: 15,
  乔: 15, 贺: 15, 赖: 15, 龚: 15, 文: 15,
};

// 常用名字用字频率（基于统计数据估算）
const COMMON_CHARACTERS: Record<string, number> = {
  // 高频字（每万人中约有的人数）
  伟: 180, 芳: 170, 娜: 160, 秀英: 150, 敏: 150,
  静: 140, 丽: 140, 强: 130, 磊: 130, 军: 130,
  洋: 120, 勇: 120, 艳: 120, 杰: 120, 娟: 110,
  涛: 110, 明: 110, 超: 100, 秀兰: 100, 霞: 100,
  平: 95, 刚: 95, 桂英: 90, 华: 90, 玲: 90,
  桂兰: 85, 英: 85, 梅: 85, 鑫: 80, 慧: 80,
  婷: 80, 浩: 80, 雪: 75, 琳: 75, 博: 75,
  宇: 75, 欣: 70, 怡: 70, 佳: 70, 雨: 70,
  子: 65, 嘉: 65, 思: 65, 梓: 65, 晨: 60,
  宸: 60, 泽: 60, 睿: 60, 俊: 55, 辰: 55,
  一: 55, 奕: 55, 昊: 50, 轩: 50, 诺: 50,
  萱: 50, 悦: 50, 涵: 50, 语: 45, 若: 45,
  熙: 45, 妍: 45, 彤: 45, 瑶: 40, 璐: 40,
  晗: 40, 琪: 40, 馨: 40, 可: 35, 然: 35,
  航: 35, 皓: 35, 逸: 35, 锦: 30, 瑾: 30,
};

// 中国总人口（用于计算）
const TOTAL_POPULATION = 14_0000_0000;

// 计算名字用字的常用度
function getCharacterFrequency(name: string): number {
  let totalFreq = 0;
  let charCount = 0;

  for (const char of name) {
    const freq = COMMON_CHARACTERS[char];
    if (freq) {
      totalFreq += freq;
      charCount++;
    } else {
      // 未知字符按低频处理
      totalFreq += 5;
      charCount++;
    }
  }

  return charCount > 0 ? totalFreq / charCount : 10;
}

// 计算重名率
export function calculateDuplicateRate(fullName: string): { rate: number; count: number } {
  if (fullName.length < 2) {
    return { rate: 0, count: 0 };
  }

  const surname = fullName.slice(0, 1);
  const givenName = fullName.slice(1);

  // 复姓处理
  const doubleSurnames = ["欧阳", "上官", "司马", "诸葛", "东方", "皇甫", "令狐", "慕容"];
  let actualSurname = surname;
  let actualGivenName = givenName;

  for (const ds of doubleSurnames) {
    if (fullName.startsWith(ds)) {
      actualSurname = ds;
      actualGivenName = fullName.slice(ds.length);
      break;
    }
  }

  // 获取姓氏频率
  const surnameFreq = SURNAME_FREQUENCY[actualSurname] || 5; // 未知姓氏按稀有处理

  // 获取名字用字频率
  const nameFreq = getCharacterFrequency(actualGivenName);

  // 计算重名人数估算
  // 公式：姓氏人口占比 × 名字用字常用度系数 × 调整因子
  const surnameRatio = surnameFreq / 10000;
  const nameRatio = nameFreq / 10000;
  
  // 名字长度影响：两字名重名率更高
  const lengthFactor = actualGivenName.length === 1 ? 1.5 : actualGivenName.length === 2 ? 1 : 0.5;
  
  // 估算重名人数
  let estimatedCount = Math.round(
    TOTAL_POPULATION * surnameRatio * nameRatio * lengthFactor * 0.1
  );

  // 添加随机波动（±20%）
  const randomFactor = 0.8 + Math.random() * 0.4;
  estimatedCount = Math.round(estimatedCount * randomFactor);

  // 确保合理范围
  estimatedCount = Math.max(100, Math.min(estimatedCount, 500000));

  // 计算重名率（每万人）
  const rate = (estimatedCount / TOTAL_POPULATION) * 10000;

  return {
    rate: Math.round(rate * 100) / 100,
    count: estimatedCount,
  };
}

// 获取重名率等级描述
export function getDuplicateRateLevel(count: number): {
  level: "low" | "medium" | "high" | "very-high";
  description: string;
  color: string;
} {
  if (count < 5000) {
    return {
      level: "low",
      description: "非常独特",
      color: "text-green-600",
    };
  } else if (count < 20000) {
    return {
      level: "medium",
      description: "较为独特",
      color: "text-blue-600",
    };
  } else if (count < 100000) {
    return {
      level: "high",
      description: "较为常见",
      color: "text-amber-600",
    };
  } else {
    return {
      level: "very-high",
      description: "非常常见",
      color: "text-red-600",
    };
  }
}

// 格式化重名人数
export function formatDuplicateCount(count: number): string {
  if (count >= 10000) {
    return `约${Math.round(count / 10000)}万人`;
  } else if (count >= 1000) {
    return `约${(count / 1000).toFixed(1)}千人`;
  } else {
    return `约${count}人`;
  }
}
