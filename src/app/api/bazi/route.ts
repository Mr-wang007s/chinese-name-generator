import { NextRequest, NextResponse } from "next/server";
import { calculateBazi } from "@/lib/bazi";
import type { BaziInfo } from "@/types";

interface BaziRequest {
  birthDate: string;
  birthTime?: string;
}

interface BaziResponse {
  success: boolean;
  baziInfo?: BaziInfo;
  error?: string;
}

export async function POST(request: NextRequest) {
  const body: BaziRequest = await request.json();

  const { birthDate, birthTime } = body;

  if (!birthDate) {
    return NextResponse.json<BaziResponse>(
      { success: false, error: "请提供出生日期" },
      { status: 400 }
    );
  }

  const baziInfo = calculateBazi(birthDate, birthTime);

  return NextResponse.json<BaziResponse>({
    success: true,
    baziInfo,
  });
}
