import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import { useLocation, useParams, Link } from "wouter";
import { useEffect, useState, useMemo } from "react";
import {
  Shield, Loader2, ArrowLeft, Pencil, Check, X,
  Swords, Heart, ShieldCheck, Gift, Clock, Target,
  Crosshair, Skull, Trophy
} from "lucide-react";
import { getHeroAvatarForLevel, getHeroAvatars } from "@shared/heroAvatars";
import { RANK_TIERS, HEROES, getTierProgress, getUpcomingRewards, LEVEL_REWARDS } from "@shared/proficiency";
import { toast } from "sonner";

const ROLE_ICONS: Record<string, React.ReactNode> = {
  Duelist: <Swords className="h-4 w-4" />,
  Vanguard: <ShieldCheck className="h-4 w-4" />,
  Strategist: <Heart className="h-4 w-4" />,
};

const ROLE_COLORS: Record<string, string> = {
  Duelist: "text-red-400 bg-red-400/10 border-red-400/20",
  Vanguard: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Strategist: "text-green-400 bg-green-400/10 border-green-400/20",
};

export default function HeroDetail() {
  const params = useParams<{ heroId: string }>();
  const heroId = parseInt(params.heroId || "0");
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [editing, setEditing] = useState(false);
  const [editLevel, setEditLevel] = useState("");
  const [editXp, setEditXp] = useState("");

  const utils = trpc.useUtils();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  const { data: heroProgress, isLoading } = trpc.heroes.myProgress.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: apiStats } = trpc.playerApi.getStats.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const hero = useMemo(() => {
    if (!heroProgress) return null;
    return heroProgress.find(h => h.heroId === heroId) || null;
  }, [heroProgress, heroId]);

  const heroMeta = HEROES.find(h => h.id === heroId);
  const avatars = heroMeta ? getHeroAvatars(heroMeta.name) : null;

  const apiHeroStats = useMemo(() => {
    if (!apiStats?.heroStats) return null;
    return apiStats.heroStats.find(
      (s: any) => s.heroName?.toLowerCase() === heroMeta?.name?.toLowerCase()
    ) || null;
  }, [apiStats, heroMeta]);

  const updateMutation = trpc.heroes.updateProgress.useMutation({
    onSuccess: (data) => {
      toast.success(`${data.heroName} updated to Level ${data.level} ${data.rankTitle}`);
      utils.heroes.myProgress.invalidate();
      setEditing(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update");
    },
  });

  const handleSave = () => {
    const level = parseInt(editLevel);
    const xp = parseInt(editXp) || 0;
    if (isNaN(level) || level < 1 || level > 70) {
      toast.error("Level must be between 1 and 70");
      return;
    }
    updateMutation.mutate({ heroId, level, currentXp: xp });
  };

  const startEdit = () => {
    if (hero) {
      setEditLevel(hero.level.toString());
      setEditXp(hero.currentXp.toString());
    }
    setEditing(true);
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container py-8">
          <Skeleton className="h-64 rounded-xl mb-6" />
          <Skeleton className="h-40 rounded-xl" />
        </main>
      </div>
    );
  }

  if (!hero || !heroMeta) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container py-8 text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
          <h2 className="text-xl font-bold mb-2">Hero Not Found</h2>
          <Link href="/dashboard">
            <Button variant="ghost">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  const avatarUrl = getHeroAvatarForLevel(hero.heroName, hero.level);
  const isChampion = hero.rankTitle === "Champion";
  const roleStyle = ROLE_COLORS[hero.role] || "";

  // Build reward timeline
  const rewardLevels = Object.entries(LEVEL_REWARDS)
    .map(([lvl, reward]) => ({ level: parseInt(lvl), reward }))
    .sort((a, b) => a.level - b.level);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container py-6 md:py-8 max-w-4xl">
        {/* Back button */}
        <Link href="/dashboard">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-1" /> Dashboard
          </Button>
        </Link>

        {/* Hero Header */}
        <div className={`relative rounded-2xl border overflow-hidden mb-6 ${
          isChampion
            ? "border-yellow-500/30 bg-gradient-to-br from-yellow-500/5 via-card/80 to-card/80"
            : "border-border/30 bg-card/80"
        }`}>
          <div className="p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Avatar */}
              <div className={`shrink-0 w-28 h-28 md:w-36 md:h-36 rounded-xl overflow-hidden border-2 ${
                isChampion ? "border-yellow-500/50" : "border-primary/20"
              }`}>
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={hero.heroName}
                    className="w-full h-full object-contain bg-secondary/30"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary/30">
                    <Shield className="h-12 w-12 text-muted-foreground/30" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold">{hero.heroName}</h1>
                  <Badge variant="outline" className={`${roleStyle} border text-xs`}>
                    {ROLE_ICONS[hero.role]}
                    <span className="ml-1">{hero.role}</span>
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4">
                  <span className={`text-lg font-bold bg-gradient-to-r ${
                    isChampion ? "from-red-500 to-yellow-500" : "from-primary to-primary/70"
                  } bg-clip-text text-transparent`}>
                    {hero.rankTitle}
                  </span>
                  <span className="text-muted-foreground">Level {hero.level} / 70</span>
                </div>

                {/* Level Progress */}
                <div className="space-y-2 max-w-md">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Level Progress</span>
                    <span>{hero.currentXp} / {hero.xpForThisLevel} XP</span>
                  </div>
                  <Progress value={hero.levelProgressPercent} className="h-2.5" />

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tier Progress ({hero.rankTitle})</span>
                    <span>{hero.tierProgressPercent}%</span>
                  </div>
                  <Progress value={hero.tierProgressPercent} className="h-2.5" />

                  {hero.nextTier && (
                    <p className="text-xs text-muted-foreground">
                      {hero.levelsToNextTier} level{hero.levelsToNextTier !== 1 ? "s" : ""} to{" "}
                      <strong className="text-foreground">{hero.nextTier.name}</strong>
                    </p>
                  )}
                  {hero.isMaxLevel && (
                    <p className="text-xs text-yellow-500 font-medium">MAX LEVEL REACHED</p>
                  )}
                </div>

                {/* Edit button */}
                <div className="mt-4">
                  {editing ? (
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                      <div className="flex-1">
                        <Label className="text-xs">Level</Label>
                        <Input
                          type="number"
                          min={1}
                          max={70}
                          value={editLevel}
                          onChange={(e) => setEditLevel(e.target.value)}
                          className="bg-secondary/50 border-border/50 h-9"
                        />
                      </div>
                      <div className="flex-1">
                        <Label className="text-xs">Current XP</Label>
                        <Input
                          type="number"
                          min={0}
                          value={editXp}
                          onChange={(e) => setEditXp(e.target.value)}
                          className="bg-secondary/50 border-border/50 h-9"
                        />
                      </div>
                      <div className="flex items-end gap-2">
                        <Button size="sm" onClick={handleSave} disabled={updateMutation.isPending} className="bg-primary">
                          {updateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" onClick={startEdit} className="border-border/50">
                      <Pencil className="h-3.5 w-3.5 mr-1.5" /> Update Level
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Avatar Tiers Preview */}
        {avatars && (
          <div className="rounded-xl border border-border/30 bg-card/60 p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Avatar Progression</h2>
            <div className="grid grid-cols-3 gap-4">
              <AvatarTierPreview
                label="Default"
                sublabel="LV 1-19"
                url={avatars.defaultAvatar}
                active={hero.level < 20}
              />
              <AvatarTierPreview
                label="Lord Icon"
                sublabel="LV 20-49"
                url={avatars.deluxeAvatar}
                active={hero.level >= 20 && hero.level < 50}
                locked={hero.level < 20}
              />
              <AvatarTierPreview
                label="Champion"
                sublabel="LV 50-70"
                url={avatars.dynamicAvatar}
                active={hero.level >= 50}
                locked={hero.level < 50}
                isAnimated
              />
            </div>
          </div>
        )}

        {/* Match Stats from API */}
        {apiHeroStats && (
          <div className="rounded-xl border border-border/30 bg-card/60 p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Match Stats</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <MatchStat icon={<Target className="h-4 w-4 text-blue-400" />} label="Matches" value={apiHeroStats.matches} />
              <MatchStat icon={<Trophy className="h-4 w-4 text-yellow-500" />} label="Win Rate" value={apiHeroStats.winRate} />
              <MatchStat icon={<Crosshair className="h-4 w-4 text-red-400" />} label="KDA" value={apiHeroStats.kda} />
              <MatchStat icon={<Clock className="h-4 w-4 text-green-400" />} label="Play Time" value={formatPlayTime(apiHeroStats.playTime)} />
              <MatchStat icon={<Swords className="h-4 w-4 text-red-400" />} label="Kills" value={apiHeroStats.kills} />
              <MatchStat icon={<Skull className="h-4 w-4 text-zinc-400" />} label="Deaths" value={apiHeroStats.deaths} />
              <MatchStat icon={<Heart className="h-4 w-4 text-pink-400" />} label="Healing" value={formatNumber(apiHeroStats.heal)} />
              <MatchStat icon={<Shield className="h-4 w-4 text-orange-400" />} label="Damage" value={formatNumber(apiHeroStats.damage)} />
            </div>
          </div>
        )}

        {/* Reward Timeline */}
        <div className="rounded-xl border border-border/30 bg-card/60 p-6">
          <h2 className="text-lg font-semibold mb-4">Reward Timeline</h2>
          <div className="space-y-2">
            {rewardLevels.map(({ level, reward }) => {
              const unlocked = hero.level >= level;
              return (
                <div
                  key={level}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    unlocked
                      ? "bg-primary/5 border border-primary/10"
                      : "bg-secondary/20 border border-border/20 opacity-60"
                  }`}
                >
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    unlocked ? "bg-primary/20 text-primary" : "bg-secondary/50 text-muted-foreground"
                  }`}>
                    {unlocked ? <Check className="h-4 w-4" /> : <Gift className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${unlocked ? "" : "text-muted-foreground"}`}>
                      {reward}
                    </p>
                  </div>
                  <Badge variant={unlocked ? "default" : "secondary"} className="text-xs shrink-0">
                    LV {level}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

function AvatarTierPreview({
  label, sublabel, url, active, locked, isAnimated
}: {
  label: string; sublabel: string; url: string; active: boolean; locked?: boolean; isAnimated?: boolean;
}) {
  return (
    <div className={`text-center p-3 rounded-xl border transition-all ${
      active
        ? "border-primary/30 bg-primary/5"
        : locked
        ? "border-border/20 bg-secondary/10 opacity-40"
        : "border-border/30 bg-secondary/20"
    }`}>
      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-2 rounded-lg overflow-hidden">
        <img
          src={url}
          alt={label}
          className="w-full h-full object-contain"
          loading="lazy"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      </div>
      <p className="text-xs font-semibold">{label}</p>
      <p className="text-[10px] text-muted-foreground">{sublabel}</p>
      {active && (
        <Badge variant="default" className="text-[10px] mt-1 px-1.5 py-0">
          Current
        </Badge>
      )}
      {locked && (
        <Badge variant="secondary" className="text-[10px] mt-1 px-1.5 py-0">
          Locked
        </Badge>
      )}
    </div>
  );
}

function MatchStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="p-3 rounded-lg bg-secondary/20 border border-border/20">
      <div className="flex items-center gap-1.5 mb-1">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className="text-lg font-bold">{value}</p>
    </div>
  );
}

function formatPlayTime(seconds: number): string {
  if (!seconds) return "0h";
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

function formatNumber(num: number): string {
  if (!num) return "0";
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}
