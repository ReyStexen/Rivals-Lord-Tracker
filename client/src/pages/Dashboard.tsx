import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import { useLocation } from "wouter";
import { useEffect, useState, useMemo } from "react";
import {
  Shield, Loader2, Search, Swords, Heart, ShieldCheck,
  Gift, ChevronUp, Star, Trophy, Pencil, Check, X
} from "lucide-react";
import { getHeroAvatarForLevel } from "@shared/heroAvatars";
import { RANK_TIERS } from "@shared/proficiency";
import { calculateAccountRank } from "@shared/accountProficiency";
import { getBadgeForRank } from "@shared/accountBadges";
import { toast } from "sonner";

type HeroProgress = {
  heroId: number;
  heroName: string;
  role: string;
  tier: { name: string; minLevel: number; maxLevel: number; xpPerLevel: number };
  rankTitle: string;
  level: number;
  currentXp: number;
  xpForThisLevel: number;
  levelProgressPercent: number;
  tierProgressPercent: number;
  nextTier: { name: string; minLevel: number; maxLevel: number; xpPerLevel: number } | null;
  levelsToNextTier: number;
  isMaxTier: boolean;
  isMaxLevel: boolean;
  upcomingRewards: { level: number; reward: string }[];
  hasProgress: boolean;
  updatedAt: Date | null;
};

const ROLE_ICONS: Record<string, React.ReactNode> = {
  Duelist: <Swords className="h-3.5 w-3.5" />,
  Vanguard: <ShieldCheck className="h-3.5 w-3.5" />,
  Strategist: <Heart className="h-3.5 w-3.5" />,
};

const ROLE_COLORS: Record<string, string> = {
  Duelist: "text-red-400",
  Vanguard: "text-blue-400",
  Strategist: "text-green-400",
};

const TIER_COLORS: Record<string, string> = {
  Agent: "linear-gradient(to right, #3d3a2e, #8f7c5d)",
  Knight: "linear-gradient(to right, #4a5563, #b4c1cb)",
  Captain: "linear-gradient(to right, #3d5460, #93c0c7)",
  Centurion: "linear-gradient(to right, #3d5578, #97bbe8)",
  Lord: "linear-gradient(to right, #5a4620, #d5a85f)",
  Count: "linear-gradient(to right, #3d5f62, #92c8cc)",
  Colonel: "linear-gradient(to right, #2d4060, #77aed2)",
  Warrior: "linear-gradient(to right, #4d2d5e, #c882ee)",
  Elite: "linear-gradient(to right, #6a3118, #e98754)",
  Guardian: "linear-gradient(to right, #5a3060, #e380d8)",
  Champion: "linear-gradient(to right, #6d1a1d, #fc9900)",
};

export default function Dashboard() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [editingHero, setEditingHero] = useState<HeroProgress | null>(null);
  const [editLevel, setEditLevel] = useState("");
  const [editXp, setEditXp] = useState("");

  const utils = trpc.useUtils();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  const { data: heroProgress, isLoading: progressLoading } = trpc.heroes.myProgress.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const updateMutation = trpc.heroes.updateProgress.useMutation({
    onSuccess: (data) => {
      toast.success(`${data.heroName} updated to Level ${data.level} ${data.rankTitle}`);
      utils.heroes.myProgress.invalidate();
      utils.heroes.myProgress.refetch();
      setEditingHero(null);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update");
    },
  });

  const filteredHeroes = useMemo(() => {
    if (!heroProgress) return [];
    return heroProgress.filter(h => {
      const matchesSearch = h.heroName.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "all" || h.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [heroProgress, search, roleFilter]);

  const stats = useMemo(() => {
    if (!heroProgress) return { totalHeroes: 0, tracked: 0, avgLevel: 0, maxRank: "Agent", accountRank: null };
    const tracked = heroProgress.filter(h => h.hasProgress);
    const avgLevelExact = tracked.length > 0
      ? tracked.reduce((sum, h) => sum + h.level, 0) / tracked.length
      : 0;
    const avgLevel = Math.round(avgLevelExact);
    const maxRankIndex = tracked.reduce((max, h) => {
      const idx = RANK_TIERS.findIndex(t => t.name === h.rankTitle);
      return idx > max ? idx : max;
    }, 0);
    const accountRank = calculateAccountRank(avgLevelExact, tracked.length, heroProgress.length);
    return {
      totalHeroes: heroProgress.length,
      tracked: tracked.length,
      avgLevel,
      maxRank: RANK_TIERS[maxRankIndex]?.name || "Agent",
      accountRank,
    };
  }, [heroProgress]);

  const handleSaveEdit = () => {
    if (!editingHero) return;
    const level = parseInt(editLevel);
    const xp = parseInt(editXp) || 0;
    if (isNaN(level) || level < 1 || level > 70) {
      toast.error("Level must be between 1 and 70");
      return;
    }
    updateMutation.mutate({
      heroId: editingHero.heroId,
      level,
      currentXp: xp,
    });
  };

  const openEdit = (hero: HeroProgress) => {
    setEditingHero(hero);
    setEditLevel(hero.level.toString());
    setEditXp(hero.currentXp.toString());
  };

  if (authLoading || progressLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-xl" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container py-6 md:py-8">
        {/* Header Stats */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Welcome, <span className="text-gradient-marvel">{user?.displayName || user?.name || user?.openId || "Agent"}</span>
          </h1>
          <p className="text-muted-foreground mb-6">Track and update your hero proficiency levels</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <StatCard icon={<Shield className="h-5 w-5 text-primary" />} label="Total Heroes" value={stats.totalHeroes.toString()} />
            <StatCard icon={<Star className="h-5 w-5 text-yellow-500" />} label="Tracking" value={stats.tracked.toString()} />
            <StatCard icon={<ChevronUp className="h-5 w-5 text-green-500" />} label="Avg Level" value={stats.avgLevel.toString()} />
            <StatCard icon={<Trophy className="h-5 w-5 text-amber-500" />} label="Highest Rank" value={stats.maxRank} />
          </div>

          {/* Account Rank */}
          {stats.accountRank && (() => {
            const badge = getBadgeForRank(stats.accountRank.rankTitle);
            const rankTitle = stats.accountRank.rankTitle;
            const colorMap: Record<string, string> = {
              Agent: "linear-gradient(to right, #3d3a2e, #8f7c5d)",
              Knight: "linear-gradient(to right, #4a5563, #b4c1cb)",
              Captain: "linear-gradient(to right, #3d5460, #93c0c7)",
              Centurion: "linear-gradient(to right, #3d5578, #97bbe8)",
              Lord: "linear-gradient(to right, #5a4620, #d5a85f)",
              Count: "linear-gradient(to right, #3d5f62, #92c8cc)",
              Colonel: "linear-gradient(to right, #2d4060, #77aed2)",
              Warrior: "linear-gradient(to right, #4d2d5e, #c882ee)",
              Elite: "linear-gradient(to right, #6a3118, #e98754)",
              Guardian: "linear-gradient(to right, #5a3060, #e380d8)",
              Champion: "linear-gradient(to right, #6d1a1d, #fc9900)",
            };
            return (
              <div 
                onClick={() => setLocation("/rank")}
                className="rounded-xl backdrop-blur flex items-center gap-0 overflow-hidden cursor-pointer hover:opacity-90 transition-opacity" 
                style={{ backgroundImage: colorMap[rankTitle] || colorMap.Agent }}
              >
                <div className="flex-shrink-0 p-3">
                  <img 
                    src={badge.squareUrl} 
                    alt={stats.accountRank.rankTitle}
                    className="h-16 w-16 object-contain drop-shadow-lg"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
                <div className="flex-1 min-w-0 pr-3">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-white">{stats.accountRank.level}</span>
                    <span className="text-sm font-semibold text-white/90">{stats.accountRank.rankTitle}</span>
                    {stats.accountRank.level < 70 && (
                      <span className="text-xs text-white/60 ml-auto">Avg: {stats.accountRank.avgLevel.toFixed(1)}</span>
                    )}
                  </div>
                  {stats.accountRank.level >= 70 ? (
                    <div className="text-xs text-white/70">
                      <span>Max Level</span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-white/70 mb-1">
                        <span>Progress to Level {stats.accountRank.nextLevel}</span>
                        <span>{stats.accountRank.progressPercent}%</span>
                      </div>
                      <Progress value={stats.accountRank.progressPercent} className="h-1.5 bg-black/20 [&>*]:bg-white" />
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search heroes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-secondary/50 border-border/50"
            />
          </div>
          <Tabs value={roleFilter} onValueChange={setRoleFilter}>
            <TabsList className="bg-secondary/50">
              <TabsTrigger value="all" className="text-xs sm:text-sm">All</TabsTrigger>
              <TabsTrigger value="Duelist" className="text-xs sm:text-sm">
                <Swords className="h-3.5 w-3.5 mr-1 hidden sm:inline" />Duelist
              </TabsTrigger>
              <TabsTrigger value="Vanguard" className="text-xs sm:text-sm">
                <ShieldCheck className="h-3.5 w-3.5 mr-1 hidden sm:inline" />Vanguard
              </TabsTrigger>
              <TabsTrigger value="Strategist" className="text-xs sm:text-sm">
                <Heart className="h-3.5 w-3.5 mr-1 hidden sm:inline" />Strategist
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
          {filteredHeroes.map((hero) => (
            <HeroCard
              key={hero.heroId}
              hero={hero}
              onEdit={() => openEdit(hero)}
            />
          ))}
        </div>

        {filteredHeroes.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Shield className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg">No heroes found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Edit Dialog */}
      <Dialog open={!!editingHero} onOpenChange={(open) => !open && setEditingHero(null)}>
        <DialogContent className="sm:max-w-md bg-card border-border/50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              {editingHero && (
                <img
                  src={getHeroAvatarForLevel(editingHero.heroName, editingHero.level)}
                  alt={editingHero.heroName}
                  className="h-10 w-10 rounded-lg object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              )}
              Update {editingHero?.heroName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label>Proficiency Level (1-70)</Label>
              <Input
                type="number"
                min={1}
                max={70}
                value={editLevel}
                onChange={(e) => setEditLevel(e.target.value)}
                className="bg-secondary/50 border-border/50"
                placeholder="Enter level"
              />
            </div>
            <div className="space-y-2">
              <Label>Current XP in Level</Label>
              <Input
                type="number"
                min={0}
                value={editXp}
                onChange={(e) => setEditXp(e.target.value)}
                className="bg-secondary/50 border-border/50"
                placeholder="Enter current XP (optional)"
              />
            </div>
            {editLevel && parseInt(editLevel) >= 1 && parseInt(editLevel) <= 70 && (
              <div className="p-3 rounded-lg bg-secondary/30 border border-border/30">
                <p className="text-sm text-muted-foreground">
                  This will set {editingHero?.heroName} to{" "}
                  <strong className="text-foreground">
                    Level {editLevel} — {RANK_TIERS.find(t => parseInt(editLevel) >= t.minLevel && parseInt(editLevel) <= t.maxLevel)?.name || "Agent"}
                  </strong>
                </p>
              </div>
            )}
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => setEditingHero(null)}>
                <X className="h-4 w-4 mr-1" /> Cancel
              </Button>
              <Button
                onClick={handleSaveEdit}
                disabled={updateMutation.isPending}
                className="bg-primary hover:bg-primary/90"
              >
                {updateMutation.isPending ? (
                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                ) : (
                  <Check className="h-4 w-4 mr-1" />
                )}
                Save
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function HeroCard({ hero, onEdit }: { hero: HeroProgress; onEdit: () => void }) {
  const avatarUrl = getHeroAvatarForLevel(hero.heroName, hero.level);
  const tierColor = TIER_COLORS[hero.rankTitle] || TIER_COLORS.Agent;
  const isChampion = hero.rankTitle === "Champion";
  const primaryRole = hero.role.split(" | ")[0];
  const roleColor = ROLE_COLORS[primaryRole] || "text-muted-foreground";
  const roleIcon = ROLE_ICONS[primaryRole];

  return (
    <div
      className={`group relative rounded-xl border backdrop-blur overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg cursor-pointer ${
        isChampion
          ? "border-yellow-500/30 bg-gradient-to-b from-yellow-500/5 to-card/80 hover:border-yellow-500/50 hover:shadow-yellow-500/10"
          : hero.hasProgress
          ? "border-primary/20 bg-card/80 hover:border-primary/40 hover:shadow-primary/10"
          : "border-border/30 bg-card/40 hover:border-border/50"
      }`}
      onClick={onEdit}
    >
      {/* Avatar */}
      <div className="relative aspect-square p-3 flex items-center justify-center">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={hero.heroName}
            className={`w-full h-full object-contain object-center rounded-lg ${
              isChampion ? "drop-shadow-[0_0_12px_rgba(234,179,8,0.3)]": ""
            }`}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
            }}
          />
        ) : null}
        <div className={`${avatarUrl ? "hidden" : ""} flex flex-col items-center justify-center w-full h-full rounded-lg bg-gradient-to-br from-secondary/50 to-secondary/30`}>
          <Shield className="h-8 w-8 text-muted-foreground/40 mb-1" />
          <span className="text-xs text-muted-foreground/60 text-center px-1 line-clamp-2">{hero.heroName}</span>
        </div>

        {/* Edit button overlay */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="p-1.5 rounded-lg bg-background/80 backdrop-blur border border-border/50">
            <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* Role badge - Top Left */}
        {hero.heroName === "Deadpool" ? (
          <div className="absolute top-2 left-2 flex gap-1">
            <div className="text-red-400">
              <Swords className="h-3.5 w-3.5" />
            </div>
            <div className="text-blue-400">
              <ShieldCheck className="h-3.5 w-3.5" />
            </div>
            <div className="text-green-400">
              <Heart className="h-3.5 w-3.5" />
            </div>
          </div>
        ) : (
          <div className={`absolute top-2 left-2 ${roleColor}`}>
            {roleIcon}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="px-3 pb-3 space-y-2">
        <div>
          <h3 className="font-semibold text-sm truncate">{hero.heroName}</h3>
          <div className="flex items-center gap-1.5">
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 py-0 text-white border-0"
              style={{ background: tierColor }}
            >
              {hero.rankTitle}
            </Badge>
            <span className="text-[10px] text-muted-foreground">LV {hero.level}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <Progress
            value={hero.isMaxLevel ? 100 : hero.tierProgressPercent}
            className="h-1.5"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>{hero.isMaxLevel ? "MAX LV" : `${hero.currentXp} XP`}</span>
            <span>{hero.isMaxLevel ? "100%" : `${hero.tierProgressPercent}%`}</span>
          </div>
        </div>

        {/* Next reward */}
        {hero.upcomingRewards.length > 0 && (
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Gift className="h-3 w-3 text-yellow-500 shrink-0" />
            <span className="truncate">LV {hero.upcomingRewards[0].level}: {hero.upcomingRewards[0].reward}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-card/60 border border-border/30 backdrop-blur">
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
