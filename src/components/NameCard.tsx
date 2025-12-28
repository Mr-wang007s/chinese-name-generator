"use client";

import { Heart, Sparkles, BookOpen, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { NameResult, WuxingElement } from "@/types";
import { formatDuplicateCount, getDuplicateRateLevel } from "@/lib/duplicate";

interface NameCardProps {
  name: NameResult;
  isFavorite: boolean;
  onToggleFavorite: (name: NameResult) => void;
  onViewDetail: (name: NameResult) => void;
}

const WUXING_BADGE_COLORS: Record<WuxingElement, string> = {
  金: "bg-slate-500/10 text-slate-700 border-slate-300",
  木: "bg-green-500/10 text-green-700 border-green-300",
  水: "bg-blue-500/10 text-blue-700 border-blue-300",
  火: "bg-red-500/10 text-red-700 border-red-300",
  土: "bg-amber-500/10 text-amber-700 border-amber-300",
};

export function NameCard({ name, isFavorite, onToggleFavorite, onViewDetail }: NameCardProps) {
  const duplicateLevel = getDuplicateRateLevel(name.duplicateCount);
  const duplicatePercent = Math.min((name.duplicateCount / 100000) * 100, 100);

  return (
    <Card 
      className="group relative overflow-hidden card-hover cursor-pointer border-2 hover:border-primary/30"
      onClick={() => onViewDetail(name)}
    >
      {/* 评分标签 */}
      <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
        <Sparkles className="w-3 h-3" />
        {name.score}分
      </div>

      {/* 收藏按钮 */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 h-8 w-8 rounded-full"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(name);
        }}
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"
          }`}
        />
      </Button>

      <CardContent className="pt-12 pb-4">
        {/* 名字展示 */}
        <div className="text-center mb-4">
          <h3 className="text-3xl font-bold text-foreground tracking-wider mb-1">
            {name.fullName}
          </h3>
          <p className="text-sm text-muted-foreground">
            {name.surname} · {name.givenName}
          </p>
        </div>

        {/* 五行标签 */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {name.wuxing.map((element, index) => (
            <Badge
              key={index}
              variant="outline"
              className={`${WUXING_BADGE_COLORS[element as WuxingElement] || ""}`}
            >
              {element}
            </Badge>
          ))}
        </div>

        {/* 来源标识 */}
        {name.poetrySource && (
          <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-4">
            <BookOpen className="w-3 h-3" />
            <span>{name.poetrySource}</span>
          </div>
        )}

        {/* 寓意 */}
        <p className="text-sm text-muted-foreground text-center line-clamp-2 mb-4 min-h-[40px]">
          {name.meaning}
        </p>

        {/* 重名率 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground flex items-center gap-1">
              <Users className="w-3 h-3" />
              重名率
            </span>
            <span className={`font-medium ${duplicateLevel.color}`}>
              {duplicateLevel.description}
            </span>
          </div>
          <Progress value={duplicatePercent} className="h-1.5" />
          <p className="text-xs text-center text-muted-foreground">
            全国{formatDuplicateCount(name.duplicateCount)}同名
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
