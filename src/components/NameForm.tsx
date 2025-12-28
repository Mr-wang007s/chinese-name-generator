"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Gender, NameGenerateRequest, NameGenerateType } from "@/types";

interface NameFormProps {
  selectedType: NameGenerateType;
  onSubmit: (data: NameGenerateRequest) => void;
  isLoading: boolean;
}

const BIRTH_HOURS = [
  { value: "0", label: "子时 (23:00-01:00)" },
  { value: "1", label: "丑时 (01:00-03:00)" },
  { value: "2", label: "寅时 (03:00-05:00)" },
  { value: "3", label: "卯时 (05:00-07:00)" },
  { value: "4", label: "辰时 (07:00-09:00)" },
  { value: "5", label: "巳时 (09:00-11:00)" },
  { value: "6", label: "午时 (11:00-13:00)" },
  { value: "7", label: "未时 (13:00-15:00)" },
  { value: "8", label: "申时 (15:00-17:00)" },
  { value: "9", label: "酉时 (17:00-19:00)" },
  { value: "10", label: "戌时 (19:00-21:00)" },
  { value: "11", label: "亥时 (21:00-23:00)" },
];

export function NameForm({ selectedType, onSubmit, isLoading }: NameFormProps) {
  const [surname, setSurname] = useState("");
  const [motherSurname, setMotherSurname] = useState("");
  const [gender, setGender] = useState<Gender>("male");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [preferences, setPreferences] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!surname.trim()) {
      return;
    }

    const request: NameGenerateRequest = {
      type: selectedType,
      surname: surname.trim(),
      gender,
      preferences: preferences.trim() || undefined,
    };

    if (selectedType === "parents" && motherSurname.trim()) {
      request.motherSurname = motherSurname.trim();
    }

    if (selectedType === "bazi") {
      if (!birthDate) {
        return;
      }
      request.birthDate = birthDate;
      request.birthTime = birthTime || undefined;
    }

    onSubmit(request);
  };

  const getFormTitle = () => {
    switch (selectedType) {
      case "parents":
        return "父母姓氏起名";
      case "poetry":
        return "诗词典故起名";
      case "bazi":
        return "五行八字起名";
    }
  };

  const getFormDescription = () => {
    switch (selectedType) {
      case "parents":
        return "输入父母双方姓氏，AI 将为您生成融合双方特点的名字";
      case "poetry":
        return "从唐诗宋词中寻找灵感，为宝宝取一个富有诗意的名字";
      case "bazi":
        return "根据出生日期计算八字五行，推荐补充相应属性的名字";
    }
  };

  return (
    <section className="py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="border-2 shadow-xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold text-foreground">
              {getFormTitle()}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              {getFormDescription()}
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 姓氏输入 */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="surname" className="text-sm font-medium">
                    {selectedType === "parents" ? "父亲姓氏" : "姓氏"} <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="surname"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    placeholder="请输入姓氏"
                    maxLength={2}
                    className="h-12"
                    required
                  />
                </div>
                
                {selectedType === "parents" && (
                  <div className="space-y-2">
                    <Label htmlFor="motherSurname" className="text-sm font-medium">
                      母亲姓氏
                    </Label>
                    <Input
                      id="motherSurname"
                      value={motherSurname}
                      onChange={(e) => setMotherSurname(e.target.value)}
                      placeholder="请输入姓氏（可选）"
                      maxLength={2}
                      className="h-12"
                    />
                  </div>
                )}
              </div>

              {/* 性别选择 */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">宝宝性别</Label>
                <RadioGroup
                  value={gender}
                  onValueChange={(v) => setGender(v as Gender)}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="cursor-pointer">男宝宝</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="cursor-pointer">女宝宝</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* 八字起名特有字段 */}
              {selectedType === "bazi" && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="birthDate" className="text-sm font-medium">
                      出生日期 <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthTime" className="text-sm font-medium">
                      出生时辰
                    </Label>
                    <Select value={birthTime} onValueChange={setBirthTime}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="选择时辰（可选）" />
                      </SelectTrigger>
                      <SelectContent>
                        {BIRTH_HOURS.map((hour) => (
                          <SelectItem key={hour.value} value={hour.value}>
                            {hour.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* 偏好描述 */}
              <div className="space-y-2">
                <Label htmlFor="preferences" className="text-sm font-medium">
                  起名偏好（可选）
                </Label>
                <Textarea
                  id="preferences"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="例如：希望名字有阳光、积极的寓意；喜欢带有自然元素的字..."
                  className="min-h-[100px] resize-none"
                  maxLength={200}
                />
                <p className="text-xs text-muted-foreground text-right">
                  {preferences.length}/200
                </p>
              </div>

              {/* 提交按钮 */}
              <Button
                type="submit"
                disabled={isLoading || !surname.trim() || (selectedType === "bazi" && !birthDate)}
                className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    AI 正在为您起名...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    开始生成名字
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
