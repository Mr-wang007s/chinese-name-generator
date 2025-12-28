"use client";

import { BookOpen, Sparkles, Users, Zap } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* 水墨风格背景装饰 */}
      <div className="absolute inset-0 ink-bg" />
      
      {/* 装饰性圆圈 */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-chart-2/5 blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* 主内容 */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* 标签 */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-ink-spread">
          <Sparkles className="w-4 h-4" />
          <span>AI 智能起名助手</span>
        </div>
        
        {/* 主标题 */}
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          为宝宝取一个
          <span className="relative inline-block mx-2">
            <span className="relative z-10 text-primary">好名字</span>
            <span className="absolute bottom-2 left-0 right-0 h-3 bg-accent/30 -rotate-1" />
          </span>
        </h1>
        
        {/* 副标题 */}
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          结合传统文化与现代 AI 技术，从诗词典故、五行八字中
          <br className="hidden md:block" />
          为您的孩子寻找寓意美好、独特优雅的名字
        </p>
        
        {/* CTA 按钮 */}
        <button
          onClick={onGetStarted}
          className="group relative inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-lg shadow-xl shadow-primary/25 hover:shadow-primary/35 hover:scale-105 transition-all duration-300"
        >
          <Zap className="w-5 h-5" />
          开始起名
          <span className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
        
        {/* 特性标签 */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-lg bg-chart-2/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-chart-2" />
            </div>
            <span className="text-sm">父母姓氏融合</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-lg bg-chart-1/10 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-chart-1" />
            </div>
            <span className="text-sm">诗词典故起名</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-lg bg-chart-4/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-chart-4" />
            </div>
            <span className="text-sm">五行八字分析</span>
          </div>
        </div>
      </div>
    </section>
  );
}
