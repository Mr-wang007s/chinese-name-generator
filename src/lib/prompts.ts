import type { Gender, NameGenerateType, WuxingAnalysis } from "@/types";

export function getNameGeneratePrompt(
  type: NameGenerateType,
  surname: string,
  gender: Gender,
  options: {
    motherSurname?: string;
    wuxingAnalysis?: WuxingAnalysis;
    preferences?: string;
  } = {}
): string {
  const genderText = gender === "male" ? "男孩" : "女孩";
  const { motherSurname, wuxingAnalysis, preferences } = options;

  let basePrompt = `你是一位精通中国传统文化、诗词典故和姓名学的起名专家。请为姓"${surname}"的${genderText}起5个优美的名字。\n\n`;

  // 根据起名类型添加特定指导
  switch (type) {
    case "parents":
      basePrompt += `起名方式：父母姓氏融合起名\n`;
      if (motherSurname) {
        basePrompt += `母亲姓氏：${motherSurname}\n`;
        basePrompt += `要求：名字可以巧妙融合或呼应母亲的姓氏"${motherSurname}"，体现家庭和睦的寓意。\n`;
      }
      break;

    case "poetry":
      basePrompt += `起名方式：诗词典故起名\n`;
      basePrompt += `要求：每个名字都必须出自唐诗、宋词、诗经、楚辞等经典古诗词，并注明具体出处和原句。\n`;
      break;

    case "bazi":
      basePrompt += `起名方式：五行八字起名\n`;
      if (wuxingAnalysis) {
        basePrompt += `五行分析结果：\n`;
        basePrompt += `- 金：${wuxingAnalysis.金}分\n`;
        basePrompt += `- 木：${wuxingAnalysis.木}分\n`;
        basePrompt += `- 水：${wuxingAnalysis.水}分\n`;
        basePrompt += `- 火：${wuxingAnalysis.火}分\n`;
        basePrompt += `- 土：${wuxingAnalysis.土}分\n`;
        if (wuxingAnalysis.missing.length > 0) {
          basePrompt += `- 缺失五行：${wuxingAnalysis.missing.join("、")}\n`;
        }
        if (wuxingAnalysis.weak.length > 0) {
          basePrompt += `- 偏弱五行：${wuxingAnalysis.weak.join("、")}\n`;
        }
        basePrompt += `要求：名字用字应补充缺失或偏弱的五行属性，达到五行平衡。\n`;
      }
      break;
  }

  // 添加用户偏好
  if (preferences) {
    basePrompt += `\n用户偏好：${preferences}\n`;
  }

  // 通用要求
  basePrompt += `
通用要求：
1. 名字要朗朗上口，音韵和谐
2. 避免生僻字和不吉利的谐音
3. 寓意积极向上，符合${genderText}气质
4. 字形美观，书写方便

请严格按照以下JSON格式返回结果，不要添加任何其他内容：
{
  "names": [
    {
      "givenName": "名字（不含姓）",
      "meaning": "名字的整体寓意解释（50-100字）",
      "wuxing": ["字1五行属性", "字2五行属性"],
      "wuxingDetail": "五行属性详细说明",
      "poetrySource": "诗词出处（如有）",
      "poetryContent": "原诗句内容（如有）",
      "score": 评分（85-98之间的整数）
    }
  ]
}

五行属性只能是：金、木、水、火、土 这五个字之一。
`;

  return basePrompt;
}
