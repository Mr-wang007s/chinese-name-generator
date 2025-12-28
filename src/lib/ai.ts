import { createDeepSeek } from "@ai-sdk/deepseek";
import { generateText } from "ai";
import type { Gender, NameGenerateType, NameResult, WuxingAnalysis } from "@/types";
import { getNameGeneratePrompt } from "./prompts";
import { calculateDuplicateRate } from "./duplicate";

const deepseek = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY ?? "",
});

interface GenerateNamesOptions {
  type: NameGenerateType;
  surname: string;
  gender: Gender;
  motherSurname?: string;
  wuxingAnalysis?: WuxingAnalysis;
  preferences?: string;
}

export async function generateNames(options: GenerateNamesOptions): Promise<NameResult[]> {
  const { type, surname, gender, motherSurname, wuxingAnalysis, preferences } = options;

  const prompt = getNameGeneratePrompt(type, surname, gender, {
    motherSurname,
    wuxingAnalysis,
    preferences,
  });

  const { text } = await generateText({
    model: deepseek("deepseek-chat"),
    prompt,
    temperature: 0.8,
    maxTokens: 2000,
  });

  // 解析 AI 返回的 JSON
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    console.error("Failed to parse AI response:", text);
    throw new Error("AI 返回格式错误");
  }

  const parsed = JSON.parse(jsonMatch[0]);
  
  if (!parsed.names || !Array.isArray(parsed.names)) {
    throw new Error("AI 返回数据格式错误");
  }

  // 转换为 NameResult 格式并计算重名率
  const results: NameResult[] = parsed.names.map((name: {
    givenName: string;
    meaning: string;
    wuxing: string[];
    wuxingDetail: string;
    poetrySource?: string;
    poetryContent?: string;
    score: number;
  }, index: number) => {
    const fullName = surname + name.givenName;
    const duplicateInfo = calculateDuplicateRate(fullName);

    return {
      id: `name-${Date.now()}-${index}`,
      fullName,
      surname,
      givenName: name.givenName,
      meaning: name.meaning,
      wuxing: name.wuxing,
      wuxingDetail: name.wuxingDetail,
      poetrySource: name.poetrySource,
      poetryContent: name.poetryContent,
      duplicateRate: duplicateInfo.rate,
      duplicateCount: duplicateInfo.count,
      score: name.score,
    };
  });

  return results;
}
