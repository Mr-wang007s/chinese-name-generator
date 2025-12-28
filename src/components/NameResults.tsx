"use client";

import { useState } from "react";
import { NameCard } from "./NameCard";
import { NameDetailDialog } from "./NameDetailDialog";
import { BaziDisplay } from "./BaziDisplay";
import type { BaziInfo, NameResult } from "@/types";

interface NameResultsProps {
  names: NameResult[];
  baziInfo?: BaziInfo;
  favorites: string[];
  onToggleFavorite: (name: NameResult) => void;
}

export function NameResults({ names, baziInfo, favorites, onToggleFavorite }: NameResultsProps) {
  const [selectedName, setSelectedName] = useState<NameResult | null>(null);

  if (names.length === 0) {
    return null;
  }

  return (
    <section className="py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* 八字分析展示 */}
        {baziInfo && (
          <div className="max-w-md mx-auto animate-ink-spread">
            <BaziDisplay baziInfo={baziInfo} />
          </div>
        )}

        {/* 结果标题 */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            为您推荐以下名字
          </h2>
          <p className="text-muted-foreground">
            点击卡片查看详情，点击爱心收藏心仪的名字
          </p>
        </div>

        {/* 名字卡片网格 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {names.map((name, index) => (
            <div
              key={name.id}
              className="animate-ink-spread"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <NameCard
                name={name}
                isFavorite={favorites.includes(name.id)}
                onToggleFavorite={onToggleFavorite}
                onViewDetail={setSelectedName}
              />
            </div>
          ))}
        </div>

        {/* 名字详情弹窗 */}
        <NameDetailDialog
          name={selectedName}
          isOpen={!!selectedName}
          onClose={() => setSelectedName(null)}
          isFavorite={selectedName ? favorites.includes(selectedName.id) : false}
          onToggleFavorite={onToggleFavorite}
        />
      </div>
    </section>
  );
}
