"use client";

import { Heart, Copy, BookOpen, Sparkles, Users, Check } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { NameResult, WuxingElement } from "@/types";
import { formatDuplicateCount, getDuplicateRateLevel } from "@/lib/duplicate";

interface NameDetailDialogProps {
  name: NameResult | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (name: NameResult) => void;
}

const WUXING_BADGE_COLORS: Record<WuxingElement, string> = {
  金: "bg-slate-500/10 text-slate-700 border-slate-300",
  木: "bg-green-500/10 text-green-700 border-green-300",
  水: "bg-blue-500/10 text-blue-700 border-blue-300",
  火: "bg-red-500/10 text-red-700 border-red-300",
  土: "bg-amber-500/10 text-amber-700 border-amber-300",
};

export function NameDetailDialog({
  name,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}: NameDetailDialogProps) {
  const [copied, setCopied] = useState(false);

  if (!name) return null;

  const duplicateLevel = getDuplicateRateLevel(name.duplicateCount);
  const duplicatePercent = Math.min((name.duplicateCount / 100000) * 100, 100);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(name.fullName);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="sr-only">名字详情</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* 名字展示 */}
          <div className="text-center py-6 bg-gradient-to-b from-primary/5 to-transparent rounded-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              综合评分 {name.score} 分
            </div>
            <h2 className="text-5xl font-bold text-foreground tracking-widest mb-2">
              {name.fullName}
            </h2>
            <p className="text-muted-foreground">
              {name.surname} · {name.givenName}
            </p>
          </div>

          {/* 操作按钮 */}
          <div className="flex items-center justify-center gap-3">
            <Button
              variant={isFavorite ? "default" : "outline"}
              size="sm"
              onClick={() => onToggleFavorite(name)}
              className="gap-2"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
              {isFavorite ? "已收藏" : "收藏"}
            </Button>
            <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2">
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  已复制
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  复制名字
                </>
              )}
            </Button>
          </div>

          {/* 五行属性 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">五行属性</h4>
            <div className="flex items-center gap-2">
              {name.wuxing.map((element, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className={`text-sm px-3 py-1 ${WUXING_BADGE_COLORS[element as WuxingElement] || ""}`}
                >
                  {element}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{name.wuxingDetail}</p>
          </div>

          {/* 寓意解释 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">寓意解释</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {name.meaning}
            </p>
          </div>

          {/* 诗词出处 */}
          {name.poetrySource && (
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                诗词出处
              </h4>
              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm font-medium text-foreground mb-1">
                  {name.poetrySource}
                </p>
                {name.poetryContent && (
                  <p className="text-sm text-muted-foreground italic">
                    「{name.poetryContent}」
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 重名率 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <Users className="w-4 h-4" />
              重名率分析
            </h4>
            <div className="bg-muted/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">独特程度</span>
                <span className={`font-semibold ${duplicateLevel.color}`}>
                  {duplicateLevel.description}
                </span>
              </div>
              <Progress value={duplicatePercent} className="h-2" />
              <p className="text-sm text-center text-muted-foreground">
                预估全国约有 <span className="font-semibold text-foreground">{formatDuplicateCount(name.duplicateCount)}</span> 同名
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
