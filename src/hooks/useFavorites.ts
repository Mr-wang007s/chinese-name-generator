"use client";

import { useState, useEffect, useCallback } from "react";
import type { FavoriteName, NameResult } from "@/types";

const STORAGE_KEY = "chinese-name-generator-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteName[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 从 localStorage 加载收藏
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
    setIsLoaded(true);
  }, []);

  // 保存到 localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
  }, [favorites, isLoaded]);

  // 切换收藏状态
  const toggleFavorite = useCallback((name: NameResult) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === name.id);
      if (exists) {
        return prev.filter((f) => f.id !== name.id);
      } else {
        return [...prev, { ...name, savedAt: Date.now() }];
      }
    });
  }, []);

  // 移除收藏
  const removeFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  // 检查是否已收藏
  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites]
  );

  // 获取收藏 ID 列表
  const favoriteIds = favorites.map((f) => f.id);

  return {
    favorites,
    favoriteIds,
    toggleFavorite,
    removeFavorite,
    isFavorite,
    isLoaded,
  };
}
