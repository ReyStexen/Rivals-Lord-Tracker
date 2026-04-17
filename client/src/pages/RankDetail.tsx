'use client';

import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { RANK_TIERS, HEROES } from "@shared/proficiency";
import { trpc } from "@/lib/trpc";
import { useMemo } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function RankDetail() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  // Fetch hero progress
  const { data: heroProgress, isLoading: progressLoading } = trpc.heroes.myProgress.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Calculate stats - must be before conditional returns
  const trackedHeroes = heroProgress || [];
  const avgLevel = useMemo(() => {
    if (!trackedHeroes.length) return 0;
    const tracked = trackedHeroes.filter((h: any) => h.hasProgress);
    if (!tracked.length) return 0;
    return Math.round((tracked.reduce((sum: number, h: any) => sum + h.level, 0) / tracked.length) * 10) / 10;
  }, [trackedHeroes]);

  if (!user || progressLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Loading...</p>
      </div>
    );
  }

  // Find current rank tier
  const currentRankTier = RANK_TIERS.find((tier: any) => avgLevel >= tier.minLevel && avgLevel <= tier.maxLevel);
  const currentRankIndex = RANK_TIERS.findIndex((tier: any) => tier.name === currentRankTier?.name) || 0;

  // Get gradient style matching Dashboard exactly
  const getGradientStyle = (rankName: string): string => {
    const colorMap: Record<string, string> = {
      "Agent": "linear-gradient(to right, #3d3a2e, #8f7c5d)",
      "Knight": "linear-gradient(to right, #4a5563, #b4c1cb)",
      "Captain": "linear-gradient(to right, #3d5460, #93c0c7)",
      "Centurion": "linear-gradient(to right, #3d5578, #97bbe8)",
      "Lord": "linear-gradient(to right, #5a4620, #d5a85f)",
      "Count": "linear-gradient(to right, #3d5f62, #92c8cc)",
      "Colonel": "linear-gradient(to right, #2d4060, #77aed2)",
      "Warrior": "linear-gradient(to right, #4d2d5e, #c882ee)",
      "Elite": "linear-gradient(to right, #6a3118, #e98754)",
      "Guardian": "linear-gradient(to right, #5a3060, #e380d8)",
      "Champion": "linear-gradient(to right, #6d1a1d, #fc9900)"
    };
    return colorMap[rankName] || colorMap["Agent"];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/dashboard")}
            className="text-foreground hover:bg-accent"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Account Rank</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Expanded Rank Card - Keep all content, remove black bars */}
            <div
              className="rounded-lg p-6 text-white"
              style={{
                backgroundImage: getGradientStyle(currentRankTier?.name || "Agent")
              }}
        >
          <div className="px-6 py-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-5xl font-bold mb-2">{Math.floor(avgLevel)}</div>
                <div className="text-2xl font-semibold opacity-90">{currentRankTier?.name || "Agent"}</div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-75 mb-1">Average Level</div>
                <div className="text-3xl font-bold">{avgLevel}</div>
              </div>
            </div>

            {/* Progress info */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress to Level {Math.floor(avgLevel) + 1}</span>
                <span className="font-semibold">
                  {Math.round(((avgLevel % 1) * 100))}%
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-white h-full transition-all duration-300"
                  style={{ width: `${(avgLevel % 1) * 100}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/20">
              <div>
                <div className="text-sm opacity-75">Heroes Tracked</div>
                <div className="text-2xl font-bold">{trackedHeroes.length} / {HEROES.length}</div>
              </div>
              <div>
                <div className="text-sm opacity-75">Highest Hero</div>
                <div className="text-lg font-bold">
                  {trackedHeroes.length > 0
                    ? `Level ${Math.max(...trackedHeroes.filter((h: any) => h.hasProgress).map((h: any) => h.level))}`
                    : "None"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rank Tier Progression */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">Rank Progression</h2>
          
          <div className="bg-card border border-border rounded-lg p-6">
            {/* Tier Grid - 6 on top, 6 on bottom */}
            <div className="space-y-6">
              {/* Top Row - First 6 tiers */}
              <div className="grid grid-cols-6 gap-3">
                {RANK_TIERS.slice(0, 6).map((tier: any, index: number) => {
                  // Special case: if at level 70, Champion (level 50) is passed, not current
                  const isCurrentRank = avgLevel >= 70 && tier.minLevel === 50
                    ? false
                    : avgLevel >= tier.minLevel && avgLevel <= tier.maxLevel;
                  const isPassed = avgLevel > tier.maxLevel || (avgLevel >= 70 && tier.minLevel === 50);
                  const isFuture = avgLevel < tier.minLevel;
                  
                  return (
                    <div key={tier.name} className="flex flex-col items-center gap-2">
                      {/* Badge */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                          isCurrentRank
                            ? "ring-2 ring-offset-2 ring-offset-background ring-yellow-500 scale-105"
                            : isPassed
                            ? "opacity-75"
                            : "opacity-40"
                        }`}
                        style={{
                          backgroundImage: isCurrentRank
                            ? getGradientStyle(tier.name)
                            : isPassed
                            ? "linear-gradient(135deg, #4a4a4a, #2a2a2a)"
                            : "linear-gradient(135deg, #2a2a2a, #1a1a1a)"
                        }}
                      >
                        <span className="text-white text-xs text-center">
                          {tier.minLevel}
                        </span>
                      </div>
                      
                      {/* Label */}
                      <div className={`text-xs font-semibold text-center truncate w-full ${
                        isCurrentRank ? "text-yellow-500" : "text-foreground/70"
                      }`}>
                        {tier.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Row - Last 5 tiers + Level 70 completion circle */}
              <div className="grid grid-cols-6 gap-3">
                {RANK_TIERS.slice(6, 11).map((tier: any, index: number) => {
                  // Special case: if at level 70, Champion (level 50) is passed, not current
                  const isCurrentRank = avgLevel >= 70 && tier.minLevel === 50
                    ? false
                    : avgLevel >= tier.minLevel && avgLevel <= tier.maxLevel;
                  const isPassed = avgLevel > tier.maxLevel || (avgLevel >= 70 && tier.minLevel === 50);
                  const isFuture = avgLevel < tier.minLevel;
                  
                  return (
                    <div key={tier.name} className="flex flex-col items-center gap-2">
                      {/* Badge */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                          isCurrentRank
                            ? "ring-2 ring-offset-2 ring-offset-background ring-yellow-500 scale-105"
                            : isPassed
                            ? "opacity-75"
                            : "opacity-40"
                        }`}
                        style={{
                          backgroundImage: isCurrentRank
                            ? getGradientStyle(tier.name)
                            : isPassed
                            ? "linear-gradient(135deg, #4a4a4a, #2a2a2a)"
                            : "linear-gradient(135deg, #2a2a2a, #1a1a1a)"
                        }}
                      >
                        <span className="text-white text-xs text-center">
                          {tier.minLevel}
                        </span>
                      </div>
                      
                      {/* Label */}
                      <div className={`text-xs font-semibold text-center truncate w-full ${
                        isCurrentRank ? "text-yellow-500" : "text-foreground/70"
                      }`}>
                        {tier.name}
                      </div>
                    </div>
                  );
                })}
                
                {/* Level 70 Completion Circle */}
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                      avgLevel >= 70
                        ? "ring-2 ring-offset-2 ring-offset-background ring-yellow-500 scale-105"
                        : "opacity-50"
                    }`}
                    style={{
                      background: avgLevel >= 70
                        ? `linear-gradient(135deg, #f02c41dd, #f02c41)`
                        : `linear-gradient(135deg, #333333, #222222)`
                    }}
                  >
                    <span className="text-white text-xs text-center font-bold">
                      70
                    </span>
                  </div>
                  
                  {/* Label */}
                  <div className={`text-xs font-semibold text-center truncate w-full ${
                    avgLevel >= 70 ? "text-yellow-500" : "text-foreground/70"
                  }`}>
                    Max
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-2 bg-border rounded-full mt-6 overflow-hidden">
              <div
                className="absolute h-full bg-gradient-to-r from-yellow-500 to-yellow-400 transition-all duration-300"
                style={{
                  width: avgLevel >= 70 ? '100%' : `${((currentRankIndex + 1) / (RANK_TIERS.length + 1)) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Current Tier Info */}
          {currentRankTier && (
            <Card className="bg-card border border-border p-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">{currentRankTier.name} Tier</h3>
                <p className="text-sm text-foreground/70">
                  Level Range: {currentRankTier.minLevel} - {currentRankTier.maxLevel}
                </p>
                <p className="text-sm text-foreground/70">
                  Your Progress: {Math.floor(avgLevel)} / {currentRankTier.maxLevel}
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
