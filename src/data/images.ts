// Item images for the wiki — stored locally in public/wiki-images/
// so they always load. Every file was downloaded Dec 6, 2026 from
// the World Zero Fandom wiki (static.wikia.nocookie.net) and verified
// as a real image by magic bytes. Fandom hotlinks are NOT used: the
// wiki returns a 404 placeholder to browser requests carrying a
// referer from another site, which is why the hotlinked icons never
// showed up on the preview. Armored Wolf Purple still fails with
// HTTP 503 (Gamer Star, Golden Shamrock and War Beast were recovered
// on retry the same day) and is not in this map — that mount is
// text-only in the tables. Three class pictures come from the Fandom
// Mastery Classes page (Hunter, Mage of Shadows, Necromancer); the
// page lists no picture for Starbreaker, Leviathan, Crusader or
// Stormcaller, so those class cards show no image rather than a
// wrong one. Where no image exists the UI shows the name with no
// thumbnail.

export const ITEM_IMAGES: Record<string, string> = {
  'aether cerberus': '/wiki-images/aether-cerberus.webp',
  'alien bow': '/wiki-images/alien-bow.webp',
  'angel rubber ducky': '/wiki-images/angel-rubber-ducky.webp',
  'anti sleigh': '/wiki-images/anti-sleigh.webp',
  'armored wolf blue': '/wiki-images/armored-wolf-blue.webp',
  'bite': '/wiki-images/bite.webp',
  'black cat': '/wiki-images/black-cat.webp',
  'blademaster outfit': '/wiki-images/blademaster-outfit.webp',
  'blue flamingo floatie': '/wiki-images/blue-flamingo-floatie.webp',
  'blue wolf': '/wiki-images/blue-wolf.webp',
  'boarwolf': '/wiki-images/boarwolf.webp',
  'bonfire aura': '/wiki-images/bonfire-aura.webp',
  'breeze aura': '/wiki-images/breeze-aura.webp',
  'bucket': '/wiki-images/bucket.webp',
  'candy hearts': '/wiki-images/candy-hearts.webp',
  'cavalry horse': '/wiki-images/cavalry-horse.webp',
  'cerberus': '/wiki-images/cerberus.webp',
  'charcoal wolf': '/wiki-images/charcoal-wolf.webp',
  'cogwork armor': '/wiki-images/cogwork-armor.webp',
  'comet': '/wiki-images/comet.webp',
  'cosmic jellyfish': '/wiki-images/cosmic-jellyfish.webp',
  'dark pegasus': '/wiki-images/dark-pegasus.webp',
  'death skull aura': '/wiki-images/death-skull-aura.webp',
  'dire boarwolf': '/wiki-images/dire-boarwolf.webp',
  'dodge': '/wiki-images/dodge.webp',
  'dragon dress': '/wiki-images/dragon-dress.webp',
  'dragon rubber ducky': '/wiki-images/dragon-rubber-ducky.webp',
  'easter bunny': '/wiki-images/easter-bunny.webp',
  'electric aura': '/wiki-images/electric-aura.webp',
  'energy board black': '/wiki-images/energy-board-black.webp',
  'energy board frozen': '/wiki-images/energy-board-frozen.webp',
  'energy board green': '/wiki-images/energy-board-green.webp',
  'energy board orange': '/wiki-images/energy-board-orange.webp',
  'energy board purple': '/wiki-images/energy-board-purple.webp',
  'energy board red': '/wiki-images/energy-board-red.webp',
  'energy board white': '/wiki-images/energy-board-white.webp',
  'energy board yellow': '/wiki-images/energy-board-yellow.webp',
  'evil rubber ducky': '/wiki-images/evil-rubber-ducky.webp',
  'faberge egg': '/wiki-images/faberge-egg.webp',
  'festive cerberus': '/wiki-images/festive-cerberus.webp',
  'festive lion': '/wiki-images/festive-lion.webp',
  'fireball': '/wiki-images/fireball.webp',
  'flamingo floatie': '/wiki-images/flamingo-floatie.webp',
  'floatie': '/wiki-images/floatie.webp',
  'fluffy cat': '/wiki-images/fluffy-cat.webp',
  'frost greatsword': '/wiki-images/frost-greatsword.webp',
  'galactic ufo': '/wiki-images/galactic-ufo.webp',
  'gamer star': '/wiki-images/gamer-star.webp',
  'glowing egg': '/wiki-images/glowing-egg.webp',
  'godly axe': '/wiki-images/godly-axe.webp',
  'gold rhea': '/wiki-images/gold-rhea.webp',
  'golden cloud': '/wiki-images/golden-cloud.webp',
  'golden dragon': '/wiki-images/golden-dragon.webp',
  'golden shamrock': '/wiki-images/golden-shamrock.webp',
  'harvest rhea': '/wiki-images/harvest-rhea.webp',
  'heal pulse': '/wiki-images/heal-pulse.webp',
  'hellhorse': '/wiki-images/hellhorse.webp',
  'horse brown': '/wiki-images/horse-brown.webp',
  'horse grey': '/wiki-images/horse-grey.webp',
  'horse tan': '/wiki-images/horse-tan.webp',
  'hunt jetpack': '/wiki-images/hunt-jetpack.webp',
  'hunter': '/wiki-images/hunter-class.webp',
  'ice cerberus': '/wiki-images/ice-cerberus.webp',
  'icy raptor': '/wiki-images/icy-raptor.webp',
  'invisible mount': '/wiki-images/invisible-mount.webp',
  'jeff': '/wiki-images/jeff.webp',
  'jetpack': '/wiki-images/jetpack.webp',
  'katana': '/wiki-images/katana.webp',
  'kingslayer longsword': '/wiki-images/kingslayer-longsword.webp',
  'light fox': '/wiki-images/light-fox.webp',
  'lion wolf': '/wiki-images/lion-wolf.webp',
  'love cloud': '/wiki-images/love-cloud.webp',
  'mage of shadows': '/wiki-images/mage-of-shadows.webp',
  'melon mobile': '/wiki-images/melon-mobile.webp',
  'mint rhea': '/wiki-images/mint-rhea.webp',
  'moon staff': '/wiki-images/moon-staff.webp',
  'necromancer': '/wiki-images/necromancer.webp',
  'night fox': '/wiki-images/night-fox.webp',
  'orange cat': '/wiki-images/orange-cat.webp',
  'orange ghoul': '/wiki-images/orange-ghoul.webp',
  'pegasus': '/wiki-images/pegasus.webp',
  'penguin black': '/wiki-images/penguin-black.webp',
  'penguin blue': '/wiki-images/penguin-blue.webp',
  'penguin brown': '/wiki-images/penguin-brown.webp',
  'penguin green': '/wiki-images/penguin-green.webp',
  'penguin orange': '/wiki-images/penguin-orange.webp',
  'penguin purple': '/wiki-images/penguin-purple.webp',
  'perk swap': '/wiki-images/perk-swap.webp',
  'pet candy': '/wiki-images/pet-candy.webp',
  'phoenix': '/wiki-images/phoenix.webp',
  'pink wolf': '/wiki-images/pink-wolf.webp',
  'pony': '/wiki-images/pony.webp',
  'pure rhea': '/wiki-images/pure-rhea.webp',
  'radioactive jetpack': '/wiki-images/radioactive-jetpack.webp',
  'rainbow rhea': '/wiki-images/rainbow-rhea.webp',
  'raptor green': '/wiki-images/raptor-green.webp',
  'raptor orange': '/wiki-images/raptor-orange.webp',
  'raptor purple': '/wiki-images/raptor-purple.webp',
  'reindeer': '/wiki-images/reindeer.webp',
  'rocket pop': '/wiki-images/rocket-pop.webp',
  'rolling charcoal': '/wiki-images/rolling-charcoal.webp',
  'rolling egg': '/wiki-images/rolling-egg.webp',
  'rolling melon': '/wiki-images/rolling-melon.webp',
  'rolling pumpkin': '/wiki-images/rolling-pumpkin.webp',
  'rolling snowball': '/wiki-images/rolling-snowball.webp',
  'rose': '/wiki-images/rose.webp',
  'rubber ducky': '/wiki-images/rubber-ducky.webp',
  'sapphire phoenix': '/wiki-images/sapphire-phoenix.webp',
  'scarlet rhea': '/wiki-images/scarlet-rhea.webp',
  'shadow rhea': '/wiki-images/shadow-rhea.webp',
  'shadowblade cloak': '/wiki-images/shadowblade-cloak.webp',
  'shamrock': '/wiki-images/shamrock.webp',
  'shark onesie': '/wiki-images/shark-onesie.webp',
  'skeleton cat dark': '/wiki-images/skeleton-cat-dark.webp',
  'skeleton cat light': '/wiki-images/skeleton-cat-light.webp',
  'skeleton horse dark': '/wiki-images/skeleton-horse-dark.webp',
  'skeleton horse harvest': '/wiki-images/skeleton-horse-harvest.webp',
  'skeleton horse light': '/wiki-images/skeleton-horse-light.webp',
  'skeleton horse void': '/wiki-images/skeleton-horse-void.webp',
  'sky rhea': '/wiki-images/sky-rhea.webp',
  'sleeping cloud': '/wiki-images/sleeping-cloud.webp',
  'sleigh': '/wiki-images/sleigh.webp',
  'star': '/wiki-images/star.webp',
  'star egg': '/wiki-images/star-egg.webp',
  'stardust aura': '/wiki-images/stardust-aura.webp',
  'sunburst aura': '/wiki-images/sunburst-aura.webp',
  'surfboard': '/wiki-images/surfboard.webp',
  't-pose': '/wiki-images/t-pose.webp',
  'teddy bear': '/wiki-images/teddy-bear.webp',
  'thunder aura': '/wiki-images/thunder-aura.webp',
  'tulip rhea': '/wiki-images/tulip-rhea.webp',
  'turkey rhea': '/wiki-images/turkey-rhea.webp',
  'ufo': '/wiki-images/ufo.webp',
  'unicorn': '/wiki-images/unicorn.webp',
  'venom aura': '/wiki-images/venom-aura.webp',
  'void star': '/wiki-images/void-star.webp',
  'war beast': '/wiki-images/war-beast.webp',
  'white wolf': '/wiki-images/white-wolf.webp',
  'wicked broomstick': '/wiki-images/wicked-broomstick.webp',
  'winter lion': '/wiki-images/winter-lion.webp',
  'zero sword': '/wiki-images/zero-sword.webp',
};

function normalize(name: string): string {
  return name
    .toLowerCase()
    .replace(/\[[^\]]*\]/g, ' ') // drop bracket tags like [Weapon]
    .replace(/\(mount\)/g, ' ') // "(Mount)" is a qualifier, not part of the name
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Look up a local image for an item name. Returns undefined when none exists.
 * Exact match only. A starts-with fallback used to show the wrong picture
 * for whole families of items: every Penguin color showed the black one,
 * every Horse color showed the brown one, every weapon skin whose name
 * began with a mount name showed that mount (e.g. Aether Cerberus skins
 * all showed the purple-and-black Aether Cerberus mount), and the
 * Starbreaker class card showed the Star mount. An item with no exact
 * image now shows no thumbnail instead of someone else's picture.
 */
export function itemImage(name: string): string | undefined {
  return ITEM_IMAGES[normalize(name)];
}
