// World Zero wiki content — curated from the Master Knowledge File v3.8
// (Nov 15, 2026), the May 2025 CommunityOne guide, the full Discord
// #game-news chronicle (Oct 2025 – Dec 2026), and the Fandom Mounts page
// (Dec 6, 2026). Every claim was spot-checked against the source files.
// Rules: no trading values anywhere, no exploiter content. The Christmas
// Dec 11, 2026 event is included from the official Dec 4, 2026 announcement.
// Where the sources disagree the tab states both figures.
// The tracker's live point model is canonical for point figures.

import { PERKS, PET_SKILLS, PET_SKILL_TIERS, PRESTIGE_TABLE, T5_MATERIALS } from './gear';
import { MOUNTS } from './mounts';
import { TIMELINE, SEASONS } from './events';

export interface InfoTable {
  title?: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface InfoCard {
  title: string;
  subtitle?: string;
  image?: string;
  badge?: string;
  badgeColor?: string;
  body?: string;
}

export interface InfoCallout {
  tone: 'warn' | 'info' | 'tip';
  text: string;
}

export interface InfoLink {
  label: string;
  url: string;
  note?: string;
}

export type CatalogKind = 'auras' | 'cosmetics';

export interface InfoSection {
  id: string;
  title: string;
  subtitle: string;
  intro?: string;
  items?: string[];
  callouts?: InfoCallout[];
  tables?: InfoTable[];
  cards?: InfoCard[];
  catalog?: CatalogKind;
  links?: InfoLink[];
}

export const WIKI_LAST_UPDATED = 'Dec 6, 2026';

// ---- helpers to turn the parsed data files into wiki tables ----------

function perkRows(names: string[]): string[][] {
  const byName = new Map(PERKS.map((p) => [p.name.toLowerCase(), p]));
  const rows: string[][] = [];
  for (const n of names) {
    const p = byName.get(n.toLowerCase());
    if (p) rows.push([p.name, p.range, p.desc]);
  }
  return rows;
}

const T5_PERK_RATES: InfoTable = {
  title: 'World 10 exclusive T5 perks — Arcane Tower drop rates',
  columns: ['Perk', 'Max value', 'Drop rate'],
  rows: [
    ['Ferocious', '40%', '1 in 2,169'],
    ['Vampiric', '15%', '1 in 1,136'],
    ['Self Destruct', '50%', '1 in 2,822'],
  ],
  note: 'Ferocious, Vampiric and Self Destruct are World 10 exclusives (Arcane Tower drops only).',
};

function t5MaterialsTable(): InfoTable {
  return {
    title: 'Tier 5 upgrade materials by world',
    columns: ['World', 'Materials'],
    rows: T5_MATERIALS.map((w) => [`World ${w.world}`, w.items.join(', ')]),
    note: 'Zero Gear (Tier 6) is crafted at the Zero Altar from 7 unique Tier 5 pieces — one of each weapon/armor type, each from a different world, no duplicates.',
  };
}

function petSkillsTable(): InfoTable {
  const groups = ['Offensive', 'Support', 'Special'];
  const rows: string[][] = [];
  for (const g of groups) {
    for (const s of PET_SKILLS.filter((x) => x.group === g)) {
      rows.push([s.name, g, s.stats, s.desc]);
    }
  }
  return {
    title: 'Pet skills',
    columns: ['Skill', 'Group', 'Numbers', 'Effect'],
    rows,
    note: 'Skill numbers are from the file.',
  };
}

function petSkillTiersTable(): InfoTable {
  const tierLabel: Record<string, string> = {
    S: 'S — Speedrun Meta',
    'S-': 'S- — Borderline',
    A: 'A — Solid',
    B: 'B — Viable',
    C: 'C — Weak',
    D: 'D — Terrible',
    F: 'F — Useless',
  };
  return {
    title: 'Pet skill tier list — May 2025',
    columns: ['Skill', 'Tier', 'Obtainability', 'Notes'],
    rows: PET_SKILL_TIERS.map((s) => [s.name, tierLabel[s.tier] ?? s.tier, s.stars, s.desc]),
    note: 'From the "World//Zero Tier Lists" doc, captured June 16, 2025 (the class list in the same doc was last updated May 24, 2025). Stars show how easy a skill is to obtain, not in-game rarity. The list predates Leviathan, Starbreaker and Crusader and the Oct 30, 2026 balance changes — a dated snapshot, not current advice. Dragon Breath and Boulder Stance are marked "No Longer Obtainable" in the list. An earlier April 26, 2025 capture had Energy Charger in S and no Tough Love; by June, Tough Love is in S and Energy Charger (as Galactic Charger / Energy Charger) is in S-.',
  };
}

function classTierTable(): InfoTable {
  return {
    title: 'Class tier list — May 24, 2025',
    columns: ['Class', 'Tier', 'Clear-time gap', 'Notes'],
    rows: [
      ["Guardian", "S \u2014 Meta", "-4.9% \u00b7 \u25b2 +1", "Guardian has a really easy gameplay loop to grasp. [E] Aggro Draw to temporarily \"immobilize\" the enemies and obliterate them with [F] Slash Fury. It's simple, but effective."],
      ["Stormcaller", "S \u2014 Meta", "-5.3% \u00b7 \u25b2 +1", "[E] Supercharge allows this class to decimate crowds of mobs. It also has [F] Storm Surge, which can destroy a whole room of enemies effortlessly and without needing Supercharge."],
      ["Necromancer", "S \u2014 Meta", "-7.3% \u00b7 \u25bc -2", "Its massive damage on 4x charged [R] Spirit Burst, the AoE & Hexed status from [F] Spirit Cavern make it a powerful mob clearer. [X] Undead Army completely melts bosses."],
      ["Dragoon", "S- \u2014 Borderline", "-10.9% \u00b7 \u25b2 +1", "Dragoon has a full set of strong, short cooldown abilities. Dragon Mode's movement speed and damage boost lets it breeze through dungeons. It takes a lot of hits, but has solid defense."],
      ["Shadowblade", "S- \u2014 Borderline", "-11.3% \u00b7 \u25bc -1", "Shadowblade uses [E] Shadow Cloak and [X] Realm of Shadows to guarantee critical hits. Pairing this up with Glass is a powerful combination that lets it clear mobs and bosses quickly."],
      ["Warlord", "S- \u2014 Borderline", "-13.4% \u00b7 \u25b2 +1", "[F] Chains of War is your shining star. Its large hitbox can nicely deal with mobs and enhance the attack power of strong pet skills like Black Hole, Skeletal Slash, or Penguin Slide."],
      ["Demon", "A \u2014 Solid", "-15.1% \u00b7 \u25b2 +1", "It has poor mob-killing potential, but [E] Dark Binding + [X] Demon Prince's insane damage boost combined with pets make it an excellent boss killer. [F] Life Steal makes it fairly tanky."],
      ["Mage of Shadows", "A \u2014 Solid", "-15.4% \u00b7 \u25bc -1", "Its performance revolves around [X] Shadow Form. High cooldowns prevent it from keeping up good DPS for long, but it's still easy to play. Without Energy Charger, this class is much lower."],
      ["Berserker", "A \u2014 Solid", "-16.7%", "Energy Charger pet skill greatly improves performance of this class as [X] Rage completely melts mobs and bosses alike and makes [F] Fissure extremely powerful."],
      ["Spirit Archer", "A \u2014 Solid", "-16.9%", "[X] Paracausal Wings and [E] Piercing Arrow are strong mob killers. Broken Heart pet skill greatly increases its DPS against bosses, where Spirit Archer suffers the most."],
      ["Dual Wielder", "B \u2014 Viable", "-17.4%", "[E] Combat Rhythm and [F] Cross Slash are completely busted boss killers; however, it has pretty poor AoE, forcing you to work on your positioning when fighting mobs."],
      ["Hunter", "B \u2014 Viable", "-21.0%", "Hunter has a great single-target DPS, but it struggles at dealing with mob crowds efficiently due to the [R] Familiar often getting stuck or stealing Aggro when you don't want it to."],
      ["Elementalist", "B \u2014 Viable", "-24.4%", "Elementalist is known for having amazing damage over time from Super Frost, Burn and Shock, but the low base damage and high cooldowns make it slow at dungeon clearing."],
      ["Summoner", "C \u2014 Weak", "-31.9%", "[E] Summons are extremely fragile and you often have to immediately explode them. Despite being an amazing boss killer, it's the single worst mob-clearing class in the game."],
      ["Mage of Light", "C \u2014 Weak", "-37.5%", "It's almost unkillable with [E] Healing Circle and [F] Barrier, but having only one attacking move makes it pretty slow for clearing dungeons. Its self buff isn't enough to make it viable."],
      ["Paladin", "C \u2014 Weak", "-44.4%", "Paladin is also unkillable with its several defensive skills. [F] Light Thrust is alright, but the cooldown is too high. Paladin Light is a strong status effect, but it's not enough to be viable."],
    ],
    note: 'From the "World//Zero Tier Lists" doc, last updated May 24, 2025, based on solo speedruns in nightmare dungeons on challenge mode. Percentages are clear-time gaps vs the top class; arrows show movement since the May 17, 2025 update. The Sep 2026 class guidance in this wiki is newer — this list is a dated snapshot and predates Leviathan, Starbreaker and Crusader and the Oct 30, 2026 balance changes.',
  };
}

function extraAurasTable(): InfoTable {
  return {
    title: 'Auras named in the May 2025 CommunityOne guide',
    columns: ['Aura', 'Note'],
    rows: [
      ['Glitch', 'Named in the May 2025 guide; the chest it comes from is not recorded there.'],
      ['Gold Coins', 'Named in the May 2025 guide; the chest it comes from is not recorded there.'],
      ['Unstable', 'Named in the May 2025 guide; the chest it comes from is not recorded there.'],
      ['Yin/Yang', 'Named in the May 2025 guide; the chest it comes from is not recorded there.'],
    ],
    note: 'These four auras are named in the May 2025 CommunityOne guide but do not appear in the aura chest tables above.',
  };
}

function extraCostumesTable(): InfoTable {
  return {
    title: 'Costumes & accessories named in the May 2025 CommunityOne guide',
    columns: ['Item', 'Note'],
    rows: [
      ["Amethyst Armor", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Amethyst Helmet", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Female School #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Female School #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Maid #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Maid #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Male School #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Male School #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Mgc #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Mgc #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Pop Star F", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Pop Star M", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["SWR #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["SWR #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Snowboard #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Summoner Robe", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Trench #1", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Trench #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Tux #2", 'Named in the May 2025 guide; not in the chest catalogs above.'],
      ["Warlord Armor", 'Named in the May 2025 guide; not in the chest catalogs above.'],
    ],
    note: 'These names come from the May 2025 CommunityOne guide and do not appear in the chest catalogs above.',
  };
}


function prestigeTable(): InfoTable {
  return {
    title: 'Prestige rewards',
    columns: ['Prestige', 'XP boost', 'T5 drop rate', 'Unlocks'],
    rows: PRESTIGE_TABLE.map((r) => [`${r.prestige}`, r.xp, r.t5drop, r.unlocks]),
    note: 'Unlock Prestige at level 135 in World 1. Prestige resets level, quest progress and equipped gear; inventory, pets, mounts, classes, cosmetics and side quests stay. It cannot be undone.',
  };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function fmtDate(iso: string): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

function mountsTable(): InfoTable {
  return {
    title: `Mounts (${MOUNTS.length} by name)`,
    columns: ['Mount', 'How to get', 'Cost'],
    rows: MOUNTS.map((m) => [m.name, m.source, m.cost || '—']),
    note: 'Mounts are summoned with Z (1-second cooldown). Every mount gives the same speed boost; you cannot use skills or emotes while mounted. Some mounts glide, some have multiple seats.',
  };
}

function seasonsTable(): InfoTable {
  return {
    title: 'Guild seasons 17–23',
    columns: ['Season', 'Dates', 'Top 100 mount'],
    rows: SEASONS.map((s) => [
      `Season ${s.season}`,
      `${fmtDate(s.start)} – ${fmtDate(s.end)}`,
      s.mount,
    ]),
  };
}

function timelineTable(): InfoTable {
  return {
    title: `Events & updates (${TIMELINE.length} announcements)`,
    columns: ['Date', 'Update'],
    rows: TIMELINE.map((e) => [fmtDate(e.date), e.text]),
  };
}

function guildPointsTable(): InfoTable {
  // The tracker's live point model, read from WORLDS_DATA in App.tsx
  // (per-dungeon normal/challenge values) plus 15 GP per tower (7 towers)
  // and 175 GP from daily quests. This is canonical for this tool.
  const worlds: [number, number, number][] = [
    // [world, normal GP, challenge GP]
    [1, 5, 10],
    [2, 6, 10],
    [3, 6, 9],
    [4, 9, 12],
    [5, 7, 9],
    [6, 8, 10],
    [7, 10, 12],
    [8, 11, 13],
    [9, 12, 14],
    [10, 14, 16],
  ];
  const rows: string[][] = worlds.map(([w, n, c]) => [`World ${w}`, `${n}`, `${c}`, `${n + c}`]);
  rows.push(['All towers (7)', '—', '—', '105']);
  rows.push(['Daily quests', '—', '—', '175']);
  rows.push(['Total before Infinite Tower', '—', '—', '483']);
  return {
    title: 'Guild Points — the tracker\'s live point model (canonical for this tool)',
    columns: ['Source', 'Normal GP', 'Challenge GP', 'Total GP'],
    rows,
    note: 'Infinite Tower adds 5 GP per 5 floors above floor 150. Nightmare dungeons give no Guild Points. The file\'s §IX lists different per-world figures (12/12/15/21/29/33/37/41/45/49, 294 total) and a 513 daily cap.',
  };
}

export const GAME_INFO: InfoSection[] = [
  {
    id: 'start',
    title: 'Getting Started',
    subtitle: 'New player essentials — controls, progression and day one',
    intro: 'World Zero is a Roblox anime RPG: explore 10 worlds, clear dungeons, level classes, collect pets, mounts and cosmetics, and climb the guild season leaderboard.',
    items: [
      'Move with WASD, jump with Space, sprint with Shift, and press Shift twice to dodge. Click for your first skill, then press Q / E / R for your class skills and F to dodge-roll. Press Z to ride your mount (1-second cooldown). Attack enemies to build your Ultimate meter; use P to reset your class.',
      'To change class, open the Class menu in your bag and double-click the class you want. Class changes reset your equipped weapon, so equip your weapons first. Class changes do not reset levels or XP.',
      'Each class uses its own weapon type and has a Basic, two Specials and an Ultimate plus a passive trait. Weapon type decides your class: Longsword → Swordmaster, Dual Swords → Dual Wielder, Greataxe → Defender, Greatsword → Guardian, Staff → Arcane Mage, Spear → Dragoon, Bow → Spirit Archer, Scythe → Demon.',
      'Day one: finish the intro quest line in World 1, equip every upgrade you find, save your crystals (they are the premium currency), and join a guild as soon as you can — guild points are the season grind.',
      'Gold is the in-game currency (combat, quests, dungeons, world events). Crystals are bought with Robux and spent on battlepasses, Cash Shop items, tier skips, outfit slots and perk rerolls — first-time crystal purchases get a bonus, and events sometimes run 20% off sales.',
      'Empowering lets you upgrade gear; Empowering Stones and Unravel Stones drop from dungeons. Loot has a preview before you accept it, and the completion screen can fast-equip better gear.',
      'Pet tip from the May 2025 guide: pets matter more than most new players think — feed them candy, fuse them, and cap your equipped perks early.',
      'Collection Book (added Dec 4, 2026): scroll to the bottom of the Quests menu to find it. It holds long-term milestones and achievements with special rewards for completing them.',
    ],
  },
  {
    id: 'leveling',
    title: 'Levelling',
    subtitle: 'From World 1 to the level cap — how fast, and what changes when',
    intro: 'The level cap is 175 (raised from 150 in the Heaven Raid update, Aug 14, 2026). Tier 4 classes unlock at exact levels — 90, 110 and 135 — not "around 60".',
    items: [
      'Worlds 1–3 are the fast phase: World 1 questing gets you to about level 25, World 2 to about 45, and World 3 to about 65. The World 1 boss is level 10, and World 2 boss levels are 25, 30, 35 and 40.',
      'Worlds 4–5 are the slower grind: World 4 takes you to about level 85 and World 5 to about 120. The World 4 boss is level 60. Expect the pace to drop here — this is where dungeon farming starts to matter.',
      'Worlds 6–8 cover level 120 up to about 170. The World 6 boss is level 130, World 7 is 160 and World 8 is 175.',
      'Worlds 9–10 push you from about 170 to the cap: World 9 boss is level 185 and World 10 is 200. Nightmare dungeons are the end-game grind.',
      'Fastest XP route: run the highest Nightmare dungeon you can clear, replay bosses, and stack multipliers — XP boosts from the Premium Pass, VIP+ and World boss events.',
      'Tier 4 unlocks are exact: Spirit Archer at level 90, Dragoon at level 110, Demon at level 135. The older May 2025 guide\'s "Tier 4 at 65" is out of date — do not use it.',
      'Boss fights reward big XP and chests: World 1 rewards 150 crystals and 700 XP, World 3 rewards 300 crystals and 1,000 XP, World 6 rewards 750 crystals, 5,000 XP, a T6 chest and 5 Guild Coins.',
      'XP caps exist per world: World 1 stops at level 10, World 2 at level 25, World 3 at level 40, World 4 at 50, World 5 at 75, World 6 at 90, World 7 at 110, World 8 at 130, World 9 at 150, and World 10 caps at 170.',
    ],
  },
  {
    id: 'classes',
    title: 'Classes & Mastery',
    subtitle: 'All 22 classes — weapon, role, unlock and skills',
    intro: 'Three starter classes, three more per tier, three prestige classes, and seven Mastery classes. Tier 2 unlocks at 15, Tier 3 at 35, Tier 4 at 90 / 110 / 135, Tier 5 at Prestige 1 / 2 / 4, and Mastery classes have their own unlock quests.',
    callouts: [
      {
        tone: 'warn',
        text: 'Skill text below is from the May 2025 guide. The Oct 30, 2026 balance changes nerfed Stormcaller and buffed Mage of Shadows.',
      },
      {
        tone: 'info',
        text: 'Tier guidance from the Sep 2026 community guides: S-tier Stormcaller, Necromancer and Mage of Shadows. Those guides predate Crusader (Oct 24, 2026) and the Oct 30, 2026 balance changes.',
      },
    ],
    cards: [
      { title: 'Arcane Mage', badge: 'Tier 1', badgeColor: '#9ca3af', subtitle: 'Ranged Damage · Staff · Starting class', body: 'Arcane Orbs (Rapid Basic), Arcane Blast (AoE damage), Arcane Wave (projectile burst). First class with a staff; low cooldowns, single arcane element.' },
      { title: 'Swordmaster', badge: 'Tier 1', badgeColor: '#9ca3af', subtitle: 'Melee Damage · Longsword · Starter', body: 'Slash, Crescent Strike, Leap Slash. Quick strikes, high attack speed.' },
      { title: 'Defender', badge: 'Tier 1', badgeColor: '#9ca3af', subtitle: 'Melee (Tank) · Greataxe · Starter', body: 'Slash, Groundbreaker, Spin Attack. High raw damage, slow attacks.' },
      { title: 'Dual Wielder', badge: 'Tier 2', badgeColor: '#22c55e', subtitle: 'Melee Damage · Dual Swords · Level 15 (or 200 Robux)', body: 'Slash, Combat Rhythm (passive attack-speed/crit buff), Dash Strike, Cross Slash, Blade Dance (Ultimate). First class with an ultimate; the Combat Rhythm meter doubles crits.' },
      { title: 'Elementalist', badge: 'Tier 2', badgeColor: '#22c55e', subtitle: 'Ranged Damage · Staff · Level 15', body: 'Upgrades Arcane Mage; high-damage AoE spells, ultimate adds lightning.' },
      { title: 'Guardian', badge: 'Tier 2', badgeColor: '#22c55e', subtitle: 'Tank · Greatsword · Level 15 (or 200 Robux)', body: 'Area control and high skill damage. Greatswords are class-specific to Guardian.' },
      { title: 'Paladin', badge: 'Tier 3', badgeColor: '#3b82f6', subtitle: 'Tank / Support · Longsword + Shield · Level 35 (or 400 Robux)', body: 'Heal and AoE sword attacks; passive taunts enemies. Upgrades the Swordmaster branch.' },
      { title: 'Mage of Light', badge: 'Tier 3', badgeColor: '#3b82f6', subtitle: 'Magic Support · Staff · Level 35 (or 400 Robux)', body: 'Healing orbs and buffs; specializes in support. Upgrades the Arcane branch.' },
      { title: 'Berserker', badge: 'Tier 3', badgeColor: '#3b82f6', subtitle: 'Melee Damage · Greataxe · Level 35 (or 400 Robux)', body: 'High-damage whirlwind skills at the cost of defense. Upgrades the Defender branch.' },
      { title: 'Spirit Archer', badge: 'Tier 4', badgeColor: '#a855f7', subtitle: 'Ranged Damage · Bow · Level 90 (or 800 Robux)', body: 'Arrow volleys and spirit crits.' },
      { title: 'Dragoon', badge: 'Tier 4', badgeColor: '#a855f7', subtitle: 'Melee Damage · Spear · Level 110 (or 800 Robux)', body: 'Polearm thrusts, gliding leaps. Upgrades Swordmaster via the Shadowblade branch.' },
      { title: 'Demon', badge: 'Tier 4', badgeColor: '#a855f7', subtitle: 'Melee Damage · Scythe · Level 135 (or 800 Robux)', body: 'Powerful self-heal and AoE scythe slashes; passive life-steal. Suggested loadout (Jun 2025): Armor 10% Rough Skin / 15% Energized / 100% Glass; Scythe 8% Attack UP / 15% Burn Chance / 40% Ferocious; Boss Pet 10% Boss Bane; Mob Pets 10% Elite Assassin.' },
      { title: 'Warlord', badge: 'Tier 5 · Prestige 1', badgeColor: '#f59e0b', subtitle: 'Melee / Tank · Greatsword + Shield · Prestige 1 (or 1,200 Robux)', body: 'Shield and sword combos, buffs to party. Suggested loadout (Apr 2025): Armor 10% Rough Skin / 15% Energized / 100% Glass; Greataxe 8% Attack UP / 15% Burn Chance / 40% Ferocious; Boss Pet 10% Boss Bane; Mob Pets 10% Elite Assassin. No specific perks needed on the shield.' },
      { title: 'Summoner', badge: 'Tier 5 · Prestige 2', badgeColor: '#f59e0b', subtitle: 'Summoner / Damage · Staff · Prestige 2 (or 1,200 Robux)', body: 'Summons creatures (wolves, phoenix) to fight. Attacks have a 25% chance per hit to grant a soul; each soul fills 40% of the summon bar.' },
      { title: 'Shadowblade', badge: 'Tier 5 · Prestige 4', badgeColor: '#f59e0b', subtitle: 'Melee Damage · Dual Swords · Prestige 4 (or 1,400 Robux)', body: 'Dual-wield mechanics with lifesteal perks.' },
      { title: 'Mage of Shadows', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Ranged Crowd-Control · Staff · 350 Infinite Tower floors as Elementalist (or 1,399 Robux)', body: 'Dark elemental orbs with chain-lightning effects, powerful CC ultimate. Buffed Oct 30, 2026.' },
      { title: 'Necromancer', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Melee / Damage · Scythe · 150 Nightmare dungeons as Demon (or 1,399 Robux)', body: 'Heavy life-steal slashes, passive buffs from defeating enemies. Nightmare dungeons are required for the unlock.' },
      { title: 'Hunter', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Ranged Damage · Bow · 200 level 100+ dungeon bosses as Spirit Archer (or 1,399 Robux)', body: 'Can tame familiars — a tamed mob keeps its special ability and fights for you permanently until you remove it. Familiars work like the Summoner\'s Greater Summon.' },
      { title: 'Stormcaller', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Ranged Damage · Staff · 400 Infinite Tower floors as Elementalist (or 1,399 Robux)', body: 'Chain Lightning and Thunder God ultimate. Supercharge: kills spawn Shock Bombs that detonate after 0.5s for AoE damage. Nerfed Oct 30, 2026.' },
      { title: 'Leviathan', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Spear · Defeat 10,000 level 100+ enemies in Dragon Mode as Dragoon (or 1,399 Robux)', body: 'Released Nov 14, 2025. The first Mastery class added after launch.' },
      { title: 'Starbreaker', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Dual Greatswords · Defeat 7,500 level 100+ enemies using Aggro Draw as Guardian (or 1,399 Robux)', body: 'Released Jan 30, 2026.' },
      { title: 'Crusader', badge: 'Mastery', badgeColor: '#eab308', subtitle: 'Longsword + Shield · Heal other players 5,000 times using Divine Retribution + Ring of Justice as Paladin (or 1,399 Robux)', body: 'Released Oct 24, 2026. The first Mastery class with a shield, and the first pure support class.' },
    ],
    tables: [classTierTable()],
  },
  {
    id: 'gear',
    title: 'Weapons, Armor & Zero Gear',
    subtitle: 'Tiers, materials and Zero Gear fusion',
    intro: 'Gear runs Tier 1 to Tier 6. Zero Gear (Tier 6) is the end-game craft: fuse seven unique Tier 5 pieces at the Zero Altar. Weapon types are class-locked — your weapon decides your class.',
    items: [
      'Gear tiers: T1 basics, T2 from World 2, T3 from World 3, T4 from Worlds 4–6, T5 from Worlds 7–10, T6 Zero Gear from fusion. A T3 example from the old guide is Razor (longsword); Frozen Longsword is T4 and Zero Longsword is T6.',
      'Weapon types by class: Longsword (Swordmaster, Paladin), Dual Swords (Dual Wielder, Shadowblade), Greataxe (Defender, Berserker), Greatsword (Guardian, Warlord), Staff (Arcane Mage, Elementalist, Mage of Light, Summoner, Mage of Shadows, Stormcaller), Spear (Dragoon, Leviathan), Bow (Spirit Archer, Hunter), Scythe (Demon, Necromancer), Dual Greatswords (Starbreaker).',
      'Zero Gear fusion: 7 unique Tier 5 pieces of the same type (weapon or armor), each from a different world, no duplicates, plus 1,000,000 Gold. Output level is the floor of the average input level.',
      'Each input piece gives one selectable perk; Perk 3 can be at most one Tier 5 perk. Perks keep their exact percentage values through fusion, and you can lock perks during rerolls.',
      'Fusion rerolls cost Gold (changed Jan 2, 2026). First reroll is free.',
      'Tier 5 perks roll a set number of tiers: Attack UP 2–5, Crit Stack 2–4, Elemental Resistance 2–5, Gold Hoarder 2–4, HP UP / Vitality 2–4, Resist Burn/Frost/Knockdown/Poison 2–4.',
      'T5 materials drop per world — see the table. Some are quest rewards, some are boss drops, some are world-event rewards.',
      'Charms: the Disco Ball Charm (Nov 25, 2026) has a 10% drop chance from DJ Funk, who can spawn in Pinata Parties. It replaces your ultimate ability with the "Boogie Bomb" ability.',
    ],
    tables: [t5MaterialsTable()],
    callouts: [
      {
        tone: 'info',
        text: 'Zero Gear is the only gear with 3 perks, and the only way to get Tier 5 perks on a weapon or armor piece.',
      },
    ],
  },
  {
    id: 'perks',
    title: 'Perks',
    subtitle: 'Max values, effects and the S+ rating system',
    intro: 'Perks roll on gear and pets. T5 perks only appear on Zero Gear. A perk\'s letter grade is how close it is to its max: S+ is perfect, S is 1–2% off max, A is 80% of max, B is 50%, C is under 50%.',
    callouts: [
      {
        tone: 'warn',
        text: 'Glass reduces max HP by 35% while boosting crit damage range. A full Glass party is a wipe risk in Nightmare dungeons — use it carefully.',
      },
      {
        tone: 'tip',
        text: 'Examples at S+: Glass 100%, Boss Bane 30%, Vampiric 15%. Perk values keep their exact percentage through Zero Gear fusion.',
      },
    ],
    tables: [
      {
        title: 'Tier 5 weapon perks (Zero Gear only)',
        columns: ['Perk', 'Max value', 'Effect'],
        rows: perkRows(['Boss Bane', 'Elite Assassin', 'Mob Slayer', 'Oblivion', 'Opening Strike', 'Ferocious', 'Vampiric']),
      },
      {
        title: 'Tier 5 armor perks (Zero Gear only)',
        columns: ['Perk', 'Max value', 'Effect'],
        rows: perkRows(['Fortress', 'Glass', 'Master Thief', 'Self Destruct']),
      },
      {
        title: 'New perks (2026)',
        columns: ['Perk', 'Max value', 'Effect'],
        rows: [
          ...perkRows(['Death\'s Door', 'Blessing', 'Protector', 'Reckless', 'Comeback', 'Relentless', 'Duelist', 'Unstoppable', 'Survivor', 'Executioner', 'Adrenaline', 'Water Bubble', 'Attack Speed', 'Cooldown Reduction']),
          ['Frost Chance', 'World 3 only', 'Chance to apply Frost on hit (elemental perk, added Feb 9, 2026)'],
          ['Poison Chance', 'World 8 only', 'Chance to apply Poison on hit (elemental perk, added Feb 9, 2026)'],
        ],
      },
      {
        title: 'Normal weapon perks',
        columns: ['Perk', 'Max value', 'Effect'],
        rows: perkRows(['Attack UP', 'Burn Chance', 'Crit Stack', 'Life Drain']),
      },
      {
        title: 'Normal armor perks',
        columns: ['Perk', 'Max value', 'Effect'],
        rows: perkRows(['Damage Reduction', 'HP UP / Vitality', 'Poisonous Thorns', 'Rough Skin', 'Untouchable']),
      },
      {
        title: 'Universal perks',
        columns: ['Perk', 'Max value', 'Effect'],
        rows: perkRows(['Agility', 'Bonus Health Regen', 'Elemental Resistance', 'Energized', 'Gold Hoarder', 'Lucky Looter', 'Resist Burn', 'Resist Frost', 'Resist Knockdown', 'Resist Poison', 'Shifted Aggro']),
      },
      T5_PERK_RATES,
    ],
  },
  {
    id: 'pets',
    title: 'Pets',
    subtitle: 'Eggs, candy, skills and fusion',
    intro: 'Pets fight beside you, carry perks, and have skills of their own. Three equipped perks max per pet. A rare example from the old guide is Lunar Fox (T5, Supportive Effects, rare event reward).',
    items: [
      'Get pets from eggs (world drops, event eggs, the Star Egg and others), quests and events. Pet Candy levels them up; candy is bought, earned from events, or pulled from chests.',
      'Pet fusion: fuse two pets to combine perks — the higher percentage version wins when both have the same perk. Fusion costs Gold (changed Jan 2, 2026). The first reroll is free.',
      'Fusion cannot mix untradeable pets, different tiers, or perks above the allowed limit. Duplicate perks use the higher percentage version if chosen.',
      'Pet Adventures (added Sep 25, 2026): send pets on adventures for rewards. Details are in the file\'s §IX.',
      'Pets have Offensive, Support and Special skills with real numbers — see the table. Skill icons exist for Bite, Fireball and Heal Pulse; no pet creature portraits exist on either wiki.',
      'Pets can also carry perks: Boss Bane, Elite Assassin, Mob Slayer, Oblivion, Vampiric, Ferocious, Attack UP, HP UP / Vitality and Elemental Resistance all have pet ranges.',
      'Thanksgiving (Nov 20, 2026): the Turkey Pet, Cooked Turkey Mount and Turkey Wings come from the Thanksgiving mini quests, and the rare Turkey Leg Weapon Skin comes from the limited-time Thanksgiving Pet Adventure. The Reset Quests button lets you redo the Thanksgiving quests for 100 Crystals.',
      'Reindeer Pet — Holiday Blanket merch, returning Dec 4, 2026.',
      'Pet skill tier list (May 2025) is in the second table below — 49 skills ranked S to F, with a star rating for how easy each skill is to obtain (not in-game rarity).',
    ],
    tables: [petSkillsTable(), petSkillTiersTable()],
  },
  {
    id: 'dungeons',
    title: 'Dungeons, Towers & Nightmare',
    subtitle: 'Modes, rewards and the Guild Point model',
    intro: 'Every world has dungeons and a tower dungeon. Normal and Challenge are separate runs — you must run a dungeon twice, once on each mode, to earn both sets of points. Nightmare is the hardest mode and the only one with Tier 5 drops.',
    items: [
      'Dungeon modes: Normal (standard), Challenge (harder, better rewards), Nightmare (hardest, Tier 5 drops, required for the Necromancer unlock).',
      'Dungeon rewards: equipment chests (tier based on world), Gold, Empowering Stones, Unravel Stones, Battlepass XP, and Guild Points (Normal + Challenge only — Nightmares were removed from GP).',
      'Special dungeons: event dungeons with limited-time bosses (Vane, Kraken, Korrupted Klaus, Fallen King), tower dungeons (the final dungeon of each world), and raid dungeons with multi-phase boss encounters.',
      'Party system: a Find Party countdown in the dungeon menu, party leader can change mid-dungeon, respawn mechanics in party play, and a full party is recommended for Infinite Tower.',
      'Completion screen: chests are auto-selected now, with a fast-equip option for better gear, perk grading shown (C to S+), and a loot preview before you accept.',
      'Infinite Tower: 5 Guild Points per 5 floors above floor 150. Tower rewards and boss floors are in the tracker\'s Infinite Tower calculator.',
      'Nightmare rotation: the Nightmare dungeon set rotates; Nightmare gives coins and lives, and Glass perks are a risk here (see Perks).',
    ],
    tables: [guildPointsTable()],
    callouts: [
      {
        tone: 'warn',
        text: 'Daily GP: the file documents a 513/day cap; the tracker scores 483 before Infinite Tower — a 30-point gap with no explained source. The tracker\'s 483 is canonical for this tool.',
      },
      {
        tone: 'warn',
        text: 'World boss / world event GP: the file lists 10 GP each in one place and 1 point each in another. The tracker does not score world events.',
      },
    ],
  },
  {
    id: 'mounts',
    title: 'Mounts',
    subtitle: 'Every mount by name — Cash Shop, battlepass, events, quests and guild rewards',
    intro: `${MOUNTS.length} mounts listed by name, from the Fandom Mounts page, the knowledge file and the May 2025 CommunityOne guide. Search or filter the table below to find one.`,
    tables: [mountsTable()],
  },
  {
    id: 'cosmetics',
    title: 'Cosmetics',
    subtitle: 'Chests, costumes, weapon skins and accessories — with drop rates',
    intro: '1,670+ cosmetics — 557 accessories, 259 costumes, 541 weapon skins and 313 auras. Cosmetics live in chests (47 cosmetic chest tables), the Cash Shop, events and codes. Search by name, filter by rarity, or sort by rate below.',
    items: [
      'Weapon skins are per weapon type — a skin only works on its own weapon. Costumes are outfits; accessories are hats, capes and extras. Auras are visual effects on your weapon or character.',
      'Cosmetic chests have very common through ultra rare tiers. Some chests are event-only and return each year; some are one-time.',
      '#AURORA hexcode (Dec 4, 2026): makes cosmetics flow between Green, Blue and Lavender. It can be obtained through all random dyed items until the end of the Christmas Event, and the Daily Cash Shop ran an #AURORA Week with all daily items in #AURORA hex.',
    ],
    tables: [extraCostumesTable()],
    catalog: 'cosmetics',
  },
  {
    id: 'auras',
    title: 'Auras',
    subtitle: 'Aura chests, drop rates and rarities',
    intro: 'Auras are visual effects on your weapon or character — purely cosmetic. They come from aura chests, events, codes and guild rewards. The browser below lists 125 auras across 13 aura chests extracted from the file.',
    items: [
      'Aura chests: Easter, Valentines, Summer, Haunted, Spooky, Festive, Jolly, Holiday, Aether, Ruined, Energy, Hacknet and Dragon Flight — each with its own drop-rate table below.',
      'Auras never affect stats. Rarity runs Very Common → Common → Uncommon → Rare → Very Rare → Ultra Rare.',
    ],
    tables: [extraAurasTable()],
    catalog: 'auras',
  },
  {
    id: 'guild',
    title: 'Guild Seasons & Systems',
    subtitle: 'Seasons, Guild Hall, PvP and housing',
    intro: 'Guilds hold up to 50 members and compete in two-week seasons. The season ended Nov 27, 2026 was Season 23. Season points come from dungeons, towers and daily quests — see the Dungeons section for the point model.',
    tables: [seasonsTable()],
    items: [
      'Create a guild at the Guildmaster in World 1 (1,000 Guild Coins or crystals). Kicking a member or leaving wipes that member\'s points; officers can kick, the leader can promote.',
      'Season rewards: Top 100 players earn the season Elemental Mount (Season 23: Fire and Ice Elemental). Guild milestones unlock Guild Shop items — King\'s Crown, Queen\'s Crown and Guild Circle #2 cost 150 Guild Coins each.',
      'Guild Coins are earned through guild activities and spent in the Guild Shop. Event currencies (Holiday Coins, Kraken Coins, Dragon Coins) are separate and expire after their event.',
      'Guild Hall (added Jan 23, 2026): a shared guild space. Player housing (added May 29, 2026) is separate — your own home.',
      'PvP revamp (May 8, 2026): PvP Coins, unclaimed-coin perks (Duelist, Unstoppable), and PvP-specific perks (Reckless, Comeback, Relentless, Survivor, Executioner).',
      'VIP+ (added Apr 3, 2026) is the premium membership tier; the old VIP (799 Robux) is the earlier tier.',
      'VIP+ rewards: the Zero Serpent is the 9-month VIP+ reward (Nov 20, 2026).',
      'Season 23 is Fire vs Ice (Nov 13, 2026): guild leaders pick Fire or Ice to represent on the global leaderboard — the pick is just for fun and does not impact gameplay or rewards. Top 3 guilds earn exclusive titles; Top 100 guilds earn the two Elemental Mounts. One guild quest every day gives a bonus of 25 Points and 5 Coins. Guild Coins save between seasons.',
      'Seasons last 2 weeks (the old May 2025 guide\'s "3 weeks" is out of date).',
    ],
  },
  {
    id: 'battlepass',
    title: 'Battlepass',
    subtitle: 'Free and Premium tracks, tiers and skips',
    intro: 'Each season has a battlepass with a free track and a Premium track (2,000 crystals). Tiers are earned with Battlepass XP from dungeons, quests and events.',
    items: [
      'Premium track costs 2,000 crystals and is refundable in full by Rank 25. Tier skips cost 500 crystals each; a reset costs 1,000 crystals after completion.',
      'The Starter Pass lasts 7 days and has 15 tiers. Mounts are typically Premium Rank 30 and Free Rank 100.',
      'Battlepass rewards include mounts, costumes, weapon skins, auras, crystals and gold.',
      'Fire vs Ice Battlepass (Season 23, Nov 13, 2026): pick the FIRE track for Fire accessories, weapon skins and mount, or the ICE track for Ice accessories, weapon skins and mount. Buy both tracks to get both sets of rewards. Crystals on the Premium Track are obtained only once. Collect Frost Fire to finish Battlepass ranks for exclusive rewards.',
      'Battlepasses can now be reset after finishing the main track: 15 ranks for guild passes, 30 for event passes.',
      'Season 23\'s battlepass ended with the season on Nov 27, 2026.',
    ],
  },
  {
    id: 'prestige',
    title: 'Prestige',
    subtitle: 'What resets, what stays, and the rewards',
    intro: 'Prestige unlocks at level 135 in World 1. It resets your level and quest progress and unequips your gear — and it cannot be undone. In return you get permanent bonuses and unlock the Tier 5 classes.',
    items: [
      'What resets: level, quest progress, equipped gear. What stays: inventory, pets, mounts, classes, cosmetics and side quests.',
      'Prestige unlocks the Tier 5 classes: Warlord at Prestige 1, Summoner at Prestige 2, Shadowblade at Prestige 4. Mastery classes also require prestige-class progress.',
      'You get a Prestige Dragon Icon. Prestige 5 is the current max in the file.',
      'Prestige is required for the end-game: Tier 5 gear, Mastery unlocks and the hardest content all sit behind it.',
    ],
    tables: [prestigeTable()],
  },
  {
    id: 'codes',
    title: 'Codes',
    subtitle: 'Active codes as of Dec 4, 2026',
    intro: 'Codes are redeemed in-game for crystals, Guild Coins, mounts and cosmetics. Updated Dec 4, 2026 with the latest official announcements. Codes expire without notice — verify before use.',
    items: [
      'THANKFUL — 100 Crystals. 4KREACTIONS — 300 Crystals. SEASON23 — 50 Guild Coins. HOLIDAYHYPE — random dyed Evil Gingerbread Man.',
      'FREEMOUNT — Snakehound mount (random color). SUMMERHYPE — Beach Ball mount. JIMOTHY — Jimothy mount.',
      '925KLIKES — listed as expired in the file, but the official Roblox description still prints it as active.',
      'Expired as of Nov 14, 2026: 900KLIKES, 875KLIKES, 850KLIKES, 825KLIKES, 800KLIKES, 775KLIKES, 750KLIKES, 725KLIKES, 700KLIKES, 675KLIKES, 650KLIKES, 625KLIKES, 600KLIKES, 575KLIKES, 550KLIKES, 525KLIKES, 500KLIKES, 475KLIKES, 450KLIKES, 425KLIKES, 400KLIKES, 375KLIKES, 350KLIKES, 325KLIKES, 300KLIKES, 275KLIKES, 250KLIKES, 225KLIKES, 200KLIKES, 175KLIKES, 150KLIKES, 125KLIKES, 100KLIKES.',
    ],
  },
  {
    id: 'events',
    title: 'Events & Updates',
    subtitle: 'Full chronicle — Oct 2025 to Nov 2026',
    intro: `Every dated announcement from the Discord #game-news chronicle, newest first. ${TIMELINE.length} announcements, Oct 9, 2025 – Dec 4, 2026.`,
    tables: [timelineTable()],
  },
  {
    id: 'resources',
    title: 'Resources',
    subtitle: 'Guides, docs and community links',
    intro: 'The community guides and docs the file points to. Some Google Docs need access — if a link asks you to request permission, it is not publicly viewable.',
    links: [
      { label: 'Farming Locations (Mastery, XP/Levels/Prestige, Zero Gear, Battlepass Points, Gold, Empowering)', url: 'https://docs.google.com/document/d/1csh3hdPgSBK0Z-zJHPRaGB9hKNa93GJ5fNvNlAWPDWo/edit?tab=t.0' },
      { label: 'Advanced Builds & Pet Info', url: 'https://docs.google.com/document/d/1JyKI70T_1VAmJyUE28iiBS0fAVo-OY-PwHOSyPdxQDk/edit?tab=t.0', note: 'Also linked as the Project Hub doc — may require access' },
      { label: 'Optimized Builds (end-game competitive gear/pets)', url: 'https://docs.google.com/document/d/1OXsdvoK6BC8Wp_DJ9ujqtP7AX7VHkdrRUsh4-usmAWk/edit?tab=t.yy3j82d09fzh' },
      { label: 'Pet and Egg Drop Rates, Locations and Information', url: 'https://docs.google.com/document/d/1Q8EreN0yqMM3b0MtIyyWBQq1UhXfj96QZXBoDbLw-Yk/edit?tab=t.0#heading=h.tle84gbmjwgn' },
      { label: 'World Zero Tier Lists (classes, pets, perks)', url: 'https://docs.google.com/document/d/1E9Hqu4dxQz1VAQb7P9w8T45jfHdyZi9T7iu0f8Z1zmU/edit?tab=t.0' },
      { label: 'Sister Guard\'s Full Video Playlist (YouTube)', url: 'https://youtube.com/playlist?list=PLDo-PgsV-B1rq9AoFkfocqWEWLN2yxPA-&si=qsEZpgbpiuWmP6FH' },
      { label: 'World Zero Wiki (Fandom)', url: 'https://world-zero.fandom.com/wiki/World_//_Zero_Wiki' },
      { label: 'World Zero Community Wiki', url: 'https://worldzeroanimerpg.wiki/' },
    ],
    items: [
      'Discord: most FAQs live in #game-questions — Familiar Statistics, Hunter Familiar, Prestige/EXP, Empowering, Pet Fusion, Zero Gear, Recycler and Guilds.',
      'This wiki is display-only. It never reads or writes your tracker data, seasons or scores.',
    ],
  },
];

