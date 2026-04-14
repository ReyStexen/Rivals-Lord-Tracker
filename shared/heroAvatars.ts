// Hero avatar URLs for all 3 proficiency tiers
// Hosted on CDN for reliable loading (no hotlink protection issues)
// Default (Agent-Captain), Deluxe/Lord (Lord), Dynamic/Champion (Champion animated)
export const heroAvatars: Record<string, { default: string; deluxe: string; dynamic: string }> = {
  "Adam Warlock": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Adam_Warlock_fb8e0f70.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Adam_Warlock_1d14f57c.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Adam_Warlock_a6fa75bf.gif",
  },
  "Angela": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Angela_69beeb43.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Angela_e0eeb232.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Angela_e78b8d1e.gif",
  },
  "Black Panther": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Black_Panther_327e7b16.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Black_Panther_19d86f24.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Black_Panther_7d4679f6.gif",
  },
  "Black Widow": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Black_Widow_bfee241f.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Black_Widow_67492456.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Black_Widow_023a5a2c.gif",
  },
  "Blade": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Blade_d4fecf11.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Blade_2da60fbd.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Blade_54d40868.gif",
  },
  "Bruce Banner": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Bruce_Banner_617ac420.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Bruce_Banner_f5abe066.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Bruce_Banner_4d065a7c.gif",
  },
  "Captain America": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Captain_America_cae59e7e.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Captain_America_1ac19a65.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Captain_America_0dc09253.gif",
  },
  "Cloak & Dagger": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Cloak_&_Dagger_27e2044b.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Cloak_&_Dagger_d1d34a5c.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Cloak_&_Dagger_759728f1.gif",
  },
  "Daredevil": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Daredevil_0595f3e4.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Daredevil_d639dcfe.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Daredevil_47f9057d.gif",
  },
  "Deadpool": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Deadpool_8f0dfcd7.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Deadpool_4778c083.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Deadpool_c22f15a0.gif",
  },
  "Doctor Strange": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Doctor_Strange_d40cef6f.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Doctor_Strange_f7d4bfa4.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Doctor_Strange_18a98be9.gif",
  },
  "Elsa Bloodstone": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Elsa_Bloodstone_c0228bd9.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Elsa_Bloodstone_6e64c9f8.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Elsa_Bloodstone_7aadd0f3.gif",
  },
  "Emma Frost": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Emma_Frost_ca3a4025.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Emma_Frost_da7a4521.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Emma_Frost_7b9b588f.gif",
  },
  "Gambit": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Gambit_14a235a2.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Gambit_be3cfc97.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Gambit_86b0bcda.gif",
  },
  "Groot": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Groot_651ee764.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Groot_a9c6f938.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Groot_758b0b3f.gif",
  },
  "Hawkeye": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Hawkeye_17faff12.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Hawkeye_e17fa6fe.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Hawkeye_3e6a4796.gif",
  },
  "Hela": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Hela_5a018d75.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Hela_96bec9b3.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Hela_1df929bf.gif",
  },
  "Human Torch": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Human_Torch_c324dcfc.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Human_Torch_ef546238.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Human_Torch_42b9a8d4.gif",
  },
  "Invisible Woman": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Invisible_Woman_f8234e9e.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Invisible_Woman_524ca8d8.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Invisible_Woman_8edc56de.gif",
  },
  "Iron Fist": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Iron_Fist_3cfbfa46.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Iron_Fist_e615308f.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Iron_Fist_4a88f232.gif",
  },
  "Iron Man": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Iron_Man_6b09962d.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Iron_Man_0239a978.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Iron_Man_93c3f8e0.gif",
  },
  "Jeff the Land Shark": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Jeff_the_Land_Shark_dc47e633.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Jeff_the_Land_Shark_f164f35d.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Jeff_the_Land_Shark_2cc2f28a.gif",
  },
  "Loki": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Loki_53c28c91.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Loki_a8ef3997.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Loki_4f5c2acf.gif",
  },
  "Luna Snow": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Luna_Snow_f131c7a4.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Luna_Snow_f7d75a72.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Luna_Snow_f2adcd8a.gif",
  },
  "Magik": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Magik_dec9956f.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Magik_133a0ebf.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Magik_7ad0a749.gif",
  },
  "Magneto": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Magneto_36a50574.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Magneto_73128672.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Magneto_a77a3e33.gif",
  },
  "Mantis": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Mantis_50adfa21.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Mantis_f9c0ef0d.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Mantis_97fc1ea6.gif",
  },
  "Mister Fantastic": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Mister_Fantastic_ffe3c42c.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Mister_Fantastic_5079699c.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Mister_Fantastic_428a3e3a.gif",
  },
  "Moon Knight": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Moon_Knight_beeb01b8.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Moon_Knight_1207b0a6.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Moon_Knight_00ea6de1.gif",
  },
  "Namor": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Namor_98bf2da9.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Namor_bbca817a.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Namor_47f38fc1.gif",
  },
  "Peni Parker": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Peni_Parker_44d22341.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Peni_Parker_eedde033.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Peni_Parker_9560decb.gif",
  },
  "Phoenix": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Phoenix_288684c6.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Phoenix_023b6f61.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Phoenix_65b7c7c2.gif",
  },
  "Psylocke": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Psylocke_646bee4c.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Psylocke_a7728941.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Psylocke_1bd90983.gif",
  },
  "Rocket Raccoon": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Rocket_Raccoon_9aee21f9.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Rocket_Raccoon_90493be8.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Rocket_Raccoon_928bd771.gif",
  },
  "Rogue": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Rogue_c9dac8de.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Rogue_70d9b651.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Rogue_9e5b6690.gif",
  },
  "Scarlet Witch": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Scarlet_Witch_3df0a103.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Scarlet_Witch_7395d675.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Scarlet_Witch_c876f06b.gif",
  },
  "Spider-Man": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Spider-Man_12211ef5.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Spider-Man_31cbc787.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Spider-Man_1d21e14c.gif",
  },
  "Squirrel Girl": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Squirrel_Girl_4a7dc9ec.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Squirrel_Girl_d76e680f.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Squirrel_Girl_b3177332.gif",
  },
  "Star-Lord": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Star-Lord_64607020.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Star-Lord_cd62b8fc.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Star-Lord_151b1c65.gif",
  },
  "Storm": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Storm_4a928e6c.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Storm_2e3162e5.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Storm_a3dd5f7f.gif",
  },
  "The Punisher": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/The_Punisher_599b2915.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/The_Punisher_9a4dba43.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/The_Punisher_34d5b8e1.gif",
  },
  "The Thing": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/The_Thing_08619b9b.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/The_Thing_d58af39c.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/The_Thing_0571faf4.gif",
  },
  "Thor": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Thor_c33ca013.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Thor_07c24053.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Thor_76138535.gif",
  },
  "Ultron": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Ultron_d0967518.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Ultron_e3b5265b.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Ultron_0c1c24c7.gif",
  },
  "Venom": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Venom_34b9d3d2.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Venom_f8fa1617.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Venom_6258728d.gif",
  },
  "White Fox": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/White_Fox_0b6ecacc.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/White_Fox_4a4d0079.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/White_Fox_8ee51902.gif",
  },
  "Winter Soldier": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Winter_Soldier_00ee569a.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Winter_Soldier_6008197b.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Winter_Soldier_80dad146.gif",
  },
  "Wolverine": {
    default: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Wolverine_2bbfed88.png",
    deluxe: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Wolverine_68af4701.png",
    dynamic: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/Wolverine_d48e2070.gif",
  },
};

// Helper function to get avatar URL based on hero level
export function getHeroAvatarForLevel(heroName: string, level: number): string {
  const avatars = heroAvatars[heroName];
  if (!avatars) {
    return ""; // Fallback if hero not found
  }
  // Champion tier (level 50-70)
  if (level >= 50 && avatars.dynamic) {
    return avatars.dynamic;
  }
  // Lord tier (level 25-49)
  if (level >= 25 && avatars.deluxe) {
    return avatars.deluxe;
  }
  // Default tier (level 1-24)
  return avatars.default;
}

// Helper function to get all avatars for a hero
export function getHeroAvatars(heroName: string) {
  return heroAvatars[heroName] || null;
}

// Export all avatars as HERO_AVATARS for backward compatibility
export const HERO_AVATARS = heroAvatars;
