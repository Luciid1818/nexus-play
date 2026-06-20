// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcryptjs from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Clearing existing data...");
  await prisma.recommendation.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlistEntry.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.screenshot.deleteMany();
  await prisma.trailer.deleteMany();
  await prisma.gameTag.deleteMany();
  await prisma.gameGenre.deleteMany();
  await prisma.gamePlatform.deleteMany();
  await prisma.game.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.platform.deleteMany();
  await prisma.developer.deleteMany();
  await prisma.publisher.deleteMany();
  await prisma.userPreference.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  console.log("Creating platforms...");
  const platformDefs = [
    { name: "PC", slug: "pc" },
    { name: "PlayStation 5", slug: "ps5" },
    { name: "PlayStation 4", slug: "ps4" },
    { name: "Xbox Series X|S", slug: "xbox-series-x" },
    { name: "Nintendo Switch", slug: "switch" },
    { name: "Mobile", slug: "mobile" },
  ];
  const platforms: Record<string, string> = {};
  for (const p of platformDefs) {
    const created = await prisma.platform.create({ data: p });
    platforms[p.slug] = created.id;
  }

  console.log("Creating genres...");
  const genreDefs = [
    { name: "Action", slug: "action", icon: "⚔️" },
    { name: "RPG", slug: "rpg", icon: "🧙" },
    { name: "Adventure", slug: "adventure", icon: "🗺️" },
    { name: "Strategy", slug: "strategy", icon: "♟️" },
    { name: "Horror", slug: "horror", icon: "💀" },
    { name: "Indie", slug: "indie", icon: "🎮" },
    { name: "Puzzle", slug: "puzzle", icon: "🧩" },
    { name: "Shooter", slug: "shooter", icon: "🎯" },
    { name: "Simulation", slug: "simulation", icon: "🏗️" },
    { name: "Sports", slug: "sports", icon: "⚽" },
  ];
  const genres: Record<string, string> = {};
  for (const g of genreDefs) {
    const created = await prisma.genre.create({ data: g });
    genres[g.slug] = created.id;
  }

  console.log("Creating tags...");
  const tagDefs = [
    "Open World", "Multiplayer", "Story-Rich", "Challenging", "Sci-Fi", "Fantasy",
    "Dark Fantasy", "Cozy", "Roguelike", "Soulslike", "Co-op", "Pixel Art",
    "Metroidvania", "Survival Horror", "Crime", "Western", "Superhero", "Comedy",
    "Free-to-Play", "Anime", "Battle Royale", "MOBA", "Casual", "Action RPG",
  ];
  const tags: Record<string, string> = {};
  for (const name of tagDefs) {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const created = await prisma.tag.create({ data: { name, slug } });
    tags[slug] = created.id;
  }

  console.log("Creating developers & publishers...");
  const devNames = [
    "FromSoftware", "CD Projekt Red", "Larian Studios", "Rockstar Games", "Guerrilla Games",
    "Rocksteady Studios", "Santa Monica Studio", "Remedy Entertainment", "Team Cherry",
    "Supergiant Games", "Insomniac Games", "Maddy Makes Games", "id Software", "Capcom",
    "ZA/UM", "Mojang Studios", "Valve", "Round8 Studio", "MINTROCKET", "ConcernedApe",
    "Supercell", "Bandai Namco", "Tencent Games", "HoYoverse", "King", "Moonton Games",
  ];
  const developers: Record<string, string> = {};
  for (const name of devNames) {
    const created = await prisma.developer.create({ data: { name } });
    developers[name] = created.id;
  }

  const pubNames = [
    "Bandai Namco", "CD Projekt", "Larian Studios", "Rockstar Games", "Sony Interactive Entertainment",
    "Warner Bros. Games", "Epic Games Publishing", "Devolver Digital", "Activision", "Xbox Game Studios",
    "Nexon", "Bethesda", "Supergiant Games", "Valve", "Capcom", "Supercell", "Tencent Games", "HoYoverse", "King", "Moonton Games",
  ];
  const publishers: Record<string, string> = {};
  for (const name of pubNames) {
    const created = await prisma.publisher.create({ data: { name } });
    publishers[name] = created.id;
  }

  console.log("Creating games...");
  type GameDef = {
    slug: string; title: string; description: string; storyOverview: string;
    coverImage: string; releaseDate: string; developer: string; publisher: string;
    price: number; ageRating: string; playtime: number; ratingAvg: number;
    ratingCount: number; reviewCount: number; isFeatured: boolean; isTrending: boolean;
    isNewRelease: boolean; genreSlugs: string[]; platformSlugs: string[]; tagSlugs: string[];
  };

  const games: GameDef[] = [
    {
      slug: "elden-ring", title: "Elden Ring",
      description: "Rise, Tarnished, and let grace guide you to the Elden Ring. A vast open world dark fantasy crafted by FromSoftware and George R. R. Martin.",
      storyOverview: "You are a Tarnished, cursed with nothing, guided by grace to the Lands Between, a realm blessed by the Elden Ring.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1692850/capsule_616x353.jpg",
      releaseDate: "2022-02-25", developer: "FromSoftware", publisher: "Bandai Namco",
      price: 59.99, ageRating: "M", playtime: 60, ratingAvg: 4.9, ratingCount: 42800, reviewCount: 15200,
      isFeatured: true, isTrending: true, isNewRelease: false,
      genreSlugs: ["rpg", "adventure"], platformSlugs: ["pc", "ps5", "xbox-series-x"],
      tagSlugs: ["open-world", "dark-fantasy", "soulslike", "challenging"],
    },
    {
      slug: "cyberpunk-2077", title: "Cyberpunk 2077",
      description: "An open-world action-adventure set in Night City, a megalopolis obsessed with power, glamour and body modification.",
      storyOverview: "You are V, a mercenary outlaw chasing a one-of-a-kind implant that is the key to immortality.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/capsule_616x353.jpg",
      releaseDate: "2020-12-10", developer: "CD Projekt Red", publisher: "CD Projekt",
      price: 59.99, ageRating: "M", playtime: 50, ratingAvg: 4.5, ratingCount: 38200, reviewCount: 12000,
      isFeatured: true, isTrending: false, isNewRelease: false,
      genreSlugs: ["action", "rpg"], platformSlugs: ["pc", "ps5", "xbox-series-x"],
      tagSlugs: ["open-world", "story-rich", "sci-fi"],
    },
    {
      slug: "baldurs-gate-3", title: "Baldur's Gate 3",
      description: "A story-rich, party-based RPG set in the world of Dungeons & Dragons where your choices shape a tale of fellowship and betrayal.",
      storyOverview: "An ancient evil has returned. Cursed with a parasite, you must find a cure before it transforms you into a monster.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1238140/capsule_616x353.jpg",
      releaseDate: "2023-08-03", developer: "Larian Studios", publisher: "Larian Studios",
      price: 59.99, ageRating: "M", playtime: 100, ratingAvg: 4.9, ratingCount: 55100, reviewCount: 18000,
      isFeatured: true, isTrending: true, isNewRelease: true,
      genreSlugs: ["rpg"], platformSlugs: ["pc", "ps5"],
      tagSlugs: ["story-rich", "co-op", "fantasy"],
    },
    {
      slug: "horizon-zero-dawn", title: "Horizon Zero Dawn",
      description: "An action role-playing game set in a post-apocalyptic world where nature has reclaimed civilization and mechanical creatures roam the earth.",
      storyOverview: "As Aloy, an outcast huntress, you discover your true purpose in a gorgeous world inhabited by mysterious machines.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1462600/capsule_616x353.jpg",
      releaseDate: "2017-02-28", developer: "Guerrilla Games", publisher: "Sony Interactive Entertainment",
      price: 39.99, ageRating: "T", playtime: 45, ratingAvg: 4.7, ratingCount: 31200, reviewCount: 10500,
      isFeatured: false, isTrending: true, isNewRelease: false,
      genreSlugs: ["action", "rpg"], platformSlugs: ["pc", "ps4", "ps5"],
      tagSlugs: ["open-world", "sci-fi", "story-rich"],
    },
    {
      slug: "batman-arkham-knight", title: "Batman: Arkham Knight",
      description: "An action adventure game set in Gotham City featuring Batman and his rogues gallery in a final, explosive confrontation.",
      storyOverview: "Batman must stop Scarecrow and the mysterious Arkham Knight in a final battle to save Gotham from destruction.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/208650/capsule_616x353.jpg",
      releaseDate: "2015-06-23", developer: "Rocksteady Studios", publisher: "Warner Bros. Games",
      price: 39.99, ageRating: "T", playtime: 40, ratingAvg: 4.6, ratingCount: 28900, reviewCount: 9200,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["action", "adventure"], platformSlugs: ["pc", "ps4", "xbox-series-x"],
      tagSlugs: ["open-world", "superhero", "story-rich"],
    },
    {
      slug: "red-dead-redemption-2", title: "Red Dead Redemption 2",
      description: "An epic tale of honor and loyalty told from the perspective of outlaw Arthur Morgan, a member of the Van der Linde gang.",
      storyOverview: "America, 1899. Arthur Morgan and the Van der Linde gang are outlaws on the run as the Wild West era comes to an end.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg",
      releaseDate: "2018-10-26", developer: "Rockstar Games", publisher: "Rockstar Games",
      price: 59.99, ageRating: "M", playtime: 70, ratingAvg: 4.9, ratingCount: 49300, reviewCount: 16000,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["action", "adventure"], platformSlugs: ["pc", "ps4", "xbox-series-x"],
      tagSlugs: ["open-world", "story-rich", "western"],
    },
    {
      slug: "hollow-knight", title: "Hollow Knight",
      description: "A challenging 2D action-adventure through a vast interconnected kingdom of insects and heroes.",
      storyOverview: "You play as the Knight, a mysterious warrior navigating the perilous kingdom of Hallownest.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/367520/capsule_616x353.jpg",
      releaseDate: "2017-02-24", developer: "Team Cherry", publisher: "Devolver Digital",
      price: 14.99, ageRating: "T", playtime: 30, ratingAvg: 4.8, ratingCount: 29400, reviewCount: 9800,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["indie", "adventure"], platformSlugs: ["pc", "switch"],
      tagSlugs: ["metroidvania", "challenging"],
    },
    {
      slug: "god-of-war", title: "God of War",
      description: "An action-adventure exploring Kratos' relationship with his son Atreus across the Nine Realms of Norse mythology.",
      storyOverview: "Kratos and Atreus embark on a journey to spread the ashes of Kratos' late wife from the highest peak in the realms.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1593500/capsule_616x353.jpg",
      releaseDate: "2018-04-20", developer: "Santa Monica Studio", publisher: "Sony Interactive Entertainment",
      price: 49.99, ageRating: "M", playtime: 50, ratingAvg: 4.9, ratingCount: 44100, reviewCount: 14500,
      isFeatured: true, isTrending: false, isNewRelease: false,
      genreSlugs: ["action", "adventure"], platformSlugs: ["pc", "ps4", "ps5"],
      tagSlugs: ["story-rich", "fantasy"],
    },
    {
      slug: "alan-wake-2", title: "Alan Wake 2",
      description: "A psychological survival horror thriller continuing the story of bestselling author Alan Wake, trapped in a dark dimension.",
      storyOverview: "FBI agent Saga Anderson investigates ritualistic murders while Alan Wake navigates a twisted parallel dimension.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1701390/capsule_616x353.jpg",
      releaseDate: "2023-10-27", developer: "Remedy Entertainment", publisher: "Epic Games Publishing",
      price: 59.99, ageRating: "M", playtime: 35, ratingAvg: 4.7, ratingCount: 12300, reviewCount: 4100,
      isFeatured: false, isTrending: true, isNewRelease: true,
      genreSlugs: ["horror", "action"], platformSlugs: ["pc", "ps5", "xbox-series-x"],
      tagSlugs: ["story-rich", "survival-horror"],
    },
    {
      slug: "stardew-valley", title: "Stardew Valley",
      description: "You've inherited your grandfather's old farm plot. Armed with hand-me-down tools and a few coins, you'll begin your new life.",
      storyOverview: "Escape the rat race and build a new life on a cozy farm, fishing, cooking, crafting, and befriending villagers.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/413150/capsule_616x353.jpg",
      releaseDate: "2016-02-28", developer: "ConcernedApe", publisher: "Devolver Digital",
      price: 14.99, ageRating: "E", playtime: 100, ratingAvg: 4.9, ratingCount: 62000, reviewCount: 20500,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["indie", "simulation"], platformSlugs: ["pc", "switch", "ps4"],
      tagSlugs: ["cozy"],
    },
    {
      slug: "the-witcher-3", title: "The Witcher 3: Wild Hunt",
      description: "Play as Geralt of Rivia, a monster slayer for hire, tracking down the Child of Prophecy across a breathtaking open world.",
      storyOverview: "Geralt must navigate a war-torn continent to find Ciri, whose fate may decide the future of the world.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1yu0.jpg",
      releaseDate: "2015-05-19", developer: "CD Projekt Red", publisher: "CD Projekt",
      price: 39.99, ageRating: "M", playtime: 100, ratingAvg: 4.9, ratingCount: 71200, reviewCount: 22000,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["rpg", "adventure"], platformSlugs: ["pc", "ps5", "ps4", "xbox-series-x", "switch"],
      tagSlugs: ["open-world", "dark-fantasy", "story-rich"],
    },
    {
      slug: "hades", title: "Hades",
      description: "Defy the god of the dead as you hack and slash your way out of the Underworld in this award-winning roguelike.",
      storyOverview: "As Zagreus, son of Hades, fight your way out of the Underworld and uncover the truth about your family.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1145360/capsule_616x353.jpg",
      releaseDate: "2020-09-17", developer: "Supergiant Games", publisher: "Supergiant Games",
      price: 24.99, ageRating: "T", playtime: 25, ratingAvg: 4.8, ratingCount: 41200, reviewCount: 13800,
      isFeatured: false, isTrending: true, isNewRelease: false,
      genreSlugs: ["indie", "rpg"], platformSlugs: ["pc", "switch", "ps5"],
      tagSlugs: ["roguelike", "story-rich"],
    },
    {
      slug: "spider-man-miles-morales", title: "Spider-Man: Miles Morales",
      description: "Teenager Miles Morales discovers his own unique powers as he follows in the footsteps of his mentor Peter Parker.",
      storyOverview: "Miles must master incredible new powers and learn to be his own Spider-Man as Roxxon threatens his community.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1817070/capsule_616x353.jpg",
      releaseDate: "2020-11-12", developer: "Insomniac Games", publisher: "Sony Interactive Entertainment",
      price: 49.99, ageRating: "T", playtime: 20, ratingAvg: 4.8, ratingCount: 22400, reviewCount: 7600,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["action", "adventure"], platformSlugs: ["pc", "ps4", "ps5"],
      tagSlugs: ["open-world", "superhero", "story-rich"],
    },
    {
      slug: "celeste", title: "Celeste",
      description: "Help Madeline survive her inner demons on her journey to the top of Celeste Mountain in this tight, rewarding platformer.",
      storyOverview: "A narrative platformer about climbing a mountain and confronting personal anxiety, depicted through pixel-art storytelling.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/504230/capsule_616x353.jpg",
      releaseDate: "2018-01-25", developer: "Maddy Makes Games", publisher: "Devolver Digital",
      price: 19.99, ageRating: "E10+", playtime: 10, ratingAvg: 4.7, ratingCount: 18900, reviewCount: 6200,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["indie", "adventure"], platformSlugs: ["pc", "switch", "ps4"],
      tagSlugs: ["pixel-art", "story-rich", "challenging"],
    },
    {
      slug: "doom-eternal", title: "Doom Eternal",
      description: "Hell's armies have invaded Earth. Become the Doom Slayer in an impossibly fast, brutally satisfying campaign.",
      storyOverview: "The Doom Slayer must stop the demonic invasion of Earth before humanity is wiped out entirely.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/782330/capsule_616x353.jpg",
      releaseDate: "2020-03-20", developer: "id Software", publisher: "Bethesda",
      price: 39.99, ageRating: "M", playtime: 15, ratingAvg: 4.7, ratingCount: 24600, reviewCount: 8100,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["shooter", "action"], platformSlugs: ["pc", "ps4", "xbox-series-x", "switch"],
      tagSlugs: ["sci-fi", "challenging"],
    },
    {
      slug: "disco-elysium", title: "Disco Elysium",
      description: "A groundbreaking narrative RPG where you play a detective with a unique skill system, in a crumbling port city.",
      storyOverview: "Wake up with no memory, a chaotic apartment, and a murder to solve in the city of Revachol.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/632470/capsule_616x353.jpg",
      releaseDate: "2019-10-15", developer: "ZA/UM", publisher: "Devolver Digital",
      price: 39.99, ageRating: "M", playtime: 25, ratingAvg: 4.8, ratingCount: 16400, reviewCount: 5400,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["rpg", "indie"], platformSlugs: ["pc", "ps5", "ps4"],
      tagSlugs: ["story-rich"],
    },
    {
      slug: "minecraft", title: "Minecraft",
      description: "Place blocks, survive the night, and build anything imaginable in the definitive sandbox game.",
      storyOverview: "No fixed story — explore procedurally generated worlds, mine resources, build structures, and survive.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/393380/capsule_616x353.jpg",
      releaseDate: "2011-11-18", developer: "Mojang Studios", publisher: "Xbox Game Studios",
      price: 26.95, ageRating: "E10+", playtime: 200, ratingAvg: 4.8, ratingCount: 120000, reviewCount: 40000,
      isFeatured: false, isTrending: true, isNewRelease: false,
      genreSlugs: ["simulation", "adventure"], platformSlugs: ["pc", "ps4", "xbox-series-x", "switch"],
      tagSlugs: ["open-world", "multiplayer", "co-op"],
    },
    {
      slug: "counter-strike-2", title: "Counter-Strike 2",
      description: "The most played game on Steam. CS2 rebuilds two decades of competitive play with responsive sub-tick servers and redesigned maps.",
      storyOverview: "No campaign — a tactical 5v5 multiplayer shooter focused on bomb defusal and hostage rescue game modes.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/730/capsule_616x353.jpg",
      releaseDate: "2023-09-27", developer: "Valve", publisher: "Devolver Digital",
      price: 0, ageRating: "M", playtime: 300, ratingAvg: 4.3, ratingCount: 95000, reviewCount: 30000,
      isFeatured: false, isTrending: true, isNewRelease: true,
      genreSlugs: ["shooter"], platformSlugs: ["pc"],
      tagSlugs: ["multiplayer", "challenging"],
    },
    {
      slug: "grand-theft-auto-v", title: "Grand Theft Auto V",
      description: "Los Santos: a sprawling sun-soaked metropolis full of self-help gurus, starlets, and fading celebrities. Three unique protagonists, endless mayhem.",
      storyOverview: "Three criminals — Michael, Franklin, and Trevor — navigate the criminal underworld of Los Santos in a sprawling heist saga.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/271590/capsule_616x353.jpg",
      releaseDate: "2013-09-17", developer: "Rockstar Games", publisher: "Rockstar Games",
      price: 29.99, ageRating: "M", playtime: 80, ratingAvg: 4.7, ratingCount: 108000, reviewCount: 35000,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["action", "adventure"], platformSlugs: ["pc", "ps4", "ps5", "xbox-series-x"],
      tagSlugs: ["open-world", "crime", "multiplayer", "story-rich"],
    },
    {
      slug: "lies-of-p", title: "Lies of P",
      description: "A soulslike action RPG inspired by Pinocchio, set in a dark Belle Époque world where mechanical puppets have run amok.",
      storyOverview: "Awaken as Pinocchio in the besieged city of Krat, where you must uncover the truth behind a mechanical uprising.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1627720/capsule_616x353.jpg",
      releaseDate: "2023-09-19", developer: "Round8 Studio", publisher: "Devolver Digital",
      price: 59.99, ageRating: "M", playtime: 32, ratingAvg: 4.5, ratingCount: 9800, reviewCount: 3100,
      isFeatured: false, isTrending: false, isNewRelease: true,
      genreSlugs: ["action", "rpg"], platformSlugs: ["pc", "ps5", "xbox-series-x"],
      tagSlugs: ["soulslike", "dark-fantasy"],
    },
    {
      slug: "dave-the-diver", title: "Dave the Diver",
      description: "Dive into the mysterious Blue Hole by day and run a thriving sushi restaurant by night in this wonderfully unique adventure.",
      storyOverview: "A hybrid management and adventure game blending undersea exploration with restaurant simulation.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1732850/capsule_616x353.jpg",
      releaseDate: "2023-06-28", developer: "MINTROCKET", publisher: "Nexon",
      price: 19.99, ageRating: "T", playtime: 30, ratingAvg: 4.6, ratingCount: 21500, reviewCount: 7000,
      isFeatured: false, isTrending: false, isNewRelease: true,
      genreSlugs: ["indie", "simulation"], platformSlugs: ["pc", "switch"],
      tagSlugs: ["cozy", "story-rich"],
    },
    {
      slug: "resident-evil-village", title: "Resident Evil Village",
      description: "Ethan Winters finds himself in a snow-covered village full of supernatural terrors in this acclaimed survival horror entry.",
      storyOverview: "Ethan's search for his kidnapped daughter leads him to a remote village ruled by terrifying lords.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/1196590/capsule_616x353.jpg",
      releaseDate: "2021-05-07", developer: "Capcom", publisher: "Capcom",
      price: 39.99, ageRating: "M", playtime: 12, ratingAvg: 4.7, ratingCount: 19800, reviewCount: 6500,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["horror", "action"], platformSlugs: ["pc", "ps4", "ps5", "xbox-series-x"],
      tagSlugs: ["survival-horror", "story-rich"],
    },
    {
      slug: "dark-souls-iii", title: "Dark Souls III",
      description: "The fires are fading. As the unkindled, you must seek the Lords of Cinder and fulfil your legacy in this masterpiece of dark fantasy.",
      storyOverview: "The world is in decline as the First Flame fades. You rise as the Ashen One to relink the fire or let it die.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/374320/capsule_616x353.jpg",
      releaseDate: "2016-04-12", developer: "FromSoftware", publisher: "Bandai Namco",
      price: 39.99, ageRating: "M", playtime: 40, ratingAvg: 4.7, ratingCount: 37800, reviewCount: 12500,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["rpg", "action"], platformSlugs: ["pc", "ps4", "xbox-series-x"],
      tagSlugs: ["soulslike", "dark-fantasy", "challenging"],
    },
    {
      slug: "sekiro-shadows-die-twice", title: "Sekiro: Shadows Die Twice",
      description: "Carve your own clever path to vengeance in a dark re-imagining of late 1500s Sengoku Japan, with FromSoftware's most refined combat.",
      storyOverview: "As a disgraced and disfigured shinobi, you set out on a quest to save your master and exact revenge.",
      coverImage: "https://cdn.akamai.steamstatic.com/steam/apps/814380/capsule_616x353.jpg",
      releaseDate: "2019-03-22", developer: "FromSoftware", publisher: "Activision",
      price: 59.99, ageRating: "M", playtime: 28, ratingAvg: 4.8, ratingCount: 31700, reviewCount: 10200,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["action"], platformSlugs: ["pc", "ps4", "xbox-series-x"],
      tagSlugs: ["soulslike", "challenging"],
    },
    {
      slug: "clash-of-clans", title: "Clash of Clans",
      description: "Build your village, raise a clan, and fight players worldwide in this addictive strategy game.",
      storyOverview: "Lead your clan to victory in real-time multiplayer battles. Build defenses, train troops, and conquer opponents.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1zwx.jpg",
      releaseDate: "2012-08-02", developer: "Supercell", publisher: "Supercell",
      price: 0, ageRating: "E10+", playtime: 60, ratingAvg: 4.6, ratingCount: 5200000, reviewCount: 1200000,
      isFeatured: false, isTrending:false, isNewRelease: false,
      genreSlugs: ["strategy"], platformSlugs: ["mobile"],
      tagSlugs: ["multiplayer", "free-to-play"],
    },
    {
      slug: "one-piece-bounty-rush", title: "One Piece Bounty Rush",
      description: "Battle in real-time 4v4 multiplayer matches in this action game featuring characters from the One Piece universe.",
      storyOverview: "Join iconic One Piece characters in intense 4v4 real-time combat battles to capture bases and win.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2mjn.jpg",
      releaseDate: "2019-11-14", developer: "Bandai Namco", publisher: "Bandai Namco",
      price: 0, ageRating: "T", playtime: 30, ratingAvg: 4.4, ratingCount: 2800000, reviewCount: 650000,
      isFeatured: false, isTrending:false, isNewRelease: false,
      genreSlugs: ["action"], platformSlugs: ["mobile"],
      tagSlugs: ["multiplayer", "free-to-play", "anime"],
    },
    {
      slug: "pubg-mobile", title: "PUBG Mobile",
      description: "Experience the world's most thrilling battle royale game with intense combat, stunning graphics, and dynamic gameplay.",
      storyOverview: "Land, loot, and outlast 99 opponents to become the sole survivor in intense 100-player battle royale.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1wve.jpg",
      releaseDate: "2018-03-19", developer: "Tencent Games", publisher: "Tencent Games",
      price: 0, ageRating: "M", playtime: 45, ratingAvg: 4.5, ratingCount: 8500000, reviewCount: 2100000,
      isFeatured: true, isTrending:false, isNewRelease: false,
      genreSlugs: ["shooter", "action"], platformSlugs: ["mobile"],
      tagSlugs: ["battle-royale", "multiplayer", "free-to-play"],
    },
    {
      slug: "genshin-impact", title: "Genshin Impact",
      description: "Explore the vast world of Teyvat as a traveler, uncover mysteries, and collect powerful characters with elemental abilities.",
      storyOverview: "In a magical world called Teyvat, travel across diverse regions, meet colorful characters, and uncover ancient secrets.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2sbo.jpg",
      releaseDate: "2020-09-28", developer: "HoYoverse", publisher: "HoYoverse",
      price: 0, ageRating: "T", playtime: 50, ratingAvg: 4.7, ratingCount: 9200000, reviewCount: 2400000,
      isFeatured: true, isTrending:false, isNewRelease: false,
      genreSlugs: ["rpg", "action"], platformSlugs: ["mobile", "pc"],
      tagSlugs: ["open-world", "action-rpg", "free-to-play"],
    },
    {
      slug: "candy-crush-saga", title: "Candy Crush Saga",
      description: "Match three candies to progress through thousands of challenging levels in this addictive puzzle game.",
      storyOverview: "Help Tiffi save the Candy Kingdom by matching candies, clearing blockers, and mastering special power-ups.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1u4o.jpg",
      releaseDate: "2012-04-12", developer: "King", publisher: "King",
      price: 0, ageRating: "E", playtime: 30, ratingAvg: 4.3, ratingCount: 6800000, reviewCount: 1500000,
      isFeatured: false, isTrending: false, isNewRelease: false,
      genreSlugs: ["puzzle"], platformSlugs: ["mobile"],
      tagSlugs: ["casual", "free-to-play"],
    },
    {
      slug: "mobile-legends", title: "Mobile Legends: Bang Bang",
      description: "Experience MOBA battles in 5v5 team fights on a mobile platform with hundreds of heroes and strategic gameplay.",
      storyOverview: "Team up in 5v5 battles to destroy enemy turrets, defeat opponents, and conquer the Land of Dawn.",
      coverImage: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1wje.jpg",
      releaseDate: "2016-12-08", developer: "Moonton Games", publisher: "Moonton Games",
      price: 0, ageRating: "T", playtime: 40, ratingAvg: 4.5, ratingCount: 7100000, reviewCount: 1800000,
      isFeatured: false, isTrending:false, isNewRelease: false,
      genreSlugs: ["action", "strategy"], platformSlugs: ["mobile"],
      tagSlugs: ["moba", "multiplayer", "free-to-play"],
    },
  ];

  for (const g of games) {
    await prisma.game.create({
      data: {
        slug: g.slug,
        title: g.title,
        description: g.description,
        storyOverview: g.storyOverview,
        coverImage: g.coverImage,
        releaseDate: new Date(g.releaseDate),
        developerId: developers[g.developer],
        publisherId: publishers[g.publisher],
        price: g.price,
        ageRating: g.ageRating,
        playtime: g.playtime,
        ratingAvg: g.ratingAvg,
        ratingCount: g.ratingCount,
        reviewCount: g.reviewCount,
        isFeatured: g.isFeatured,
        isTrending: g.isTrending,
        isNewRelease: g.isNewRelease,
        genres: { create: g.genreSlugs.map((s) => ({ genre: { connect: { id: genres[s] } } })) },
        platforms: { create: g.platformSlugs.map((s) => ({ platform: { connect: { id: platforms[s] } } })) },
        tags: { create: g.tagSlugs.map((s) => ({ tag: { connect: { id: tags[s] } } })) },
      },
    });
    console.log(`  Created: ${g.title}`);
  }

  console.log("Creating users...");
  const adminPassword = await bcryptjs.hash("admin123456", 12);
  await prisma.user.create({
    data: { email: "admin@nexusplay.dev", name: "Admin", password: adminPassword, role: "ADMIN" },
  });
  console.log("  Created admin: admin@nexusplay.dev / admin123456");

  for (let i = 1; i <= 5; i++) {
    const password = await bcryptjs.hash("password123", 12);
    await prisma.user.create({
      data: { email: `user${i}@test.com`, name: `User ${i}`, password, role: "USER" },
    });
    console.log(`  Created user${i}@test.com / password123`);
  }

  console.log("\n✅ Seeding complete! " + games.length + " games, 6 users.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


