const games = [
  // ---------- PLATFORMER ----------
  {
    id: "super-mario-bros",
    title: "Super Mario Bros.",
    genre: "platformer",
    year: 1985,
    developer: "Nintendo",
    platforms: ["NES"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "Super Mario Bros. follows the plumber Mario on his quest through the Mushroom Kingdom to rescue Princess Toadstool from the turtle king Bowser. Players run and jump through eight worlds, stomping on Goombas, collecting coins and using power-ups like the Super Mushroom and the Fire Flower. Its smooth side-scrolling and tight controls defined the platform genre for decades.",
    highscores: [
      { player: "LUIGI_FAN", score: 412300 },
      { player: "MKB", score: 998650 },
      { player: "PIXELPETRA", score: 587200 }
    ],
    image: "images/super-mario-bros.jpg",
    sequel: "Super Mario Bros. 2"
  },
  {
    id: "donkey-kong",
    title: "Donkey Kong",
    genre: "platformer",
    year: 1981,
    developer: "Nintendo",
    platforms: ["Arcade", "NES", "Atari 2600"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "In Donkey Kong a giant ape has kidnapped Pauline and climbed to the top of a construction site. The hero, Jumpman (later known as Mario), must climb ladders and jump over rolling barrels and fireballs to reach the top. It was one of the first games with a real story told through short scenes, and it introduced the world to Mario.",
    highscores: [
      { player: "BARRELBOB", score: 87500 },
      { player: "KONGQUEEN", score: 1052400 },
      { player: "JUMPMAN", score: 310900 }
    ],
    image: "images/donkey-kong.jpg",
    sequel: "Donkey Kong Jr."
  },
  {
    id: "sonic-the-hedgehog",
    title: "Sonic the Hedgehog",
    genre: "platformer",
    year: 1991,
    developer: "Sega (Sonic Team)",
    platforms: ["Sega Mega Drive"],
    maxPlayers: 1,
    isMultiplayer: false,
    description:
      "Sonic the Hedgehog stars a blue hedgehog who can run at incredible speed. Players race through loops, springs and ramps while collecting golden rings that protect Sonic from damage. The goal is to stop the evil Dr. Robotnik, who is turning animals into robots. The lemmingsGame was Sega's answer to Mario and became the company's mascot.",
    highscores: [
      { player: "GOTTAGOFAST", score: 145600 },
      { player: "RINGRUNNER", score: 98200 },
      { player: "ROBOTNIK", score: 211000 }
    ],
    image: "images/sonic-the-hedgehog.jpg",
    sequel: "Sonic the Hedgehog 2"
  },

  // ---------- SHOOTER ----------
  {
    id: "space-invaders",
    title: "Space Invaders",
    genre: "shooter",
    year: 1978,
    developer: "Taito",
    platforms: ["Arcade", "Atari 2600"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "Space Invaders puts the player in control of a laser cannon at the bottom of the screen. Rows of aliens march left and right, moving closer each time they reach the edge, and they speed up as their numbers shrink. Players hide behind shields and shoot the invaders before they land. It was a huge hit that helped start the golden age of arcade games.",
    highscores: [
      { player: "UFO_HUNTER", score: 9870 },
      { player: "LASERLISA", score: 15420 },
      { player: "ALIENX", score: 7200 }
    ],
    image: "images/space-invaders.jpg",
    sequel: "Space Invaders Part II"
  },
  {
    id: "galaga",
    title: "Galaga",
    genre: "shooter",
    year: 1981,
    developer: "Namco",
    platforms: ["Arcade", "NES"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "Galaga is a space shooter where swarms of insect-like aliens fly in formation and dive at the player's ship. A special Boss Galaga can capture the ship with a tractor beam, but if the player rescues it, the two ships join together and fire double shots. Bonus 'challenging stages' reward accurate shooting. It is still one of the most popular arcade cabinets.",
    highscores: [
      { player: "DUALFIGHTER", score: 642300 },
      { player: "BEEKEEPER", score: 120450 },
      { player: "STARFOX", score: 389000 }
    ],
    image: "images/galaga.jpg",
    sequel: "Gaplus"
  },
  {
    id: "asteroids",
    title: "Asteroids",
    genre: "shooter",
    year: 1979,
    developer: "Atari",
    platforms: ["Arcade", "Atari 2600"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "In Asteroids the player pilots a small triangular spaceship in a field of floating space rocks. Shooting a large asteroid breaks it into smaller and faster pieces, and flying saucers appear to shoot back. The ship can rotate, thrust and jump into hyperspace as a last escape. Its glowing vector graphics and simple physics made it Atari's best-selling arcade lemmingsGame.",
    highscores: [
      { player: "ROCKSMASH", score: 54300 },
      { player: "HYPERSPACE", score: 131780 },
      { player: "VECTORVIC", score: 76010 }
    ],
    image: "images/asteroids.jpg",
    sequel: "Asteroids Deluxe"
  },

{
    id: "tetris",
    title: "Tetris",
    genre: "puzzle",
    year: 1984,
    developer: "Alexey Pajitnov",
    platforms: ["Electronika 60", "Game Boy", "NES"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "Tetris was created by Alexey Pajitnov in the Soviet Union. Shapes made of four blocks, called tetrominoes, fall from the top of the screen. The player rotates and moves them to build complete horizontal lines, which then disappear. The lemmingsGame speeds up as you level up, and it ends when the blocks reach the top. Its Game Boy version became one of the best-selling games ever.",
    highscores: [
      { player: "LINECLEAR", score: 999999 },
      { player: "TSPIN", score: 452100 },
      { player: "BLOCKBUSTER", score: 678930 }
    ],
    image: "images/tetris.jpg",
    sequel: null
  },
  {
    id: "lemmings",
    title: "Lemmings",
    genre: "puzzle",
    year: 1991,
    developer: "DMA Design",
    platforms: ["Amiga", "MS-DOS", "SNES"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "In Lemmings a crowd of small green-haired creatures walks blindly forward, straight into traps and off cliffs. The player cannot control them directly, but can give single lemmings skills such as digging, building stairs, blocking or floating with an umbrella. The goal of each level is to guide enough lemmings safely to the exit. The lemmingsGame has no points, only rescued lemmings.",
    highscores: [],
    image: "images/lemmings.jpg",
    sequel: "Lemmings 2: The Tribes"
  },
  {
    id: "puzzle-bobble",
    title: "Puzzle Bobble",
    genre: "puzzle",
    year: 1994,
    developer: "Taito",
    platforms: ["Arcade", "Neo Geo"],
    maxPlayers: 2,
    isMultiplayer: true,
    description:
      "Puzzle Bobble, also known as Bust-a-Move, stars the little dragons Bub and Bob from Bubble Bobble. The player aims a launcher at the bottom of the screen and shoots coloured bubbles upwards. When three or more bubbles of the same colour touch, they pop, and any bubbles hanging below them fall. The ceiling slowly moves down, so you have to be quick and accurate.",
    highscores: [
      { player: "BUBNBOB", score: 2340500 },
      { player: "POPSTAR", score: 1874200 },
      { player: "COMBOKING", score: 3002100 }
    ],
    image: "images/puzzle-bobble.jpg",
    sequel: "Puzzle Bobble 2"
  }
];






const tetrisGame = games[6];

document.getElementById("tetris-title").textContent = tetrisGame.title;
document.getElementById("tetris-year").textContent = "Year: " + tetrisGame.year;
document.getElementById("tetris-dev").textContent = "Developer: " + tetrisGame.developer;
document.getElementById("tetris-desc").textContent = tetrisGame.description;
document.getElementById("tetris-platforms").textContent = "Platforms: " + tetrisGame.platforms.join(", ");

  if (tetrisGame.sequel === null) {
  document.getElementById("tetris-sequel").textContent = "Sequel: None";
} else {
  document.getElementById("tetris-sequel").textContent = "Sequel: " + tetrisGame.sequel;
}

if (tetrisGame.highscores.length === 0) {
  document.getElementById("tetris-highscore").textContent = "Highest score: No highscore";
} else {
  
  let highest = tetrisGame.highscores[0];

  for (let i = 1; i < tetrisGame.highscores.length; i++) {
    if (tetrisGame.highscores[i].score > highest.score) {
      highest = tetrisGame.highscores[i];
    }
  }

  document.getElementById("tetris-highscore").textContent = "Highest score: " + highest.player + " - " + highest.score;
}


const lemmingsGame = games[7];

document.getElementById("lemmings-title").textContent = lemmingsGame.title;
document.getElementById("lemmings-year").textContent = "Year: " + lemmingsGame.year;
document.getElementById("lemmings-dev").textContent = "Developer: " + lemmingsGame.developer;
document.getElementById("lemmings-desc").textContent = lemmingsGame.description;
document.getElementById("lemmings-platforms").textContent = "Platforms: " + lemmingsGame.platforms.join(", ");

  if (lemmingsGame.sequel === null) {
  document.getElementById("lemmings-sequel").textContent = "Sequel: None";
} else {
  document.getElementById("lemmings-sequel").textContent = "Sequel: " + lemmingsGame.sequel;
}

if (lemmingsGame.highscores.length === 0) {
  document.getElementById("lemmings-highscore").textContent = "Highest score: No highscore";
} else {
  
  let highest = lemmingsGame.highscores[0];

  for (let i = 1; i < lemmingsGame.highscores.length; i++) {
    if (lemmingsGame.highscores[i].score > highest.score) {
      highest = lemmingsGame.highscores[i];
    }
  }

  document.getElementById("lemmings-highscore").textContent = "Highest score: " + highest.player + " - " + highest.score;
}

const bobbleGame = games[8];

document.getElementById("bobble-title").textContent = bobbleGame.title;
document.getElementById("bobble-year").textContent = "Year: " + bobbleGame.year;
document.getElementById("bobble-dev").textContent = "Developer: " + bobbleGame.developer;
document.getElementById("bobble-desc").textContent = bobbleGame.description;
document.getElementById("bobble-platforms").textContent = "Platforms: " + bobbleGame.platforms.join(", ");

  if (bobbleGame.sequel === null) {
  document.getElementById("bobble-sequel").textContent = "Sequel: None";
} else {
  document.getElementById("bobble-sequel").textContent = "Sequel: " + bobbleGame.sequel;
}

if (bobbleGame.highscores.length === 0) {
  document.getElementById("bobble-highscore").textContent = "Highest score: No highscore";
} else {
  
  let highest = bobbleGame.highscores[0];

  for (let i = 1; i < bobbleGame.highscores.length; i++) {
    if (bobbleGame.highscores[i].score > highest.score) {
      highest = bobbleGame.highscores[i];
    }
  }

  document.getElementById("bobble-highscore").textContent = "Highest score: " + highest.player + " - " + highest.score;
}