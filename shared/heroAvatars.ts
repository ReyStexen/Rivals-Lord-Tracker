/**
 * Hero avatar URLs from the Marvel Rivals Wiki.
 * Three tiers of avatars:
 * - defaultAvatar: Basic hero icon (Agent through Centurion, levels 1-19)
 * - deluxeAvatar: Lord Icon (Lord through Guardian, levels 20-49)
 * - dynamicAvatar: Champion animated icon (Champion, levels 50-70)
 */

export type HeroAvatarData = {
  name: string;
  defaultAvatar: string;
  deluxeAvatar: string;
  dynamicAvatar: string;
};

export const HERO_AVATARS: HeroAvatarData[] = [
  {
    name: "Adam Warlock",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/adam-warlock_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/adam-warlock_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/adam-warlock_avatar.png",
  },
  {
    name: "Angela",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/angela_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/angela_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/angela_avatar.png",
  },
  {
    name: "Black Panther",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-panther_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-panther_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-panther_avatar.png",
  },
  {
    name: "Black Widow",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-widow_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-widow_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-widow_avatar.png",
  },
  {
    name: "Blade",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/blade_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/blade_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/blade_avatar.png",
  },
  {
    name: "Captain America",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/captain-america_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/captain-america_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/captain-america_avatar.png",
  },
  {
    name: "Cloak & Dagger",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/cloak-and-dagger_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/cloak-and-dagger_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/cloak-and-dagger_avatar.png",
  },
  {
    name: "Daredevil",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/daredevil_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/daredevil_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/daredevil_avatar.png",
  },
  {
    name: "Deadpool",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/deadpool_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/deadpool_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/deadpool_avatar.png",
  },
  {
    name: "Doctor Strange",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/doctor-strange_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/doctor-strange_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/doctor-strange_avatar.png",
  },
  {
    name: "Elsa Bloodstone",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/elsa_bloodstone_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/elsa_bloodstone_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/elsa_bloodstone_avatar.png",
  },
  {
    name: "Emma Frost",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/emma-frost_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/emma-frost_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/emma-frost_avatar.png",
  },
  {
    name: "Gambit",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/gambit_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/gambit_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/gambit_avatar.png",
  },
  {
    name: "Groot",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/groot_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/groot_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/groot_avatar.png",
  },
  {
    name: "Hawkeye",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hawkeye_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hawkeye_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hawkeye_avatar.png",
  },
  {
    name: "Hela",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hela_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hela_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hela_avatar.png",
  },
  {
    name: "Bruce Banner",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hulk_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hulk_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hulk_avatar.png",
  },
  {
    name: "Human Torch",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/human-torch_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/human-torch_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/human-torch_avatar.png",
  },
  {
    name: "Invisible Woman",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/invisible-woman_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/invisible-woman_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/invisible-woman_avatar.png",
  },
  {
    name: "Iron Fist",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-fist_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-fist_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-fist_avatar.png",
  },
  {
    name: "Iron Man",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-man_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-man_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-man_avatar.png",
  },
  {
    name: "Jeff the Land Shark",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/jeff-the-land-shark_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/jeff-the-land-shark_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/jeff-the-land-shark_avatar.png",
  },
  {
    name: "Loki",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/loki_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/loki_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/loki_avatar.png",
  },
  {
    name: "Luna Snow",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/luna-snow_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/luna-snow_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/luna-snow_avatar.png",
  },
  {
    name: "Magik",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magik_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magik_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magik_avatar.png",
  },
  {
    name: "Magneto",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magneto_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magneto_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magneto_avatar.png",
  },
  {
    name: "Mantis",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mantis_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mantis_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mantis_avatar.png",
  },
  {
    name: "Mister Fantastic",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mister-fantastic_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mister-fantastic_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mister-fantastic_avatar.png",
  },
  {
    name: "Moon Knight",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/moon-knight_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/moon-knight_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/moon-knight_avatar.png",
  },
  {
    name: "Namor",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/namor_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/namor_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/namor_avatar.png",
  },
  {
    name: "Peni Parker",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/peni-parker_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/peni-parker_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/peni-parker_avatar.png",
  },
  {
    name: "Phoenix",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/phoenix_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/phoenix_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/phoenix_avatar.png",
  },
  {
    name: "Psylocke",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/psylocke_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/psylocke_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/psylocke_avatar.png",
  },
  {
    name: "Rocket Raccoon",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rocket-raccoon_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rocket-raccoon_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rocket-raccoon_avatar.png",
  },
  {
    name: "Rogue",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rogue_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rogue_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rogue_avatar.png",
  },
  {
    name: "Scarlet Witch",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/scarlet-witch_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/scarlet-witch_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/scarlet-witch_avatar.png",
  },
  {
    name: "Spider-Man",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/spider-man_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/spider-man_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/spider-man_avatar.png",
  },
  {
    name: "Squirrel Girl",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/squirrel-girl_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/squirrel-girl_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/squirrel-girl_avatar.png",
  },
  {
    name: "Star-Lord",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/star-lord_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/star-lord_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/star-lord_avatar.png",
  },
  {
    name: "Storm",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/storm_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/storm_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/storm_avatar.png",
  },
  {
    name: "The Punisher",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-punisher_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-punisher_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-punisher_avatar.png",
  },
  {
    name: "The Thing",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-thing_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-thing_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-thing_avatar.png",
  },
  {
    name: "Thor",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/thor_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/thor_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/thor_avatar.png",
  },
  {
    name: "Ultron",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/ultron_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/ultron_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/ultron_avatar.png",
  },
  {
    name: "Venom",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/venom_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/venom_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/venom_avatar.png",
  },
  {
    name: "White Fox",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/white_fox_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/white_fox_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/white_fox_avatar.png",
  },
  {
    name: "Winter Soldier",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/winter-soldier_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/winter-soldier_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/winter-soldier_avatar.png",
  },
  {
    name: "Wolverine",
    defaultAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/wolverine_avatar.png",
    deluxeAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/wolverine_avatar.png",
    dynamicAvatar: "https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/wolverine_avatar.png",
  },
];

/**
 * Wrap a wiki URL through our server-side image proxy to bypass hotlink protection.
 */
function proxyUrl(url: string): string {
  if (!url) return "";
  return `/api/image-proxy?url=${encodeURIComponent(url)}`;
}

/**
 * Get the appropriate avatar URL for a hero based on their proficiency level.
 * - Levels 1-19 (Agent through Centurion): Default avatar
 * - Levels 20-49 (Lord through Guardian): Deluxe avatar (Lord Icon)
 * - Levels 50-70 (Champion): Dynamic animated avatar
 * All URLs are routed through the server-side image proxy.
 */
export function getHeroAvatarForLevel(heroName: string, level: number): string {
  const hero = HERO_AVATARS.find(
    h => h.name.toLowerCase() === heroName.toLowerCase()
  );
  if (!hero) return "";

  if (level >= 50) return proxyUrl(hero.dynamicAvatar);
  if (level >= 20) return proxyUrl(hero.deluxeAvatar);
  return proxyUrl(hero.defaultAvatar);
}

/**
 * Get all three avatar URLs for a hero (proxied).
 */
export function getHeroAvatars(heroName: string): HeroAvatarData | null {
  const hero = HERO_AVATARS.find(
    h => h.name.toLowerCase() === heroName.toLowerCase()
  );
  if (!hero) return null;
  return {
    name: hero.name,
    defaultAvatar: proxyUrl(hero.defaultAvatar),
    deluxeAvatar: proxyUrl(hero.deluxeAvatar),
    dynamicAvatar: proxyUrl(hero.dynamicAvatar),
  };
}

/**
 * Get the raw (non-proxied) avatar URL for server-side use (e.g., Discord embeds).
 */
export function getRawHeroAvatarForLevel(heroName: string, level: number): string {
  const hero = HERO_AVATARS.find(
    h => h.name.toLowerCase() === heroName.toLowerCase()
  );
  if (!hero) return "";

  if (level >= 50) return hero.dynamicAvatar;
  if (level >= 20) return hero.deluxeAvatar;
  return hero.defaultAvatar;
}
