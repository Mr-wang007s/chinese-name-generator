import { NextRequest, NextResponse } from "next/server";
import { generateNames } from "@/lib/ai";
import { calculateBazi } from "@/lib/bazi";
import type { NameGenerateRequest, NameGenerateResponse } from "@/types";

export async function POST(request: NextRequest) {
  const body: NameGenerateRequest = await request.json();

  const { type, surname, gender, motherSurname, birthDate, birthTime, preferences } = body;

  // 验证必填字段
  if (!surname || !gender || !type) {
    return NextResponse.json<NameGenerateResponse>(
      { success: false, names: [], error: "缺少必填参数" },
      { status: 400 }
    );
  }

  // 八字起名需要出生日期
  if (type === "bazi" && !birthDate) {
    return NextResponse.json<NameGenerateResponse>(
      { success: false, names: [], error: "八字起名需要提供出生日期" },
      { status: 400 }
    );
  }

  // 计算八字（如果是八字起名）
  let baziInfo;
  let wuxingAnalysis;
  
  if (type === "bazi" && birthDate) {
    baziInfo = calculateBazi(birthDate, birthTime);
    wuxingAnalysis = baziInfo.wuxingAnalysis;
  }

  // 调用 AI 生成名字
  const names = await generateNames({
    type,
    surname,
    gender,
    motherSurname,
    wuxingAnalysis,
    preferences,
  });

  return NextResponse.json<NameGenerateResponse>({
    success: true,
    names,
    baziInfo,
  });
}
