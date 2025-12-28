"use client";

import { BookOpen, Sparkles, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { NameGenerateType } from "@/types";

interface FeatureCardsProps {
  selectedType: NameGenerateType | null;
  onSelectType: (type: NameGenerateType) => void;
}

const features = [
  {
    type: "parents" as NameGenerateType,
    icon: Users,
    title: "父母姓氏起名",
    description: "融合父母双方姓氏特点，生成独特且有意义的名字组合",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
    borderColor: "border-blue-500/30",
  },
  {
    type: "poetry" as NameGenerateType,
    icon: BookOpen,
    title: "诗词典故起名",
    description: "从唐诗宋词、经典典故中提取优美字词，赋予名字文化底蕴",
    gradient: "from-rose-500/20 to-orange-500/20",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600",
    borderColor: "border-rose-500/30",
  },
  {
    type: "bazi" as NameGenerateType,
    icon: Sparkles,
    title: "五行八字起名",
    description: "根据出生日期计算八字，分析五行缺失，推荐补充相应属性的名字",
    gradient: "from-amber-500/20 to-yellow-500/20",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
    borderColor: "border-amber-500/30",
  },
];

export function FeatureCards({ selectedType, onSelectType }: FeatureCardsProps) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            选择起名方式
          </h2>
          <p className="text-muted-foreground">
            根据您的需求，选择最适合的起名方式
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isSelected = selectedType === feature.type;
            
            return (
              <Card
                key={feature.type}
                onClick={() => onSelectType(feature.type)}
                className={`
                  relative cursor-pointer overflow-hidden card-hover
                  ${isSelected 
                    ? `ring-2 ring-primary shadow-lg ${feature.borderColor}` 
                    : 'hover:border-border/80'
                  }
                `}
              >
                {/* 背景渐变 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-50`} />
                
                {/* 选中指示器 */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                
                <CardHeader className="relative">
                  <div className={`w-14 h-14 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
