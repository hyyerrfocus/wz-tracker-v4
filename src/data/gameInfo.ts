// Game info for the Info tab — distilled from the HYYRR Master Knowledge File
// v3.8 (last updated Nov 15, 2026). No trading values are included, by design:
// values were stripped from the knowledge file on Nov 15, 2026 because the
// old value database was outdated. Codes change fast — every code here is
// dated, and anything dated Nov 14, 2026 should be verified in-game before
// relying on it (Season 23 ended Nov 27, 2026 and the Halloween event ended).
// This file is display-only: it never reads or writes localStorage, so it
// cannot touch any saved season history.

export interface InfoSection {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const INFO_UPDATED = 'Nov 15, 2026 (Master Knowledge File v3.8)';

export const INFO_SECTIONS: InfoSection[] = [
  {
    id: 'start',
    title: 'Getting started',
    subtitle: 'Day-one path, controls and combat basics',
    items: [
      'Starter classes: Swordmaster (melee, easiest first pick), Arcane Mage (ranged burst, lower HP), Defender (greataxe tank, higher HP, slower swings). Your first pick does not lock you in — you unlock more classes by levelling.',
      'World 1 is Crescent Cove (about levels 1–15). Follow the yellow quest markers — quests are the fastest early XP and they gate travel into World 2. Do not AFK farm one spawn; quest completion plus one clean dungeon clear outpaces mindless grinding.',
      'First dungeons: Crabby Crusade, then Kingslayer as quests unlock them. Auto-match with other players, stay near the group, dodge floor indicators, and burst the boss in stun windows.',
      'Equip higher-rarity weapons and armour as soon as they beat your current stats. Hatch a pet as soon as you get an egg, and redeem active codes before long sessions.',
      'PC controls — Move: WASD. Sprint: Shift. Basic attack: left mouse. Sheath weapon: Q. Dodge: C. Skills: E, R, F. Ultimate: X. Pet ability: 1. Perk swap: 2. Mount: Z. Menu: Tab. The keys are the same for every class.',
      'Combat rhythm: position first, build tempo with light attacks, weave skills E → R → F when they are up, and dodge (C) instead of tanking telegraphs. Save your ultimate (X) for boss phase changes, elite packs, or clutch saves — not random openers on trash.',
      'Common beginner mistakes: ignoring dodge until World 3 bosses one-shot you, sitting on starter gear after two dungeon clears, skipping codes and event freebies, and hoarding eggs instead of hatching and equipping a pet.',
    ],
  },
  {
    id: 'leveling',
    title: 'Levelling',
    subtitle: 'Phases, gates and the fastest XP routing',
    items: [
      'Core rule: never idle on outdated content. Do not farm content two worlds behind your level — clear current-world quests first, then spam on-level dungeons or World 5+ towers.',
      'Phase 1 (levels 1–15, Tier 2 rush): clear all Crescent Cove quests, run Crabby Crusade / Kingslayer for gear, hatch a pet early, redeem codes. At 15 unlock Guardian, Dual Wielder or Elementalist.',
      'Phase 2 (levels 15–35, Tier 3): push World 2–3 quests the moment they unlock. Dungeon clears in the correct level band beat overworld camping. Arrive at ~35 ready for Paladin, Mage of Light or Berserker.',
      'Phase 3 (levels 35–60, Tier 4): always quest the newest unlocked world first, then spam that world’s best XP dungeon. At World 5, pivot hard into towers — Prison Tower and successors are the mid-game engine. At ~60 unlock Dragoon, Spirit Archer or Demon.',
      'Phase 4 (levels 60–100+, towers and Infinite prep): main your world tower each time you enter a new band, keep gear updated, and level pets in parallel so you never hit a pet equip wall. At 100+, add Infinite Tower farms while finishing World 10 quests.',
      'Phase 5 (prestige Tier 5 and Mastery): prestige only when your gear and pets already support endgame towers. Mastery classes need long clears — Infinite floors, Nightmare counts, and high-level kill quotas.',
      'Level cap is 175 (raised from 150 on Aug 14, 2026, with the Heaven Raid).',
      'XP multipliers you control without paying: the correct world band, an AoE class for trash, perk swap to a mob profile (key 2), pet candy on your main pet, and party synergy.',
    ],
  },
  {
    id: 'classes',
    title: 'Classes & Mastery',
    subtitle: 'Tier ladder and all 7 Mastery classes',
    items: [
      'Tier 1 (level 1): Arcane Mage (ranged, staff), Swordmaster (melee, longsword), Defender (tank, greataxe).',
      'Tier 2 (level 15): Dual Wielder (dual swords), Elementalist (staff, upgrades Arcane Mage), Guardian (tank, greatsword).',
      'Tier 3 (level 35): Paladin (tank/support, longsword + shield), Mage of Light (magic support, staff), Berserker (melee, greataxe).',
      'Tier 4: Spirit Archer (level 90, bow), Dragoon (level 110, spear), Demon (level 135, scythe).',
      'Tier 5 (Prestige): Warlord (Prestige 1, greatsword + shield), Summoner (Prestige 2, staff), Shadowblade (Prestige 4, dual swords).',
      'Mastery — Mage of Shadows (staff): 350 Infinite Tower floors as Elementalist. Necromancer (scythe): 150 Nightmare dungeons as Demon. Hunter (bow): 200 level 100+ bosses as Spirit Archer; can tame familiars.',
      'Mastery — Stormcaller (staff): 400 Infinite Tower floors as Elementalist; Supercharge spawns Shock Bombs. Leviathan (spear, Nov 14, 2025): defeat 10,000 level 100+ enemies in Dragon Mode as Dragoon.',
      'Mastery — Starbreaker (dual greatswords, Jan 30, 2026): defeat 7,500 level 100+ enemies using Aggro Draw as Guardian. Crusader (longsword + shield, Oct 24, 2026): heal other players 5,000 times using Divine Retribution + Ring of Justice as Paladin — first mastery class with a shield and first pure support class.',
      'Every Mastery class can also be bought for 1,399 Robux each. Dual Wielder and Berserker Mastery classes are still planned, not released.',
      'Community tier guidance (Sep 2026, pre-Crusader and pre-Oct 30, 2026 balance changes — Stormcaller was nerfed Oct 30, Mage of Shadows buffed): S-tier long-term mains are Stormcaller, Necromancer and Mage of Shadows. Treat the ranking as dated, not current.',
    ],
  },
  {
    id: 'pets',
    title: 'Pets',
    subtitle: 'Hatching, candy, equip limit and fusion',
    items: [
      'Hatch as soon as you can — an unequipped egg in your inventory helps nobody. Egg sources: town egg shops (notably through World 4), quest rewards, tower rewards from World 5+, event shops and raid drops.',
      'Equip limit: you generally cannot equip a pet higher level than your character. Keep your own level ahead so your best hatch is not stuck in storage.',
      'Level pets with candy — higher pet level strengthens abilities (damage pets hit harder, heal pets restore more, status pets prolong effects). Prioritise candy into the pet you actually queue with; do not spread it evenly across every hatch.',
      'Daily Quests reward Pet Candy. All pet food except Pet Candy was removed (Nov 2024 update).',
      'Pet Fusion: combine 2 pets to create a new one. You can lock the pet visual OR the pet ability (not the same pet for both). Two of the same pet can be fused. Untradeable pets and different-tier pets cannot be fused. Fusion perks are chosen randomly from both pets; you can lock 1 perk to guarantee it carries over. First reroll is free; later rerolls now cost Gold (changed from 25 crystals on Jan 2, 2026).',
      'Three-perk framework: tune pets alongside weapon/armour perks for mobbing vs bossing. Wave-clear (towers, Infinite farms) wants AoE chip, burn/poison or drop utility; boss content (Nightmare finals, raids) wants boss-bane style damage or heal utility. Use perk swap (key 2) when your class supports flipping profiles mid-run.',
      'Pet Adventures (Sep 25, 2026): send pets on quests — Scorched Wastes, Gone Fishing, Cloud Hopping, Secret Tomb, Birb Fields — for coins, candy and untradeable Gold.',
    ],
  },
  {
    id: 'dungeons',
    title: 'Dungeons, towers & Nightmare',
    subtitle: 'Tower lineup, Infinite Tower and endgame portals',
    items: [
      'Towers start at World 5 and replace the old final-dungeon structure. A typical tower has five floors: four wave-defence floors plus a final boss floor. Wave floors may include bonus chest challenges that improve end rewards.',
      'Tower lineup: World 5 Konoh Gardens — Prison Tower; World 6 Atlantic Atoll — Atlantis Tower; World 7 Mezuvia Skylands — Mezuvian Tower; World 8 Wasteland Oasis — Oasis Tower; World 9 Stonewood Forest — Aether Tower; World 10 Crystal Cascade — Arcane Tower.',
      'Infinite Tower (level 100+): endless climb. Players push it for leaderboard points on deep climbs, gear and battle pass XP on efficient farm floors, and Mastery quest progress. For pure efficiency many players farm a comfort floor band rather than ego-pushing until clears collapse. Status-effect classes scale better on extreme floors because percent-max-HP damage-over-time stays relevant as enemy HP balloons.',
      'Nightmare portals (World 10, Crystal Cascade): endgame portals from a rotating pool — check which portal is live before queueing for your class. Roughly level 175 readiness is expected.',
      'Nightmare Coins (confirm the live HUD if a patch retunes rewards): Normal 1 coin, Challenge 2 coins, Insane 3 coins. They are the premium endgame currency for Zero weapons and armour crafts. Farm the highest difficulty you can clear consistently, not the highest you can enter once.',
      'Nightmare uses shared party lives — every down burns a life and pushes the run toward a full reset. Dodge floor indicators before greedy DPS, revive promptly but safely, and stop after repeated mechanical fails instead of burning every life.',
      'Glass perk risk: Glass massively amplifies damage at the cost of survivability. In Nightmare, especially Insane, it is a party risk — one missed dodge deletes you and burns a life. Prefer Boss Bane, Elite Assassin or Ferocious until clear rates stabilise.',
      'Heaven Raid (Aug 14, 2026, first raid in the game): World 10, level 150, party of at least 6, Holy Key required (party owner only). Passive healing and mounts are disabled. Judgment meter fills as you are hit — a full meter is an instant kill. Final boss: Seraphiel, Arbiter of Judgment. Rewards: 3 Heavenly Shards per chest, used to craft Charms at the Charm Station in World 10.',
    ],
  },
  {
    id: 'mounts',
    title: 'Mounts & cosmetics',
    subtitle: 'How mounts work and recent additions',
    items: [
      'Press Z to summon a mount (1s cooldown). You cannot use skills or emotes while mounted. Special types: gliding mounts (dragons, ships), multi-seat mounts (trains, bikes), and random-dye mounts.',
      '179+ mounts catalogued as of Dec 2025. Permanent shop mounts cost 2,200–4,000 crystals. Event mounts are limited-time, often 24 hours to 14 days.',
      'Recent mounts (Nov 2025 – Nov 2026): Blue Jellyfish (Cash Shop), Misery Dragon (Vault Chest), Black Bear (Cash Shop), Frost Sleigh (defeat Korrupted Klaus Insane 10 times), Santa’s Reindeer (Cash Shop, glideable), Crimson Serpent (Guild Season 19 Top 100), Astral Fox (Season 20 Top 100), Celestial Griffin (Season 22 Top 100), Fire Elemental and Ice Elemental (Season 23 Top 100).',
      'Codes have also given mounts: Snakehound (FREEMOUNT, Oct 2026), Beach Ball (SUMMERHYPE, Aug 2026), Jimothy (JIMOTHY, Aug 2026).',
      'Battlepass pattern: Premium track costs 2,000 crystals (refundable in full by Rank 25); a mount sits at Premium Rank 30 and another at Free Rank 100.',
      'Cosmetics: 557+ accessories, 259 costumes, 541 weapon skins, 313 auras — 1,848+ cosmetic items in total. Acquisition: Cash Shop, event battlepasses, event coin shops, prize wheels, boss drops, quest rewards, guild season rewards, promo codes and aura chests.',
    ],
  },
  {
    id: 'guild',
    title: 'Guild seasons & new systems',
    subtitle: 'Seasons, Guild Hall, PvP, housing and Pet Adventures',
    items: [
      'Guild seasons now last 2 weeks (previously 3). Season 23 ran Nov 13 – Nov 27, 2026 with a Fire vs Ice battlepass; Top 100 got two exclusive Elemental Mounts — a Fire Elemental and an Ice Elemental. Battlepasses can now be reset after finishing the main track.',
      'Earlier seasons: Season 19 (Jan 16–30, 2026, Crimson Serpent), Season 20 (Mar 20 – Apr 3, 2026, Astral Fox), Season 21 (May 22 – Jun 5, 2026, Molten Fenrir), Season 22 (Jul 24 – Aug 7, 2026, Celestial Griffin).',
      'Guild Hall (Jan 23, 2026): the Guild Leader buys it for 2,000 crystals. Customisable by Leader, Elites and the Builder role (Builder can place furniture, not remove it). Season 19 Top 100 guilds got a trophy decoration.',
      'PvP Arena revamp (May 8, 2026): new ranking system, PvP Coins (1 per player kill, banked only when you exit through the Exit gate), exclusive PvP perks, leaderboards and limited-time quests.',
      'Player Housing (May 29, 2026). VIP+ subscription (Apr 3, 2026): +100 crystals/day played, +20 inventory, +100 bank, +8 outfit, +10 market slots, plus milestone rewards.',
      'Pet Adventures + Monthly Calendar (Sep 25, 2026): send pets on quests for coins, candy and untradeable Gold. Monthly Calendar daily events: Lucky Tuesday, Pinata Party, Loot Mayhem.',
      'No World 11 yet — still 10 main worlds. “World 0” is confirmed as coming, with no release date. No new gear tier beyond Tier 6 Zero Gear.',
    ],
  },
  {
    id: 'codes',
    title: 'Codes',
    subtitle: 'Dated — verify in-game, codes expire fast',
    items: [
      'Last listed active Nov 14, 2026 — verify before use, most have likely expired now that Season 23 ended Nov 27 and the Halloween event ended: SEASON23 (50 Guild Coins), CRUSADER (limited Crusader title), 4KREACTIONS (300 Crystals), FREEMOUNT (Snakehound Mount), INSANEFIX / FALLENINSANE / HWCHALLENGE26 (25 Halloween Coins + Sinister Present each), FALLENKING26 / HALLOWEEN26 (25 Halloween Coins + Halloween Present each).',
      'Redeem in-game: Tab, then the Rewards icon, enter the code, Claim. Code trackers disagree with each other — some list old codes as working that others list as expired — so an in-game redeem is the only real test.',
    ],
  },
];
