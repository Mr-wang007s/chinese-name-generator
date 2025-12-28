"use client";

import { useState } from "react";
import { ArrowLeft, Heart, Trash2 } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NameDetailDialog } from "@/components/NameDetailDialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";
import { formatDuplicateCount, getDuplicateRateLevel } from "@/lib/duplicate";
import type { FavoriteName, WuxingElement } from "@/types";

const WUXING_BADGE_COLORS: Record<WuxingElement, string> = {
  金: "bg-slate-500/10 text-slate-700 border-slate-300",
  木: "bg-green-500/10 text-green-700 border-green-300",
  水: "bg-blue-500/10 text-blue-700 border-blue-300",
  火: "bg-red-500/10 text-red-700 border-red-300",
  土: "bg-amber-500/10 text-amber-700 border-amber-300",
};

export default function FavoritesPage() {
  const { favorites, toggleFavorite, removeFavorite, favoriteIds } = useFavorites();
  const [selectedName, setSelectedName] = useState<FavoriteName | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16">
        {/* 页面标题 */}
        <section className="py-8 px-4 border-b">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">我的收藏</h1>
                <p className="text-sm text-muted-foreground">
                  已收藏 {favorites.length} 个名字
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 收藏列表 */}
        <section className="py-8 px-4">
          <div className="max-w-5xl mx-auto">
            {favorites.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  还没有收藏的名字
                </h3>
                <p className="text-muted-foreground mb-6">
                  去首页生成一些名字，点击爱心收藏心仪的名字吧
                </p>
                <Link href="/">
                  <Button>开始起名</Button>
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((name) => {
                  const duplicateLevel = getDuplicateRateLevel(name.duplicateCount);
                  
                  return (
                    <Card
                      key={name.id}
                      className="group relative overflow-hidden card-hover cursor-pointer border-2 hover:border-primary/30"
                      onClick={() => setSelectedName(name)}
                    >
                      {/* 删除按钮 */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFavorite(name.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>

                      <CardContent className="pt-6 pb-4">
                        {/* 名字展示 */}
                        <div className="text-center mb-4">
                          <h3 className="text-3xl font-bold text-foreground tracking-wider mb-1">
                            {name.fullName}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            评分 {name.score} 分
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

                        {/* 寓意 */}
                        <p className="text-sm text-muted-foreground text-center line-clamp-2 mb-3">
                          {name.meaning}
                        </p>

                        {/* 重名率 */}
                        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                          <span className={duplicateLevel.color}>
                            {duplicateLevel.description}
                          </span>
                          <span>·</span>
                          <span>全国{formatDuplicateCount(name.duplicateCount)}同名</span>
                        </div>

                        {/* 收藏时间 */}
                        <p className="text-xs text-muted-foreground/60 text-center mt-3">
                          收藏于 {new Date(name.savedAt).toLocaleDateString("zh-CN")}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 名字详情弹窗 */}
        <NameDetailDialog
          name={selectedName}
          isOpen={!!selectedName}
          onClose={() => setSelectedName(null)}
          isFavorite={selectedName ? favoriteIds.includes(selectedName.id) : false}
          onToggleFavorite={toggleFavorite}
        />
      </main>
      
      <Footer />
    </div>
  );
}
