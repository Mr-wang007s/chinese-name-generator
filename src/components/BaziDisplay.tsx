"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { BaziInfo, WuxingElement } from "@/types";

interface BaziDisplayProps {
  baziInfo: BaziInfo;
}

const WUXING_COLORS: Record<WuxingElement, { bg: string; text: string; border: string }> = {
  金: { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-300" },
  木: { bg: "bg-green-100", text: "text-green-700", border: "border-green-300" },
  水: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
  火: { bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
  土: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-300" },
};

const WUXING_PROGRESS_COLORS: Record<WuxingElement, string> = {
  金: "[&>div]:bg-slate-500",
  木: "[&>div]:bg-green-500",
  水: "[&>div]:bg-blue-500",
  火: "[&>div]:bg-red-500",
  土: "[&>div]:bg-amber-500",
};

export function BaziDisplay({ baziInfo }: BaziDisplayProps) {
  const { yearPillar, monthPillar, dayPillar, hourPillar, wuxingAnalysis } = baziInfo;

  const pillars = [
    { label: "年柱", pillar: yearPillar },
    { label: "月柱", pillar: monthPillar },
    { label: "日柱", pillar: dayPillar },
    { label: "时柱", pillar: hourPillar },
  ];

  const wuxingElements: WuxingElement[] = ["金", "木", "水", "火", "土"];

  return (
    <Card className="border-2 shadow-lg overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 pb-4">
        <CardTitle className="text-xl font-bold text-center">八字五行分析</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {/* 四柱八字展示 */}
        <div className="grid grid-cols-4 gap-3">
          {pillars.map(({ label, pillar }) => (
            <div key={label} className="text-center">
              <div className="text-xs text-muted-foreground mb-2">{label}</div>
              <div className="bg-gradient-to-b from-card to-muted/30 rounded-xl p-3 border shadow-sm">
                <div className="text-2xl font-bold text-primary mb-1">
                  {pillar.heavenlyStem}
                </div>
                <div className="w-8 h-px bg-border mx-auto my-2" />
                <div className="text-2xl font-bold text-foreground">
                  {pillar.earthlyBranch}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 五行分布 */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">五行分布</h4>
          <div className="space-y-3">
            {wuxingElements.map((element) => {
              const value = wuxingAnalysis[element];
              const colors = WUXING_COLORS[element];
              const progressColor = WUXING_PROGRESS_COLORS[element];
              const isMissing = wuxingAnalysis.missing.includes(element);
              const isWeak = wuxingAnalysis.weak.includes(element);
              const isStrong = wuxingAnalysis.strong.includes(element);

              return (
                <div key={element} className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${colors.bg} ${colors.text} border ${colors.border}`}
                  >
                    {element}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">
                        {isMissing && <span className="text-destructive font-medium">缺失</span>}
                        {isWeak && !isMissing && <span className="text-amber-600 font-medium">偏弱</span>}
                        {isStrong && <span className="text-green-600 font-medium">旺盛</span>}
                        {!isMissing && !isWeak && !isStrong && <span>正常</span>}
                      </span>
                      <span className="text-sm font-medium">{value}%</span>
                    </div>
                    <Progress value={value} className={`h-2 ${progressColor}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 五行建议 */}
        <div className="bg-muted/50 rounded-xl p-4">
          <h4 className="font-semibold text-foreground mb-2">起名建议</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {wuxingAnalysis.suggestion}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
