// World Zero wiki content — curated from the Master Knowledge File v3.8
// (Nov 15, 2026) and the May 2025 CommunityOne guide. Every claim was
// spot-checked against the source files by grep (see WIKI_MERGE_PLAN.md).
// Rules: no trading values anywhere, no exploiter content, no Christmas
// Dec 11 event and no codes update (both still pending the owner's call).
// Where the sources disagree the tab flags it instead of silently picking
// one. The tracker's live point model is canonical for point figures.

import { PERKS, PET_SKILLS, PRESTIGE_TABLE, T5_MATERIALS } from './gear';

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

export type CatalogKind = 'chests' | 'auras' | 'costumes' | 'skins' | 'mounts' | 'accessories' | 'all';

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
    note: 'Skill numbers are from the file. Pet skill icons exist for Bite, Fireball and Heal Pulse; no pet creature portraits exist on either wiki.',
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
    note: 'Infinite Tower adds 5 GP per 5 floors above floor 150. Nightmare dungeons give no Guild Points. The file\'s §IX lists different per-world figures (12/12/15/21/29/33/37/41/45/49, 294 total) and a 513 daily cap — see the flags below.',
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
        text: 'Skill text below is from the May 2025 guide — it may have been retuned since. The Oct 30, 2026 balance changes nerfed Stormcaller and buffed Mage of Shadows, so treat the old numbers as a starting point, not gospel.',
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
      { title: 'Demon', badge: 'Tier 4', badgeColor: '#a855f7', subtitle: 'Melee Damage · Scythe · Level 135 (or 800 Robux)', body: 'Powerful self-heal and AoE scythe slashes; passive life-steal.' },
      { title: 'Warlord', badge: 'Tier 5 · Prestige 1', badgeColor: '#f59e0b', subtitle: 'Melee / Tank · Greatsword + Shield · Prestige 1 (or 1,200 Robux)', body: 'Shield and sword combos, buffs to party.' },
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
      'Fusion rerolls cost Gold (changed Jan 2, 2026 — the file\'s §VII still prints the old 25-crystal line; use Gold). First reroll is free.',
      'Tier 5 perks roll a set number of tiers: Attack UP 2–5, Crit Stack 2–4, Elemental Resistance 2–5, Gold Hoarder 2–4, HP UP / Vitality 2–4, Resist Burn/Frost/Knockdown/Poison 2–4.',
      'T5 materials drop per world — see the table. Some are quest rewards, some are boss drops, some are world-event rewards.',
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
    intro: 'Pets fight beside you, carry perks, and have skills of their own. Three equipped perks max per pet. A rare example from the old guide is Lunar Fox (T5, Supportive Effects, rare event reward) — verify current availability in-game.',
    items: [
      'Get pets from eggs (world drops, event eggs, the Star Egg and others), quests and events. Pet Candy levels them up; candy is bought, earned from events, or pulled from chests.',
      'Pet fusion: fuse two pets to combine perks — the higher percentage version wins when both have the same perk. Fusion costs Gold (changed Jan 2, 2026; the file\'s §VII still prints the old 25-crystal line). The first reroll is free.',
      'Fusion cannot mix untradeable pets, different tiers, or perks above the allowed limit. Duplicate perks use the higher percentage version if chosen.',
      'Pet Adventures (added Sep 25, 2026): send pets on adventures for rewards. Details are in the file\'s §IX.',
      'Pets have Offensive, Support and Special skills with real numbers — see the table. Skill icons exist for Bite, Fireball and Heal Pulse; no pet creature portraits exist on either wiki.',
      'Pets can also carry perks: Boss Bane, Elite Assassin, Mob Slayer, Oblivion, Vampiric, Ferocious, Attack UP, HP UP / Vitality and Elemental Resistance all have pet ranges.',
    ],
    tables: [petSkillsTable()],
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
        text: 'Daily GP gap, flagged: the file documents a 513/day cap, but the tracker\'s live model scores 483 before Infinite Tower — a 30-point gap with no explained source. The tracker\'s 483 is canonical for this tool; verify the extra 30 in-game before trusting it.',
      },
      {
        tone: 'warn',
        text: 'World boss / world event GP, flagged: the file says 10 GP each in one place and 1 point each in another. The tracker does not score world events at all. Verify in-game before counting on either figure.',
      },
    ],
  },
  {
    id: 'mounts',
    title: 'Mounts & Cosmetics',
    subtitle: 'Mounts, chests, costumes, skins and auras — with drop rates',
    intro: '179+ mounts as of Dec 2025, plus 1,670+ cosmetics (557 accessories, 259 costumes, 541 weapon skins, 313 auras) — 1,849 items in all. Mounts are summoned with Z (1-second cooldown); you cannot use skills or emotes while mounted. Some mounts glide, some have multiple seats, and some have random dye colors.',
    cards: [
      { title: 'Cerberus', image: 'cerberus', badge: '3,100 crystals', body: 'Three-headed mount. Also in Ice and Aether variants (3,100 crystals each).' },
      { title: 'Ice Cerberus', image: 'ice cerberus', badge: '3,100 crystals', body: 'Frozen variant of Cerberus.' },
      { title: 'Aether Cerberus', image: 'aether cerberus', badge: '3,100 crystals', body: 'Aether variant of Cerberus.' },
      { title: 'Scarlet Rhea', image: 'scarlet rhea', body: 'Red rhea mount.' },
      { title: 'Gold Rhea', image: 'gold rhea', body: 'Gold rhea mount.' },
      { title: 'Boarwolf', image: 'boarwolf', body: 'Quest reward: defeat 1,000 Alpha Boarwolves.' },
      { title: 'Hellhorse', image: 'hellhorse', body: 'Demonic horse mount.' },
      { title: 'Golden Dragon', image: 'golden dragon', badge: 'Glideable', body: 'Glide-capable dragon mount.' },
      { title: 'Phoenix', image: 'phoenix', body: 'Fire bird mount.' },
      { title: 'Pegasus', image: 'pegasus', body: 'Winged horse mount.' },
      { title: 'Unicorn', image: 'unicorn', body: 'Horned horse mount.' },
      { title: 'Pony', image: 'pony', badge: 'Quest', body: 'Quest reward (1–2 quests in World 1).' },
      { title: 'Rubber Ducky', image: 'rubber ducky', body: 'Rubber duck mount.' },
      { title: 'Fire Elemental', badge: 'Season 23 Top 100', body: 'Season 23 Elemental Mount (confirmed in-game). No verified image exists yet.' },
      { title: 'Ice Elemental', badge: 'Season 23 Top 100', body: 'Season 23 Elemental Mount (confirmed in-game). No verified image exists yet.' },
      { title: 'Crimson Serpent', badge: 'Season 19 Top 100', body: 'Season 19 Elemental Mount.' },
      { title: 'Astral Fox', badge: 'Season 20 Top 100', body: 'Season 20 Elemental Mount.' },
      { title: 'Molten Fenrir', badge: 'Season 21 Top 100', body: 'Season 21 Elemental Mount.' },
      { title: 'Celestial Griffin', badge: 'Season 22 Top 100', body: 'Season 22 Elemental Mount.' },
      { title: 'Hallowmaw', badge: 'Season 17 Top 100', body: 'Season 17 Elemental Mount.' },
      { title: 'Frostbreeze', badge: 'Season 18 Top 100', body: 'Season 18 Elemental Mount.' },
      { title: 'Misery Dragon', badge: 'Vault Chest', body: 'From the Vault Chest — a T5 cash shop item.' },
      { title: 'Anti-Fire Pegasus', badge: 'Zenith Vault Chest', body: 'The only named mount from the Zenith Vault Chest.' },
      { title: 'Snakehound', badge: 'FREEMOUNT code', body: 'Free code reward (random color). No verified image exists.' },
      { title: 'Beach Ball', badge: 'SUMMERHYPE code', body: 'Free code reward.' },
      { title: 'Jimothy', badge: 'JIMOTHY code', body: 'Free code reward.' },
      { title: 'Blue Jellyfish', body: 'Jellyfish mount.' },
      { title: 'Black Bear', body: 'Bear mount.' },
      { title: 'Frost Sleigh', badge: 'Korrupted Klaus Insane ×10', body: 'Reward for defeating Korrupted Klaus on Insane 10 times.' },
      { title: 'Santa\'s Reindeer', badge: 'Glideable', body: 'Glide-capable holiday mount.' },
    ],
    items: [
      'Mounts come from the Cash Shop, quests, codes, events, vault chests and guild season Top 100 rewards. The Cash Shop tables are in the catalog browser below.',
      'Cosmetics live in chests (47 cosmetic chest tables in the file), the Cash Shop, events and codes. Chests list drop rates per item — use the browser below to search by name, filter by rarity, or sort by rate.',
      'Weapon skins are per weapon type — a skin only works on its own weapon. Costumes are outfits; accessories are hats, capes and extras. Auras are visual effects on your weapon or character.',
      'Cosmetic chests have "very common" through "ultra rare" tiers. Some chests are event-only and return each year; some are one-time.',
    ],
    callouts: [
      {
        tone: 'warn',
        text: 'Unknown, flagged: there is no complete Feb–Nov 2026 mount list in the files, and the Oblivion, Void and Shadow Vault chest mount names are not published. This tab lists only mounts the files actually name — nothing is guessed.',
      },
      {
        tone: 'info',
        text: 'Mount images are real icons from the World Zero Fandom wiki, verified to load. Pet creature portraits and per-class art do not exist on either wiki, so those cards are text-only.',
      },
    ],
    catalog: 'all',
  },
  {
    id: 'auras',
    title: 'Auras',
    subtitle: 'Aura chests, drop rates and rarities',
    intro: 'Auras are visual effects on your weapon or character — purely cosmetic. They come from aura chests, events, codes and guild rewards. The browser below lists 125 auras across 13 aura chests extracted from the file, plus the aura chests in the cosmetics catalog.',
    items: [
      'Aura chests: Easter, Valentines, Summer, Haunted, Spooky, Festive, Jolly, Holiday, Aether, Ruined, Energy, Hacknet and Dragon Flight — each with its own drop-rate table below.',
      'The Hacknet chest auras (Blockchain, Overcharged, Upload, Proxy, Download, Error 404, Matrix) have no icons on the Fandom wiki — they are listed as text.',
      'Aura icons are tiny (~44px) on the wiki, so they are shown as small thumbnails in the tables.',
      'Auras never affect stats. Rarity runs Very Common → Common → Uncommon → Rare → Very Rare → Ultra Rare.',
    ],
    catalog: 'auras',
  },
  {
    id: 'guild',
    title: 'Guild Seasons & Systems',
    subtitle: 'Seasons, Guild Hall, PvP and housing',
    intro: 'Guilds hold up to 50 members and compete in two-week seasons. The season ended Nov 27, 2026 was Season 23. Season points come from dungeons, towers and daily quests — see the Dungeons section for the point model.',
    items: [
      'Create a guild at the Guildmaster in World 1 (1,000 Guild Coins or crystals). Kicking a member or leaving wipes that member\'s points; officers can kick, the leader can promote.',
      'Season rewards: Top 100 players earn the season Elemental Mount (Season 23: Fire and Ice Elemental). Guild milestones unlock Guild Shop items — King\'s Crown, Queen\'s Crown and Guild Circle #2 cost 150 Guild Coins each.',
      'Guild Coins are earned through guild activities and spent in the Guild Shop. Event currencies (Holiday Coins, Kraken Coins, Dragon Coins) are separate and expire after their event.',
      'Guild Hall (added Jan 23, 2026): a shared guild space. Player housing (added May 29, 2026) is separate — your own home.',
      'PvP revamp (May 8, 2026): PvP Coins, unclaimed-coin perks (Duelist, Unstoppable), and PvP-specific perks (Reckless, Comeback, Relentless, Survivor, Executioner).',
      'VIP+ (added Apr 3, 2026) is the premium membership tier; the old VIP (799 Robux) is the earlier tier. Exact VIP+ benefits are not in the files — verify in-game.',
      'Season history: Season 17 ended Jan 16, 2025 (Hallowmaw) · Season 18 ended Mar 13, 2025 (Frostbreeze) · Season 19 ended May 29, 2025 (Crimson Serpent) · Season 20 ended Jul 24, 2025 (Astral Fox) · Season 21 ended Sep 18, 2025 (Molten Fenrir) · Season 22 ended Nov 13, 2025 (Celestial Griffin) · Season 23 ended Nov 27, 2026 (Fire + Ice Elemental).',
      'Seasons last 2 weeks (the old May 2025 guide\'s "3 weeks" is out of date).',
    ],
    callouts: [
      {
        tone: 'warn',
        text: 'Guild milestone tiers are not stated in the files — the exact point thresholds for each milestone are unverified. Do not guess them.',
      },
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
      'Battlepass rewards include mounts, costumes, weapon skins, auras, crystals and gold. Past battlepass contents are listed in the file\'s §XII — the Halloween 2026 battlepass contents and prices are not in the files.',
      'Season 23\'s battlepass ended with the season on Nov 27, 2026.',
    ],
    callouts: [
      {
        tone: 'warn',
        text: 'The Halloween 2026 and Sea/Pirate battlepass contents and prices are not in the files. Do not guess them.',
      },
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
    subtitle: 'Active codes as of Nov 14, 2026 — verify before use',
    intro: 'Codes are redeemed in-game for crystals, Guild Coins, mounts and cosmetics. This list is from Nov 14, 2026 — verify each code before use, as codes expire without notice.',
    callouts: [
      {
        tone: 'warn',
        text: 'Verify before use: this list is from Nov 14, 2026. A codes update is pending the owner\'s call — newer codes (and newly expired ones) are not in this list yet.',
      },
    ],
    items: [
      'THANKFUL — 50 Crystals. 4KREACTIONS — 300 Crystals. SEASON23 — 50 Guild Coins.',
      'FREEMOUNT — Snakehound mount (random color). SUMMERHYPE — Beach Ball mount. JIMOTHY — Jimothy mount.',
      '925KLIKES — listed as expired in the file, but the official Roblox description still prints it as active. Unconfirmed — check in-game before assuming either way.',
      'Expired as of Nov 14, 2026: 900KLIKES, 875KLIKES, 850KLIKES, 825KLIKES, 800KLIKES, 775KLIKES, 750KLIKES, 725KLIKES, 700KLIKES, 675KLIKES, 650KLIKES, 625KLIKES, 600KLIKES, 575KLIKES, 550KLIKES, 525KLIKES, 500KLIKES, 475KLIKES, 450KLIKES, 425KLIKES, 400KLIKES, 375KLIKES, 350KLIKES, 325KLIKES, 300KLIKES, 275KLIKES, 250KLIKES, 225KLIKES, 200KLIKES, 175KLIKES, 150KLIKES, 125KLIKES, 100KLIKES.',
    ],
  },
  {
    id: 'events',
    title: 'Events & Updates',
    subtitle: 'Recent history — what changed, and when',
    intro: 'The big beats from the file\'s Discord chronicle (Oct 2025 – Nov 2026). The Christmas event starting Dec 11, 2026 is intentionally not listed here — it is still pending the owner\'s call.',
    items: [
      'Nov 14, 2025 — Leviathan, the first new Mastery class, released with Season 22.',
      'Jan 2, 2026 — Pet fusion rerolls changed from 25 crystals to Gold.',
      'Jan 23, 2026 — Guild Hall added.',
      'Jan 30, 2026 — Starbreaker, the second new Mastery class, released.',
      'Feb 9, 2026 — Elemental perks added: Frost Chance (World 3 only) and Poison Chance (World 8 only).',
      'Apr 3, 2026 — VIP+ membership tier added.',
      'May 8, 2026 — PvP revamp with PvP Coins and PvP perks.',
      'May 29, 2026 — Player housing added; Season 19 ended (Crimson Serpent).',
      'Jul 24, 2026 — Season 20 ended (Astral Fox).',
      'Aug 14, 2026 — Heaven Raid released; level cap raised 150 → 175.',
      'Sep 18, 2026 — Season 21 ended (Molten Fenrir).',
      'Sep 25, 2026 — Pet Adventures and the Monthly Calendar added.',
      'Oct 24, 2026 — Crusader, the third new Mastery class, released — the first Mastery class with a shield and the first pure support class.',
      'Oct 30, 2026 — Balance changes: Stormcaller nerfed, Mage of Shadows buffed.',
      'Nov 13, 2026 — Season 22 ended (Celestial Griffin).',
      'Nov 27, 2026 — Season 23 ended (Fire and Ice Elemental mounts).',
    ],
    callouts: [
      {
        tone: 'info',
        text: 'Dates come from the file\'s Discord #game-news chronicle and the Sep 2026 community guides. Event details change — check #game-news for the latest.',
      },
    ],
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

export const WIKI_CATALOG_COUNT = {
  chests: 47,
  auras: 13,
  costumes: 41,
  skins: 83,
  mounts: 2,
  accessories: 23,
};
