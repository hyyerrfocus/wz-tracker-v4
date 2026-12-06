// Real item images for the wiki — every URL below was verified Dec 6, 2026
// (HTTP 200 + image content-type) against the World Zero Fandom wiki
// (static.wikia.nocookie.net, stable host; the cb= value is only a
// cache-buster). Two candidates were rejected and are NOT listed here:
// War Beast (returns HTML, not an image) and Butterfly Aura (HTTP 503).
// The community wiki (worldzeroanimerpg.wiki) is text-only — no images.
// Categories with no reliable images: pet creatures (only eggs/skill icons
// exist) and per-class portraits (none on either wiki). Where no image
// exists the UI falls back to a text badge — images are never guessed.

const W = 'https://static.wikia.nocookie.net/world-zero/images';

export const ITEM_IMAGES: Record<string, string> = {
  // Mounts
  'cerberus': `${W}/a/a9/Cerberus_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'ice cerberus': `${W}/9/9d/IceCerberus_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'aether cerberus': `${W}/a/ac/AetherCerberus_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222321`,
  'scarlet rhea': `${W}/c/c2/ScarletRhea_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'boarwolf': `${W}/9/91/Boarwolf_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'hellhorse': `${W}/a/ae/Hellhorse_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'golden dragon': `${W}/4/45/Golden_Dragon.png/revision/latest?cb=20250821005735`,
  'pony': `${W}/b/b1/Pony.png/revision/latest?cb=20250404141039`,
  'gold rhea': `${W}/e/ee/GoldRhea_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'phoenix': `${W}/1/14/Phoenix_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'pegasus': `${W}/c/cf/Pegasus_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'unicorn': `${W}/7/7c/Unicorn_icon.png/revision/latest/scale-to-width-down/127?cb=20230715222322`,
  'rubber ducky': `${W}/9/95/Rubber_Ducky.png/revision/latest?cb=20250512103701`,
  // Auras (icons are small, ~44px — shown as thumbnails)
  'electric aura': `${W}/f/f0/Electric_Aura.PNG/revision/latest/scale-to-width-down/44?cb=20200827235324`,
  'halo aura': `${W}/2/2f/Halo_Aura.PNG/revision/latest/scale-to-width-down/44?cb=20200828001917`,
  'breeze aura': `${W}/1/13/Breeze_Aura.png/revision/latest/scale-to-width-down/44?cb=20220618093014`,
  'stardust aura': `${W}/f/fa/Stardust_Aura-0.PNG/revision/latest/scale-to-width-down/43?cb=20201006154511`,
  'thunder aura': `${W}/2/26/Thunder_Aura.PNG/revision/latest/scale-to-width-down/44?cb=20200902160022`,
  'venom aura': `${W}/2/27/Venom_Aura.png/revision/latest/scale-to-width-down/44?cb=20220223021758`,
  'sunburst aura': `${W}/6/61/Sunburst_Aura.png/revision/latest/scale-to-width-down/44?cb=20220618093015`,
  'bonfire aura': `${W}/9/9e/BonfireAura.png/revision/latest/scale-to-width-down/44?cb=20201223072245`,
  'death skull aura': `${W}/f/fb/Death_Skull_Aura.PNG/revision/latest/scale-to-width-down/44?cb=20201003013636`,
  // Costumes (Cash Shop)
  'blademaster outfit': `${W}/1/1f/BlademasterOutfit_icon.png/revision/latest?cb=20230701185649`,
  'cogwork armor': `${W}/2/23/CogworkArmor_icon.png/revision/latest/scale-to-width-down/99?cb=20230702101445`,
  'dragon dress': `${W}/0/02/Dragon_dress_icon.png/revision/latest?cb=20231018223458`,
  'shadowblade cloak': `${W}/3/3f/Shadowblade_cloak.png/revision/latest?cb=20231018223807`,
  'shark onesie': `${W}/a/af/Shark_onesie.JPG/revision/latest/scale-to-width-down/99?cb=20210628104338`,
  // Weapon skins (Cash Shop)
  'godly axe': `${W}/c/cf/GodlyAxe_icon.png/revision/latest/scale-to-width-down/128?cb=20230824091800`,
  'alien bow': `${W}/b/ba/AlienBow_icon.png/revision/latest/scale-to-width-down/128?cb=20230824091509`,
  'frost greatsword': `${W}/b/b6/FrostGreatsword_icon.png/revision/latest/scale-to-width-down/128?cb=20230824091727`,
  'katana': `${W}/b/b0/Katana_icon.png/revision/latest/scale-to-width-down/128?cb=20230824091903`,
  'moon staff': `${W}/9/9e/MoonStaff_icon.png/revision/latest/scale-to-width-down/128?cb=20230824091914`,
  'kingslayer longsword': `${W}/2/20/KingslayerLongsword_icon.png/revision/latest/scale-to-width-down/128?cb=20230824085949`,
  // Pet-related icons (no pet creature portraits exist on either wiki)
  'star egg': `${W}/d/de/StarEgg_icon.png/revision/latest/scale-to-width-down/128?cb=20230923092249`,
  'pet candy': `${W}/8/8e/PetCandy_icon.png/revision/latest/scale-to-width-down/127?cb=20230705033227`,
  'bite': `${W}/2/29/Bite.png/revision/latest?cb=20230905035903`,
  'fireball': `${W}/a/ae/Fireball.png/revision/latest/scale-to-width-down/88?cb=20230905031830`,
  'heal pulse': `${W}/6/66/HealPulse_icon.png/revision/latest?cb=20230905034517`,
  // Utility icons
  'dodge': `${W}/b/b2/Dodge.png/revision/latest?cb=20230904070654`,
  'perk swap': `${W}/5/57/Perk_swap.png/revision/latest/scale-to-width-down/128?cb=20241127214739`,
};

function normalize(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Look up a verified image for an item name. Returns undefined when none exists. */
export function itemImage(name: string): string | undefined {
  const key = normalize(name);
  if (ITEM_IMAGES[key]) return ITEM_IMAGES[key];
  // Try stripping a trailing "mount"/"aura" style suffix is not needed —
  // the map keys already match plain item names. Fall back to a
  // starts-with match so e.g. "Cerberus (Mount)" still resolves.
  for (const k of Object.keys(ITEM_IMAGES)) {
    if (key.startsWith(k) || k.startsWith(key)) return ITEM_IMAGES[k];
  }
  return undefined;
}
