import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HEROES, getTierForLevel } from "@shared/proficiency";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { getHeroAvatarForLevel, getHeroAvatars } from "@shared/heroAvatars";

interface FavoriteHeroBoxProps {
  heroProgress: any[];
  favoriteHeroId: number | null;
  onFavoriteChange?: (heroId: number | null) => void;
}

export default function FavoriteHeroBox({
  heroProgress,
  favoriteHeroId,
  onFavoriteChange,
}: FavoriteHeroBoxProps) {
  const [isLoading, setIsLoading] = useState(false);
  const utils = trpc.useUtils();

  const setFavoriteMutation = trpc.account.setFavoriteHero.useMutation({
    onSuccess: (data) => {
      toast.success("Favorite hero updated!");
      utils.account.getFavoriteHero.invalidate();
      onFavoriteChange?.(data.favoriteHeroId);
      setIsLoading(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update favorite hero");
      setIsLoading(false);
    },
  });

  // Get favorite hero data
  const favoriteHeroData = useMemo(() => {
    if (!favoriteHeroId) return null;
    const heroMeta = HEROES.find((h) => h.id === favoriteHeroId);
    const heroProgressData = heroProgress.find((h: any) => h.heroId === favoriteHeroId);
    return { heroMeta, heroProgress: heroProgressData };
  }, [favoriteHeroId, heroProgress]);

  // Get hero avatar URL for current level
  const heroAvatarUrl = useMemo(() => {
    if (!favoriteHeroData?.heroMeta) return null;
    return getHeroAvatarForLevel(favoriteHeroData.heroMeta.name, favoriteHeroData.heroProgress?.level || 1);
  }, [favoriteHeroData]);

  const handleFavoriteChange = (heroIdStr: string) => {
    const heroId = heroIdStr ? parseInt(heroIdStr) : null;
    setIsLoading(true);
    setFavoriteMutation.mutate({ heroId });
  };

  return (
    <Card className="bg-card border border-border p-6">
      <h3 className="font-semibold text-foreground mb-4">Favorite Hero</h3>

      {/* Dropdown */}
      <Select value={favoriteHeroId?.toString() || "none"} onValueChange={handleFavoriteChange} disabled={isLoading}>
        <SelectTrigger className="w-full mb-4">
          <SelectValue placeholder="Select your favorite hero" />
        </SelectTrigger>
        <SelectContent>
          {heroProgress.map((hero: any) => (
            <SelectItem key={hero.heroId} value={hero.heroId.toString()}>
              {hero.heroName} - Level {hero.level}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Hero Info Display */}
      {favoriteHeroData && (
        <div className="space-y-4">
          {/* Hero Icon */}
          {heroAvatarUrl && favoriteHeroData?.heroMeta && (
            <div className="flex justify-center">
              <img
                src={heroAvatarUrl}
                alt={favoriteHeroData.heroMeta.name}
                className="w-32 h-32 rounded-lg object-cover border border-border"
              />
            </div>
          )}

          {/* Hero Stats */}
          <div className="space-y-2 text-sm">
            {favoriteHeroData.heroMeta && (
              <>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Hero Name</span>
                  <span className="font-semibold text-foreground">{favoriteHeroData.heroMeta.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Role</span>
                  <span className="font-semibold text-foreground">{favoriteHeroData.heroMeta.role}</span>
                </div>
              </>
            )}
            <div className="flex justify-between">
              <span className="text-foreground/70">Level</span>
              <span className="font-semibold text-foreground">{favoriteHeroData.heroProgress?.level || 1}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground/70">Rank</span>
              <span className="font-semibold text-foreground">
                {getTierForLevel(favoriteHeroData.heroProgress?.level || 1).name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground/70">XP Progress</span>
              <span className="font-semibold text-foreground">{favoriteHeroData.heroProgress?.currentXp || 0} XP</span>
            </div>
          </div>
        </div>
      )}

      {!favoriteHeroId && (
        <div className="text-center py-8 text-foreground/50">
          <p>Select a hero to display here</p>
        </div>
      )}
    </Card>
  );
}
