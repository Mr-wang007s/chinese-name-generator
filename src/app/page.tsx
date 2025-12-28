"use client";

import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { FeatureCards } from "@/components/FeatureCards";
import { NameForm } from "@/components/NameForm";
import { NameResults } from "@/components/NameResults";
import { useFavorites } from "@/hooks/useFavorites";
import type { BaziInfo, NameGenerateRequest, NameGenerateType, NameResult } from "@/types";

export default function HomePage() {
  const [selectedType, setSelectedType] = useState<NameGenerateType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<NameResult[]>([]);
  const [baziInfo, setBaziInfo] = useState<BaziInfo | undefined>();
  const [error, setError] = useState<string | null>(null);
  
  const formRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  
  const { favoriteIds, toggleFavorite } = useFavorites();

  const handleGetStarted = () => {
    setSelectedType("parents");
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleSelectType = (type: NameGenerateType) => {
    setSelectedType(type);
    setResults([]);
    setBaziInfo(undefined);
    setError(null);
    
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleSubmit = async (data: NameGenerateRequest) => {
    setIsLoading(true);
    setError(null);
    setResults([]);
    setBaziInfo(undefined);

    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!result.success) {
      setError(result.error || "生成失败，请重试");
      setIsLoading(false);
      return;
    }

    setResults(result.names);
    setBaziInfo(result.baziInfo);
    setIsLoading(false);

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-16">
        {/* 英雄区域 */}
        <HeroSection onGetStarted={handleGetStarted} />
        
        {/* 功能卡片 */}
        <FeatureCards
          selectedType={selectedType}
          onSelectType={handleSelectType}
        />
        
        {/* 起名表单 */}
        {selectedType && (
          <div ref={formRef}>
            <NameForm
              selectedType={selectedType}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>
        )}
        
        {/* 错误提示 */}
        {error && (
          <div className="max-w-2xl mx-auto px-4 py-4">
            <div className="bg-destructive/10 text-destructive rounded-xl p-4 text-center">
              {error}
            </div>
          </div>
        )}
        
        {/* 结果展示 */}
        {results.length > 0 && (
          <div ref={resultsRef}>
            <NameResults
              names={results}
              baziInfo={baziInfo}
              favorites={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
