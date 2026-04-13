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
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/39/Hero_Icon_Adam_Warlock.png/revision/latest/scale-to-width-down/256?cb=20250529161119",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f5/Lord_Icon_Adam_Warlock.png/revision/latest/scale-to-width-down/256?cb=20251101023720",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/8d/Champion_Icon_Adam_Warlock_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223002111",
  },
  {
    name: "Angela",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/c/cc/Hero_Icon_Angela.png/revision/latest/scale-to-width-down/256?cb=20250915002146",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/98/Lord_Icon_Angela.png/revision/latest/scale-to-width-down/256?cb=20251101023806",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/eb/Champion_Icon_Angela_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223002833",
  },
  {
    name: "Black Panther",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/ff/Hero_Icon_Black_Panther.png/revision/latest/scale-to-width-down/256?cb=20250529161120",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f4/Lord_Icon_Black_Panther.png/revision/latest/scale-to-width-down/256?cb=20251101023921",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/65/Champion_Icon_Black_Panther_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223004535",
  },
  {
    name: "Black Widow",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/1/1d/Hero_Icon_Black_Widow.png/revision/latest/scale-to-width-down/256?cb=20250529161121",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/89/Lord_Icon_Black_Widow.png/revision/latest/scale-to-width-down/256?cb=20251101023958",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/4b/Champion_Icon_Black_Widow_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223005037",
  },
  {
    name: "Blade",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/1/19/Hero_Icon_Blade.png/revision/latest/scale-to-width-down/256?cb=20250808132722",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/92/Lord_Icon_Blade.png/revision/latest/scale-to-width-down/256?cb=20251101024017",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/84/Champion_Icon_Blade_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223005333",
  },
  {
    name: "Captain America",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/25/Hero_Icon_Captain_America.png/revision/latest/scale-to-width-down/256?cb=20250529161122",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/36/Lord_Icon_Captain_America.png/revision/latest/scale-to-width-down/256?cb=20251101024036",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/ad/Champion_Icon_Captain_America_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223005627",
  },
  {
    name: "Cloak & Dagger",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/37/Hero_Icon_Cloak_%26_Dagger.png/revision/latest/scale-to-width-down/256?cb=20250529161123",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/61/Lord_Icon_Cloak_%26_Dagger.png/revision/latest/scale-to-width-down/256?cb=20251101024124",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/60/Champion_Icon_Cloak_%26_Dagger_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223010132",
  },
  {
    name: "Daredevil",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/4b/Hero_Icon_Daredevil.png/revision/latest/scale-to-width-down/256?cb=20251031151932",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/da/Lord_Icon_Daredevil.png/revision/latest/scale-to-width-down/256?cb=20251101024225",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/36/Champion_Icon_Daredevil_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223010730",
  },
  {
    name: "Deadpool",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/52/Deadpool_DEFAULT_Table_Icon.png/revision/latest/scale-to-width-down/256?cb=20260116014811",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e4/Lord_Icon_Deadpool.png/revision/latest/scale-to-width-down/256?cb=20260123053121",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/06/Champion_Icon_Deadpool_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223011042",
  },
  {
    name: "Doctor Strange",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a1/Hero_Icon_Doctor_Strange.png/revision/latest/scale-to-width-down/256?cb=20250529161124",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/30/Lord_Icon_Doctor_Strange.png/revision/latest/scale-to-width-down/256?cb=20251101024302",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e9/Champion_Icon_Doctor_Strange_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223011432",
  },
  {
    name: "Elsa Bloodstone",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/1/15/Hero_Icon_Elsa_Bloodstone.png/revision/latest/scale-to-width-down/256?cb=20260213204318",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/54/Lord_Icon_Elsa_Bloodstone.png/revision/latest/scale-to-width-down/256?cb=20260215225643",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/75/Champion_Icon_Elsa_Bloodstone_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223011737",
  },
  {
    name: "Emma Frost",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/0e/Hero_Icon_Emma_Frost.png/revision/latest/scale-to-width-down/256?cb=20250529161125",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/29/Lord_Icon_Emma_Frost.png/revision/latest/scale-to-width-down/256?cb=20251101024320",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/56/Champion_Icon_Emma_Frost_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222235803",
  },
  {
    name: "Gambit",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/00/Hero_Icon_Gambit.png/revision/latest/scale-to-width-down/256?cb=20251114175151",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/28/Lord_Icon_Gambit.png/revision/latest/scale-to-width-down/256?cb=20251116044911",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/b/bc/Champion_Icon_Gambit_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223012050",
  },
  {
    name: "Groot",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/5c/Hero_Icon_Groot.png/revision/latest/scale-to-width-down/256?cb=20250529161126",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/60/Lord_Icon_Groot.png/revision/latest/scale-to-width-down/256?cb=20251101024337",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3f/Champion_Icon_Groot_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223012428",
  },
  {
    name: "Hawkeye",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/37/Hero_Icon_Hawkeye.png/revision/latest/scale-to-width-down/256?cb=20250529161127",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/22/Lord_Icon_Hawkeye.png/revision/latest/scale-to-width-down/256?cb=20251101024352",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/42/Champion_Icon_Hawkeye_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223012746",
  },
  {
    name: "Hela",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/25/Hero_Icon_Hela.png/revision/latest/scale-to-width-down/256?cb=20250529161128",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/93/Lord_Icon_Hela.png/revision/latest/scale-to-width-down/256?cb=20251101024409",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/99/Champion_Icon_Hela_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223013130",
  },
  {
    name: "Bruce Banner",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/9e/Hero_Icon_Bruce_Banner.png/revision/latest/scale-to-width-down/256?cb=20250529161122",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/85/Lord_Icon_Bruce_Banner.png/revision/latest/scale-to-width-down/256?cb=20251101024427",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/47/Champion_Icon_Bruce_Banner_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222231331",
  },
  {
    name: "Human Torch",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f1/Hero_Icon_Human_Torch.png/revision/latest/scale-to-width-down/256?cb=20250529161129",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e6/Lord_Icon_Human_Torch.png/revision/latest/scale-to-width-down/256?cb=20251101024548",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2b/Champion_Icon_Human_Torch_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222233907",
  },
  {
    name: "Invisible Woman",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/25/Hero_Icon_Invisible_Woman.png/revision/latest/scale-to-width-down/256?cb=20250529161130",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/08/Lord_Icon_Invisible_Woman.png/revision/latest/scale-to-width-down/256?cb=20251101024611",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e1/Champion_Icon_Invisible_Woman_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223000029",
  },
  {
    name: "Iron Fist",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c4/Hero_Icon_Iron_Fist.png/revision/latest/scale-to-width-down/256?cb=20250529161131",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/51/Lord_Icon_Iron_Fist.png/revision/latest/scale-to-width-down/256?cb=20251101024636",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/ff/Champion_Icon_Iron_Fist_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223013449",
  },
  {
    name: "Iron Man",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/5f/Hero_Icon_Iron_Man.png/revision/latest/scale-to-width-down/256?cb=20250529161131",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/06/Lord_Icon_Iron_Man.png/revision/latest/scale-to-width-down/256?cb=20251101024659",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e9/Champion_Icon_Iron_Man_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223013742",
  },
  {
    name: "Jeff the Land Shark",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e4/Hero_Icon_Jeff_the_Land_Shark.png/revision/latest/scale-to-width-down/256?cb=20250529161132",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/6c/Lord_Icon_Jeff_the_Land_Shark.png/revision/latest/scale-to-width-down/256?cb=20251101024720",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/52/Champion_Icon_Jeff_the_Land_Shark_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223013950",
  },
  {
    name: "Loki",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/05/Hero_Icon_Loki.png/revision/latest/scale-to-width-down/256?cb=20250529161133",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a8/Lord_Icon_Loki.png/revision/latest/scale-to-width-down/256?cb=20251101024739",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c2/Champion_Icon_Loki_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222233440",
  },
  {
    name: "Luna Snow",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/76/Hero_Icon_Luna_Snow.png/revision/latest/scale-to-width-down/256?cb=20250529161134",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/45/Lord_Icon_Luna_Snow.png/revision/latest/scale-to-width-down/256?cb=20251101024846",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/59/Champion_Icon_Luna_Snow_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222235337",
  },
  {
    name: "Magik",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a0/Hero_Icon_Magik.png/revision/latest/scale-to-width-down/256?cb=20250529161135",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/34/Lord_Icon_Magik.png/revision/latest/scale-to-width-down/256?cb=20251101024906",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/63/Champion_Icon_Magik_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223014235",
  },
  {
    name: "Magneto",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/72/Hero_Icon_Magneto.png/revision/latest/scale-to-width-down/256?cb=20250529161136",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/99/Lord_Icon_Magneto.png/revision/latest/scale-to-width-down/256?cb=20251101024947",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f0/Champion_Icon_Magneto_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223014601",
  },
  {
    name: "Mantis",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d1/Hero_Icon_Mantis.png/revision/latest/scale-to-width-down/256?cb=20250529161137",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/9c/Lord_Icon_Mantis.png/revision/latest/scale-to-width-down/256?cb=20251101025007",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/29/Champion_Icon_Mantis_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223014745",
  },
  {
    name: "Mister Fantastic",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f5/Hero_Icon_Mister_Fantastic.png/revision/latest/scale-to-width-down/256?cb=20250529161138",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2e/Lord_Icon_Mister_Fantastic.png/revision/latest/scale-to-width-down/256?cb=20251101025030",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/ea/Champion_Icon_Mister_Fantastic_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223015028",
  },
  {
    name: "Moon Knight",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/ff/Hero_Icon_Moon_Knight.png/revision/latest/scale-to-width-down/256?cb=20250529161137",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/eb/Lord_Icon_Moon_Knight.png/revision/latest/scale-to-width-down/256?cb=20251101025105",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/89/Champion_Icon_Moon_Knight_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223015226",
  },
  {
    name: "Namor",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d5/Hero_Icon_Namor.png/revision/latest/scale-to-width-down/256?cb=20250529161139",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/86/Lord_Icon_Namor.png/revision/latest/scale-to-width-down/256?cb=20251101025215",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/0a/Champion_Icon_Namor_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223015441",
  },
  {
    name: "Peni Parker",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c8/Hero_Icon_Peni_Parker.png/revision/latest/scale-to-width-down/256?cb=20250529161140",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/79/Lord_Icon_Peni_Parker.png/revision/latest/scale-to-width-down/256?cb=20251101025235",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/1/1f/Champion_Icon_Peni_Parker_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223015653",
  },
  {
    name: "Phoenix",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/53/Hero_Icon_Phoenix.png/revision/latest/scale-to-width-down/150?cb=20250716005512",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/52/Lord_Icon_Phoenix.png/revision/latest/scale-to-width-down/150?cb=20251101025401",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/6c/Champion_Icon_Phoenix_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223015930",
  },
  {
    name: "Psylocke",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a2/Hero_Icon_Psylocke.png/revision/latest/scale-to-width-down/150?cb=20250529161141",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3f/Lord_Icon_Psylocke.png/revision/latest/scale-to-width-down/150?cb=20251101025418",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/0c/Champion_Icon_Psylocke_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223015930",
  },
  {
    name: "Rocket Raccoon",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/b/ba/Hero_Icon_Rocket_Raccoon.png/revision/latest/scale-to-width-down/150?cb=20250529161143",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/79/Lord_Icon_Rocket_Raccoon.png/revision/latest/scale-to-width-down/150?cb=20251101025522",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/9/94/Champion_Icon_Rocket_Raccoon_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223020147",
  },
  {
    name: "Rogue",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/ee/Hero_Icon_Rogue.png/revision/latest/scale-to-width-down/150?cb=20251212195749",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c8/Lord_Icon_Rogue.png/revision/latest/scale-to-width-down/150?cb=20251216020303",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d3/Champion_Icon_Rogue_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223000919",
  },
  {
    name: "Scarlet Witch",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3a/Hero_Icon_Scarlet_Witch.png/revision/latest/scale-to-width-down/150?cb=20250529161143",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d3/Lord_Icon_Scarlet_Witch.png/revision/latest/scale-to-width-down/150?cb=20251101025543",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/4b/Champion_Icon_Scarlet_Witch_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260222234629",
  },
  {
    name: "Spider-Man",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e5/Hero_Icon_Spider-Man.png/revision/latest/scale-to-width-down/150?cb=20250529161144",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/b/b7/Lord_Icon_Spider-Man.png/revision/latest/scale-to-width-down/150?cb=20251101025702",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/1/13/Champion_Icon_Spider-Man_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223020440",
  },
  {
    name: "Squirrel Girl",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/1/1d/Hero_Icon_Squirrel_Girl.png/revision/latest/scale-to-width-down/150?cb=20250529161145",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2a/Lord_Icon_Squirrel_Girl.png/revision/latest/scale-to-width-down/150?cb=20251101025724",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/5/5b/Champion_Icon_Squirrel_Girl_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223020633",
  },
  {
    name: "Star-Lord",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/78/Hero_Icon_Star-Lord.png/revision/latest/scale-to-width-down/150?cb=20250529161146",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3d/Lord_Icon_Star-Lord.png/revision/latest/scale-to-width-down/150?cb=20251101025741",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/68/Champion_Icon_Star-Lord_Animated.gif/revision/latest/scale-to-width-down/150?cb=20260223020838",
  },
  {
    name: "Storm",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f1/Hero_Icon_Storm.png/revision/latest/scale-to-width-down/256?cb=20250529161147",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d7/Lord_Icon_Storm.png/revision/latest/scale-to-width-down/256?cb=20251101025558",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/42/Champion_Icon_Storm_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222230113",
  },
  {
    name: "The Punisher",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/f/f1/Hero_Icon_The_Punisher.png/revision/latest/scale-to-width-down/256?cb=20250529161142",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/7d/Lord_Icon_The_Punisher.png/revision/latest/scale-to-width-down/256?cb=20251101025936",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/78/Champion_Icon_The_Punisher_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260222230814",
  },
  {
    name: "The Thing",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/e/e1/Hero_Icon_The_Thing.png/revision/latest/scale-to-width-down/256?cb=20250529161148",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2d/Lord_Icon_The_Thing.png/revision/latest/scale-to-width-down/256?cb=20251101025952",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c7/Champion_Icon_The_Thing_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223021110",
  },
  {
    name: "Thor",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/0b/Hero_Icon_Thor.png/revision/latest/scale-to-width-down/256?cb=20250529161149",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/0/0a/Lord_Icon_Thor.png/revision/latest/scale-to-width-down/256?cb=20251101030012",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/b/b6/Champion_Icon_Thor_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223021334",
  },
  {
    name: "Ultron",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/36/Hero_Icon_Ultron.png/revision/latest/scale-to-width-down/256?cb=20250703101654",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a6/Lord_Icon_Ultron.png/revision/latest/scale-to-width-down/256?cb=20251101030115",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/60/Champion_Icon_Ultron_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223021643",
  },
  {
    name: "Venom",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/85/Hero_Icon_Venom.png/revision/latest/scale-to-width-down/256?cb=20250529161150",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/68/Lord_Icon_Venom.png/revision/latest/scale-to-width-down/256?cb=20251101030130",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3a/Champion_Icon_Venom_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223022431",
  },
  {
    name: "White Fox",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a4/White_Fox_DEFAULT_Table_Icon.png/revision/latest/scale-to-width-down/256?cb=20260319230020",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/d/df/Lord_Icon_White_Fox.png/revision/latest/scale-to-width-down/256?cb=20260322013740",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/8/8a/Champion_Icon_White_Fox_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260320191434",
  },
  {
    name: "Winter Soldier",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/4/48/Hero_Icon_Winter_Soldier.png/revision/latest/scale-to-width-down/256?cb=20250529161151",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/7/70/Lord_Icon_Winter_Soldier.png/revision/latest/scale-to-width-down/256?cb=20251101030200",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/b/b7/Champion_Icon_Winter_Soldier_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223022944",
  },
  {
    name: "Wolverine",
    defaultAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2e/Hero_Icon_Wolverine.png/revision/latest/scale-to-width-down/256?cb=20250529161151",
    deluxeAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/b/bb/Lord_Icon_Wolverine.png/revision/latest/scale-to-width-down/256?cb=20251101030222",
    dynamicAvatar: "https://static.wikia.nocookie.net/marvel-rivals/images/6/61/Champion_Icon_Wolverine_Animated.gif/revision/latest/scale-to-width-down/256?cb=20260223023252",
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
