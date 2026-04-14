import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { RANK_TIERS } from "@shared/proficiency";
import { trpc } from "@/lib/trpc";
import { useMemo, useEffect, useState } from "react";
import FavoriteHeroBox from "@/components/FavoriteHeroBox";

export default function RankDetail() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();

  // Redirect if not authenticated
  if (!authLoading && !isAuthenticated) {
    navigate("/login");
    return null;
  }

  if (authLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  }

  const { data: heroProgressData } = trpc.heroes.myProgress.useQuery();
  const { data: favoriteData } = trpc.account.getFavoriteHero.useQuery();
  const [favoriteHeroId, setFavoriteHeroId] = useState<number | null>(null);

  useEffect(() => {
    if (favoriteData?.favoriteHeroId) {
      setFavoriteHeroId(favoriteData.favoriteHeroId);
    }
  }, [favoriteData]);

  const trackedHeroes = useMemo(() => {
    if (!heroProgressData) return [];
    return heroProgressData.map((h: any) => ({
      ...h,
      hasProgress: h.level > 1 || h.currentXp > 0,
    }));
  }, [heroProgressData]);

  const avgLevel = useMemo(() => {
    if (trackedHeroes.length === 0) return 1;
    const sum = trackedHeroes.reduce((acc: number, h: any) => acc + h.level, 0);
    return sum / trackedHeroes.length;
  }, [trackedHeroes]);

  const currentRankTier = useMemo(() => {
    const tier = RANK_TIERS.find(
      (t) => avgLevel >= t.minLevel && avgLevel <= t.maxLevel
    );
    return tier || RANK_TIERS[RANK_TIERS.length - 1];
  }, [avgLevel]);

  const getRankColor = (rankName: string): string => {
    const colors: Record<string, string> = {
      Agent: "#FFA500",
      Knight: "#FFD700",
      Captain: "#FF6B6B",
      Centurion: "#4ECDC4",
      Lord: "#45B7D1",
      Count: "#96CEB4",
      Colonel: "#FFEAA7",
      Warrior: "#DFE6E9",
      Elite: "#A29BFE",
      Guardian: "#74B9FF",
      Champion: "#FF7675",
    };
    return colors[rankName] || "#FFA500";
  };

  const getDarkRankColor = (rankName: string): string => {
    const colors: Record<string, string> = {
      Agent: "#CC8400",
      Knight: "#CCB000",
      Captain: "#CC5555",
      Centurion: "#3EA39F",
      Lord: "#3692A8",
      Count: "#76A383",
      Colonel: "#CCB886",
      Warrior: "#B2B2B2",
      Elite: "#8276CC",
      Guardian: "#5A92CC",
      Champion: "#CC6161",
    };
    return colors[rankName] || "#CC8400";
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
        {/* Rank Card + Favorite Hero Box in 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rank Card - Left side */}
          <div
            className="rounded-lg text-white"
            style={{
              background: `linear-gradient(90deg, ${getDarkRankColor(currentRankTier?.name || "Agent")} 0%, ${getRankColor(currentRankTier?.name || "Agent")} 100%)`,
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
                  <div className="text-3xl font-bold">{Math.floor(avgLevel)}</div>
                </div>
              </div>

              {/* Progress info */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to Level {Math.floor(avgLevel) + 1}</span>
                  <span className="font-semibold">{Math.round(avgLevel % 1 * 100)}%</span>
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
                  <div className="text-2xl font-bold">{trackedHeroes.length} / 48</div>
                </div>
                <div>
                  <div className="text-sm opacity-75">Highest Hero</div>
                  <div className="text-lg font-bold">
                    {(() => {
                      const tracked = trackedHeroes.filter((h: any) => h.hasProgress);
                      return tracked.length > 0 ? `Level ${Math.max(...tracked.map((h: any) => h.level))}` : "None";
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Favorite Hero Box - Right side */}
          <FavoriteHeroBox
            heroProgress={trackedHeroes}
            favoriteHeroId={favoriteHeroId}
            onFavoriteChange={setFavoriteHeroId}
          />
        </div>

        {/* Rank Tier Progression */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">Rank Progression</h2>

          <div className="bg-card border border-border rounded-lg p-6">
            {/* Tier Grid - 6 on top, 6 on bottom */}
            <div className="space-y-6">
              {/* Top Row - First 6 tiers */}
              <div className="grid grid-cols-6 gap-3">
                {RANK_TIERS.slice(0, 6).map((tier: any) => {
                  const isCurrentRank = avgLevel >= tier.minLevel && avgLevel <= tier.maxLevel;
                  const isPassed = avgLevel > tier.maxLevel;

                  return (
                    <div key={tier.name} className="flex flex-col items-center gap-2">
                      {/* Badge */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                          isCurrentRank
                            ? "ring-2 ring-offset-2 ring-offset-background ring-yellow-500 scale-105"
                            : isPassed
                              ? "opacity-100"
                              : "opacity-50"
                        }`}
                        style={{
                          backgroundColor: getRankColor(tier.name),
                          color: tier.name === "Knight" || tier.name === "Colonel" ? "#000" : "#fff",
                        }}
                      >
                        {tier.minLevel}
                      </div>
                      {/* Tier Name */}
                      <div className="text-xs text-foreground/70 text-center">{tier.name}</div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Row - Last 6 tiers */}
              <div className="grid grid-cols-6 gap-3">
                {RANK_TIERS.slice(6, 11).map((tier: any) => {
                  const isCurrentRank = avgLevel >= tier.minLevel && avgLevel <= tier.maxLevel;
                  const isPassed = avgLevel > tier.maxLevel;

                  return (
                    <div key={tier.name} className="flex flex-col items-center gap-2">
                      {/* Badge */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                          isCurrentRank
                            ? "ring-2 ring-offset-2 ring-offset-background ring-yellow-500 scale-105"
                            : isPassed
                              ? "opacity-100"
                              : "opacity-50"
                        }`}
                        style={{
                          backgroundColor: getRankColor(tier.name),
                          color: tier.name === "Knight" || tier.name === "Colonel" ? "#000" : "#fff",
                        }}
                      >
                        {tier.minLevel}
                      </div>
                      {/* Tier Name */}
                      <div className="text-xs text-foreground/70 text-center">{tier.name}</div>
                    </div>
                  );
                })}

                {/* Level 70 Max Circle */}
                <div className="flex flex-col items-center gap-2">
                  {/* Badge */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      avgLevel >= 70
                        ? "ring-2 ring-offset-2 ring-offset-background ring-yellow-500 scale-105"
                        : "opacity-50"
                    }`}
                    style={{
                      backgroundColor: getRankColor("Champion"),
                      color: "#fff",
                    }}
                  >
                    70
                  </div>
                  {/* Tier Name */}
                  <div className="text-xs text-foreground/70 text-center">Max</div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-foreground/70">Overall Progress</span>
                <span className="font-semibold text-foreground">{Math.round((avgLevel / 70) * 100)}%</span>
              </div>
              <div className="w-full bg-background rounded-full h-3 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${(avgLevel / 70) * 100}%`,
                    background: `linear-gradient(90deg, ${getDarkRankColor(currentRankTier?.name || "Agent")} 0%, ${getRankColor(currentRankTier?.name || "Agent")} 100%)`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Info Card */}
          {avgLevel >= 70 && (
            <Card className="bg-card border border-border p-6">
              <p className="text-foreground/80">
                <span className="font-semibold text-foreground">🎉 Congratulations!</span> You've reached the maximum level
                across all heroes. Keep playing to maintain your Champion status!
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
