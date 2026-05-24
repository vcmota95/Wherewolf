// src/data/characters/troubleBrewing.ts
var TROUBLE_BREWING = [
  // ---------------------------- Townsfolk ----------------------------
  {
    id: "washerwoman",
    name: "Washerwoman",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "You start knowing that 1 of 2 players is a particular Townsfolk.",
    firstNightOrder: 32,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "Learn that 1 of 2 players is a particular Townsfolk." },
    reminders: [
      { id: "ww-townsfolk", label: "Townsfolk" },
      { id: "ww-wrong", label: "Wrong" }
    ]
  },
  {
    id: "librarian",
    name: "Librarian",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "You start knowing that 1 of 2 players is a particular Outsider. (Or that zero are in play.)",
    firstNightOrder: 33,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "Learn that 1 of 2 players is a particular Outsider (or that zero are in play)." },
    reminders: [
      { id: "lib-outsider", label: "Outsider" },
      { id: "lib-wrong", label: "Wrong" }
    ]
  },
  {
    id: "investigator",
    name: "Investigator",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "You start knowing that 1 of 2 players is a particular Minion.",
    firstNightOrder: 34,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "Learn that 1 of 2 players is a particular Minion." },
    reminders: [
      { id: "inv-minion", label: "Minion" },
      { id: "inv-wrong", label: "Wrong" }
    ]
  },
  {
    id: "chef",
    name: "Chef",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "You start knowing how many pairs of evil players there are.",
    firstNightOrder: 35,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "Learn how many pairs of neighbouring evil players there are." },
    reminders: []
  },
  {
    id: "empath",
    name: "Empath",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "Each night, you learn how many of your 2 alive neighbours are evil.",
    firstNightOrder: 36,
    otherNightOrder: 53,
    firstNightAction: { kind: "info", prompt: "Learn how many of your 2 alive neighbours are evil (0, 1 or 2)." },
    otherNightAction: { kind: "info", prompt: "Learn how many of your 2 alive neighbours are evil (0, 1 or 2)." },
    reminders: []
  },
  {
    id: "fortune-teller",
    name: "Fortune Teller",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "Each night, choose 2 players: you learn if either is a Demon. There is a good player that registers as a Demon to you.",
    firstNightOrder: 37,
    otherNightOrder: 54,
    firstNightAction: { kind: "choose-two", allowSelf: true, allowDead: true, prompt: "Choose 2 players. Learn if either registers as a Demon." },
    otherNightAction: { kind: "choose-two", allowSelf: true, allowDead: true, prompt: "Choose 2 players. Learn if either registers as a Demon." },
    reminders: [{ id: "ft-red-herring", label: "Red Herring" }]
  },
  {
    id: "undertaker",
    name: "Undertaker",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "Each night*, you learn which character died by execution today.",
    firstNightOrder: 0,
    otherNightOrder: 51,
    otherNightAction: { kind: "info", prompt: "Learn which character was executed today (if any)." },
    reminders: [{ id: "ut-died-today", label: "Executed" }]
  },
  {
    id: "monk",
    name: "Monk",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "Each night*, choose a player (not yourself): they are safe from the Demon tonight.",
    firstNightOrder: 0,
    otherNightOrder: 13,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player (not yourself). They are protected from the Demon tonight." },
    reminders: [{ id: "monk-protected", label: "Protected" }]
  },
  {
    id: "ravenkeeper",
    name: "Ravenkeeper",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "If you die at night, you are woken to choose a player: you learn their character.",
    firstNightOrder: 0,
    otherNightOrder: 50,
    otherNightAction: { kind: "choose-one", allowSelf: true, allowDead: true, prompt: "You died tonight. Choose a player to learn their character." },
    reminders: []
  },
  {
    id: "virgin",
    name: "Virgin",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "The 1st time you are nominated, if the nominator is a Townsfolk, they are executed immediately.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "virgin-no-ability", label: "No ability" }]
  },
  {
    id: "slayer",
    name: "Slayer",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "Once per game, during the day, publicly choose a player: if they are the Demon, they die.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    dayAbility: true,
    reminders: [{ id: "slayer-no-ability", label: "No ability" }]
  },
  {
    id: "soldier",
    name: "Soldier",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "You are safe from the Demon.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  {
    id: "mayor",
    name: "Mayor",
    edition: "trouble-brewing",
    type: "townsfolk",
    ability: "If only 3 players live & no execution occurs, your team wins. If you die at night, another player might die instead.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  // ---------------------------- Outsiders ----------------------------
  {
    id: "butler",
    name: "Butler",
    edition: "trouble-brewing",
    type: "outsider",
    ability: "Each night, choose a player (not yourself): tomorrow, you may only vote if they are voting too.",
    firstNightOrder: 38,
    otherNightOrder: 55,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose your Master (not yourself). Tomorrow you may only vote if they do." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose your Master (not yourself). Tomorrow you may only vote if they do." },
    reminders: [{ id: "butler-master", label: "Master" }]
  },
  {
    id: "drunk",
    name: "Drunk",
    edition: "trouble-brewing",
    type: "outsider",
    ability: "You do not know you are the Drunk. You think you are a Townsfolk character, but you are not.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "drunk-is-the-drunk", label: "Is the Drunk" }]
  },
  {
    id: "recluse",
    name: "Recluse",
    edition: "trouble-brewing",
    type: "outsider",
    ability: "You might register as evil & as a Minion or Demon, even if dead.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  {
    id: "saint",
    name: "Saint",
    edition: "trouble-brewing",
    type: "outsider",
    ability: "If you die by execution, your team loses.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  // ----------------------------- Minions -----------------------------
  {
    id: "poisoner",
    name: "Poisoner",
    edition: "trouble-brewing",
    type: "minion",
    ability: "Each night, choose a player: they are poisoned tonight and tomorrow day.",
    firstNightOrder: 17,
    otherNightOrder: 8,
    firstNightAction: { kind: "choose-one", allowSelf: true, allowDead: false, prompt: "Choose a player to poison tonight and tomorrow day." },
    otherNightAction: { kind: "choose-one", allowSelf: true, allowDead: false, prompt: "Choose a player to poison tonight and tomorrow day." },
    reminders: [{ id: "poisoner-poisoned", label: "Poisoned" }]
  },
  {
    id: "spy",
    name: "Spy",
    edition: "trouble-brewing",
    type: "minion",
    ability: "Each night, you see the Grimoire. You might register as good & as a Townsfolk or Outsider, even if dead.",
    firstNightOrder: 18,
    otherNightOrder: 16,
    firstNightAction: { kind: "info", prompt: "See the Grimoire (all players' true characters and statuses)." },
    otherNightAction: { kind: "info", prompt: "See the Grimoire (all players' true characters and statuses)." },
    reminders: []
  },
  {
    id: "scarlet-woman",
    name: "Scarlet Woman",
    edition: "trouble-brewing",
    type: "minion",
    ability: "If there are 5 or more players alive (Travellers don't count) & the Demon dies, you become the Demon.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "sw-is-the-demon", label: "Is the Demon" }]
  },
  {
    id: "baron",
    name: "Baron",
    edition: "trouble-brewing",
    type: "minion",
    ability: "There are extra Outsiders in play. [+2 Outsiders]",
    firstNightOrder: 0,
    otherNightOrder: 0,
    setupModifier: true,
    reminders: []
  },
  // ------------------------------ Demon ------------------------------
  {
    id: "imp",
    name: "Imp",
    edition: "trouble-brewing",
    type: "demon",
    ability: "Each night*, choose a player: they die. If you kill yourself this way, a Minion becomes the Imp.",
    firstNightOrder: 0,
    otherNightOrder: 24,
    otherNightAction: { kind: "choose-one", allowSelf: true, allowDead: false, prompt: "Choose a player. They die. (Choosing yourself passes the Imp to a Minion.)" },
    reminders: [{ id: "imp-dead", label: "Dead" }]
  }
];

// src/data/characters/badMoonRising.ts
var BAD_MOON_RISING = [
  // ---------------------------- Townsfolk ----------------------------
  {
    id: "grandmother",
    name: "Grandmother",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "You start knowing a good player & their character. If the Demon kills them, you die too.",
    flavour: "Mark a good player as the Grandmother's grandchild. If the Demon kills the grandchild, the Grandmother dies the same night.",
    firstNightOrder: 39,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "Learn a good player and their character (your grandchild)." },
    reminders: [{ id: "gm-grandchild", label: "Grandchild" }]
  },
  {
    id: "sailor",
    name: "Sailor",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Each night, choose an alive player: either you or they are drunk until dusk. You can't die.",
    firstNightOrder: 10,
    otherNightOrder: 6,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose an alive player: either you or they are drunk until dusk." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose an alive player: either you or they are drunk until dusk." },
    reminders: [{ id: "sailor-drunk", label: "Drunk" }]
  },
  {
    id: "chambermaid",
    name: "Chambermaid",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Each night, choose 2 alive players (not yourself): you learn how many woke tonight due to their ability.",
    firstNightOrder: 45,
    otherNightOrder: 56,
    firstNightAction: { kind: "choose-two", allowSelf: false, allowDead: false, prompt: "Choose 2 players (not yourself): learn how many woke tonight due to their ability." },
    otherNightAction: { kind: "choose-two", allowSelf: false, allowDead: false, prompt: "Choose 2 players (not yourself): learn how many woke tonight due to their ability." },
    reminders: []
  },
  {
    id: "exorcist",
    name: "Exorcist",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Each night*, choose a player (different to last night): the Demon, if chosen, learns who you are then doesn't wake tonight.",
    firstNightOrder: 0,
    otherNightOrder: 18,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player (different to last night). If they are the Demon, they don't wake/kill tonight." },
    reminders: [{ id: "exorcist-chosen", label: "Chosen" }]
  },
  {
    id: "innkeeper",
    name: "Innkeeper",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Each night*, choose 2 players: they can't die tonight, but 1 is drunk until dusk.",
    firstNightOrder: 0,
    otherNightOrder: 14,
    otherNightAction: { kind: "choose-two", allowSelf: true, allowDead: false, prompt: "Choose 2 players: they are protected tonight, but 1 of them is drunk until dusk." },
    reminders: [
      { id: "innkeeper-protected", label: "Protected" },
      { id: "innkeeper-drunk", label: "Drunk" }
    ]
  },
  {
    id: "gambler",
    name: "Gambler",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Each night*, choose a player & guess their character: if you guess wrong, you die.",
    firstNightOrder: 0,
    otherNightOrder: 11,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: true, prompt: "Choose a player and guess their character. If wrong, you die." },
    reminders: []
  },
  {
    id: "gossip",
    name: "Gossip",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Each day, you may make a public statement. Tonight, if it was true, a player dies.",
    flavour: "If the Gossip's public statement was true, the Storyteller chooses a player to die that night.",
    firstNightOrder: 0,
    otherNightOrder: 36,
    otherNightAction: { kind: "info", prompt: "If the Gossip's statement today was true, a player dies tonight." },
    reminders: [{ id: "gossip-dead", label: "Dead" }],
    dayAbility: true
  },
  {
    id: "courtier",
    name: "Courtier",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Once per game, at night, choose a character: they are drunk for 3 nights & 3 days.",
    firstNightOrder: 9,
    otherNightOrder: 7,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: true, prompt: "Once per game: choose a character. That player is drunk for 3 nights & 3 days." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: true, prompt: "Once per game: choose a character. That player is drunk for 3 nights & 3 days." },
    reminders: [
      { id: "courtier-drunk-3", label: "Drunk 3" },
      { id: "courtier-drunk-2", label: "Drunk 2" },
      { id: "courtier-drunk-1", label: "Drunk 1" },
      { id: "courtier-no-ability", label: "No ability" }
    ]
  },
  {
    id: "professor",
    name: "Professor",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Once per game, at night*, choose a dead player: if they are a Townsfolk, they are resurrected.",
    firstNightOrder: 0,
    otherNightOrder: 48,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: true, prompt: "Once per game: choose a dead player. If they are a Townsfolk, they are resurrected." },
    reminders: [
      { id: "professor-alive", label: "Alive" },
      { id: "professor-no-ability", label: "No ability" }
    ]
  },
  {
    id: "minstrel",
    name: "Minstrel",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "When a Minion dies by execution, all other players (except Travellers) are drunk until dusk tomorrow.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "minstrel-drunk", label: "Drunk" }]
  },
  {
    id: "tea-lady",
    name: "Tea Lady",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "If both your alive neighbours are good, they can't die.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "tealady-cant-die", label: "Can't die" }]
  },
  {
    id: "pacifist",
    name: "Pacifist",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "Executed good players might not die.",
    flavour: "When a good player is executed, the Storyteller may decide they do not die.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  {
    id: "fool",
    name: "Fool",
    edition: "bad-moon-rising",
    type: "townsfolk",
    ability: "The first time you die, you don't.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "fool-no-ability", label: "No ability" }]
  },
  // ---------------------------- Outsiders ----------------------------
  {
    id: "tinker",
    name: "Tinker",
    edition: "bad-moon-rising",
    type: "outsider",
    ability: "You might die at any time.",
    flavour: "The Storyteller may cause the Tinker to die at any moment, day or night.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "tinker-dead", label: "Dead" }]
  },
  {
    id: "moonchild",
    name: "Moonchild",
    edition: "bad-moon-rising",
    type: "outsider",
    ability: "When you learn that you died, publicly choose 1 alive player: if good, they die tonight.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "moonchild-dead", label: "Dead" }]
  },
  {
    id: "goon",
    name: "Goon",
    edition: "bad-moon-rising",
    type: "outsider",
    ability: "Each night, the 1st player to choose you with their ability is drunk until dusk. You become their alignment.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [
      { id: "goon-drunk", label: "Drunk" },
      { id: "goon-good", label: "Good" },
      { id: "goon-evil", label: "Evil" }
    ]
  },
  {
    id: "lunatic",
    name: "Lunatic",
    edition: "bad-moon-rising",
    type: "outsider",
    ability: "You think you are a Demon, but you are not. The Demon knows who you are & who you chose at night.",
    flavour: "The Lunatic is woken as though they were the Demon and makes 'kills' that do nothing. The real Demon learns the Lunatic and their choices.",
    firstNightOrder: 8,
    otherNightOrder: 5,
    firstNightAction: { kind: "info", prompt: "You believe you are the Demon. (Receive bluff Demon info.)" },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player to 'kill' (you are the Lunatic; nothing happens)." },
    reminders: []
  },
  // ----------------------------- Minions -----------------------------
  {
    id: "godfather",
    name: "Godfather",
    edition: "bad-moon-rising",
    type: "minion",
    ability: "You start knowing which Outsiders are in play. If 1 died today, choose a player tonight: they die. [-1 or +1 Outsider]",
    firstNightOrder: 21,
    otherNightOrder: 37,
    firstNightAction: { kind: "info", prompt: "Learn which Outsiders are in play." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "If an Outsider died today, choose a player: they die." },
    setupModifier: true,
    reminders: [{ id: "godfather-dead", label: "Dead" }]
  },
  {
    id: "devils-advocate",
    name: "Devil's Advocate",
    edition: "bad-moon-rising",
    type: "minion",
    ability: "Each night, choose a living player (different to last night): if executed tomorrow, they don't die.",
    firstNightOrder: 16,
    otherNightOrder: 10,
    firstNightAction: { kind: "choose-one", allowSelf: true, allowDead: false, prompt: "Choose a living player (different to last night): if executed tomorrow, they survive." },
    otherNightAction: { kind: "choose-one", allowSelf: true, allowDead: false, prompt: "Choose a living player (different to last night): if executed tomorrow, they survive." },
    reminders: [{ id: "da-survives", label: "Survives execution" }]
  },
  {
    id: "assassin",
    name: "Assassin",
    edition: "bad-moon-rising",
    type: "minion",
    ability: "Once per game, at night*, choose a player: they die, even if for some reason they couldn't.",
    firstNightOrder: 0,
    otherNightOrder: 38,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Once per game: choose a player. They die, even if they normally couldn't." },
    reminders: [
      { id: "assassin-dead", label: "Dead" },
      { id: "assassin-no-ability", label: "No ability" }
    ]
  },
  {
    id: "mastermind",
    name: "Mastermind",
    edition: "bad-moon-rising",
    type: "minion",
    ability: "If the Demon dies by execution (ending the game), play for 1 more day. If a player is then executed, their team loses.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  // ------------------------------ Demons ------------------------------
  {
    id: "zombuul",
    name: "Zombuul",
    edition: "bad-moon-rising",
    type: "demon",
    ability: "Each night*, if no one died today, choose a player: they die. The 1st time you die, you live but register as dead.",
    firstNightOrder: 0,
    otherNightOrder: 25,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "If no one died today, choose a player: they die." },
    reminders: [
      { id: "zombuul-died", label: "Died" },
      { id: "zombuul-dead", label: "Dead" }
    ]
  },
  {
    id: "pukka",
    name: "Pukka",
    edition: "bad-moon-rising",
    type: "demon",
    ability: "Each night, choose a player: they are poisoned. The previously poisoned player dies then becomes healthy.",
    firstNightOrder: 22,
    otherNightOrder: 26,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: they are poisoned. The previously poisoned player dies." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: they are poisoned. The previously poisoned player dies." },
    reminders: [
      { id: "pukka-poisoned", label: "Poisoned" },
      { id: "pukka-dead", label: "Dead" }
    ]
  },
  {
    id: "shabaloth",
    name: "Shabaloth",
    edition: "bad-moon-rising",
    type: "demon",
    ability: "Each night*, choose 2 players: they die. A dead player you chose last night might be regurgitated.",
    firstNightOrder: 0,
    otherNightOrder: 27,
    otherNightAction: { kind: "choose-two", allowSelf: false, allowDead: false, prompt: "Choose 2 players: they die. A dead player chosen last night might be resurrected." },
    reminders: [
      { id: "shabaloth-dead", label: "Dead" },
      { id: "shabaloth-eaten", label: "Eaten" }
    ]
  },
  {
    id: "po",
    name: "Po",
    edition: "bad-moon-rising",
    type: "demon",
    ability: "Each night*, you may choose a player: they die. If your last choice was no one, choose 3 players tonight.",
    firstNightOrder: 0,
    otherNightOrder: 28,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "You may choose a player: they die. If you chose no one last night, choose 3 players tonight." },
    reminders: [
      { id: "po-dead", label: "Dead" },
      { id: "po-3-attacks", label: "3 attacks" }
    ]
  }
];

// src/data/characters/sectsAndViolets.ts
var SECTS_AND_VIOLETS = [
  // ---------------------------- Townsfolk ----------------------------
  {
    id: "clockmaker",
    name: "Clockmaker",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "You start knowing how many steps from the Demon to its nearest Minion.",
    firstNightOrder: 40,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "Learn how many steps (seats) from the Demon to its nearest Minion." },
    reminders: []
  },
  {
    id: "dreamer",
    name: "Dreamer",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each night, choose a player (not yourself or Travellers): you learn 1 good & 1 evil character, 1 of which is correct.",
    firstNightOrder: 41,
    otherNightOrder: 57,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: true, prompt: "Choose a player: learn 1 good and 1 evil character, one of which is theirs." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: true, prompt: "Choose a player: learn 1 good and 1 evil character, one of which is theirs." },
    reminders: []
  },
  {
    id: "snake-charmer",
    name: "Snake Charmer",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each night, choose an alive player: a chosen Demon swaps characters & alignments with you & is then poisoned.",
    firstNightOrder: 11,
    otherNightOrder: 12,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose an alive player. If they are the Demon, you swap roles and they are poisoned." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose an alive player. If they are the Demon, you swap roles and they are poisoned." },
    reminders: [{ id: "snake-poisoned", label: "Poisoned" }]
  },
  {
    id: "mathematician",
    name: "Mathematician",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each night, you learn how many players' abilities worked abnormally (since dawn) due to another character's ability.",
    firstNightOrder: 46,
    otherNightOrder: 58,
    firstNightAction: { kind: "info", prompt: "Learn how many players' abilities malfunctioned today due to another ability." },
    otherNightAction: { kind: "info", prompt: "Learn how many players' abilities malfunctioned today due to another ability." },
    reminders: []
  },
  {
    id: "flowergirl",
    name: "Flowergirl",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each night*, you learn if a Demon voted today.",
    firstNightOrder: 0,
    otherNightOrder: 52,
    otherNightAction: { kind: "info", prompt: "Learn whether a Demon voted today." },
    reminders: [{ id: "flowergirl-voted", label: "Demon voted" }]
  },
  {
    id: "town-crier",
    name: "Town Crier",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each night*, you learn if a Minion nominated today.",
    firstNightOrder: 0,
    otherNightOrder: 52,
    otherNightAction: { kind: "info", prompt: "Learn whether a Minion nominated today." },
    reminders: [{ id: "crier-nominated", label: "Minion nominated" }]
  },
  {
    id: "oracle",
    name: "Oracle",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each night*, you learn how many dead players are evil.",
    firstNightOrder: 0,
    otherNightOrder: 52,
    otherNightAction: { kind: "info", prompt: "Learn how many dead players are evil." },
    reminders: []
  },
  {
    id: "savant",
    name: "Savant",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Each day, you may visit the Storyteller to learn 2 things in private: 1 is true & 1 is false.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    dayAbility: true,
    reminders: []
  },
  {
    id: "seamstress",
    name: "Seamstress",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Once per game, at night, choose 2 players (not yourself): you learn if they are the same alignment.",
    firstNightOrder: 42,
    otherNightOrder: 59,
    firstNightAction: { kind: "choose-two", allowSelf: false, allowDead: true, prompt: "Once per game: choose 2 players (not yourself). Learn if they share alignment." },
    otherNightAction: { kind: "choose-two", allowSelf: false, allowDead: true, prompt: "Once per game: choose 2 players (not yourself). Learn if they share alignment." },
    reminders: [{ id: "seamstress-no-ability", label: "No ability" }]
  },
  {
    id: "philosopher",
    name: "Philosopher",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Once per game, at night, choose a good character: gain that ability. If this character is in play, they are drunk.",
    firstNightOrder: 7,
    otherNightOrder: 4,
    firstNightAction: { kind: "info", prompt: "Once per game: choose a good character and gain its ability (that character, if in play, becomes drunk)." },
    otherNightAction: { kind: "info", prompt: "Once per game: choose a good character and gain its ability (that character, if in play, becomes drunk)." },
    reminders: [
      { id: "philo-drunk", label: "Drunk" },
      { id: "philo-no-ability", label: "No ability" }
    ]
  },
  {
    id: "artist",
    name: "Artist",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "Once per game, during the day, privately ask the Storyteller any yes/no question.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    dayAbility: true,
    reminders: [{ id: "artist-no-ability", label: "No ability" }]
  },
  {
    id: "juggler",
    name: "Juggler",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "On your 1st day, publicly guess up to 5 players' characters. That night, you learn how many you got correct.",
    firstNightOrder: 0,
    otherNightOrder: 60,
    otherNightAction: { kind: "info", prompt: "Learn how many of your public guesses (made today) were correct." },
    reminders: [{ id: "juggler-correct", label: "Correct" }],
    dayAbility: true
  },
  {
    id: "sage",
    name: "Sage",
    edition: "sects-and-violets",
    type: "townsfolk",
    ability: "If the Demon kills you, you learn that it is 1 of 2 players.",
    firstNightOrder: 0,
    otherNightOrder: 49,
    otherNightAction: { kind: "info", prompt: "You were killed by the Demon: learn it is 1 of 2 players." },
    reminders: []
  },
  // ---------------------------- Outsiders ----------------------------
  {
    id: "mutant",
    name: "Mutant",
    edition: "sects-and-violets",
    type: "outsider",
    ability: "If you are \u201Cmad\u201D about being an Outsider, you might be executed.",
    flavour: "If the Mutant breaks madness by claiming/revealing they are an Outsider, the Storyteller may execute them.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  {
    id: "sweetheart",
    name: "Sweetheart",
    edition: "sects-and-violets",
    type: "outsider",
    ability: "When you die, 1 player is drunk from now on.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: [{ id: "sweetheart-drunk", label: "Drunk" }]
  },
  {
    id: "barber",
    name: "Barber",
    edition: "sects-and-violets",
    type: "outsider",
    ability: "If you die, the Demon may choose 2 players (not another Demon) to swap characters.",
    firstNightOrder: 0,
    otherNightOrder: 46,
    reminders: [{ id: "barber-haircuts", label: "Haircuts" }]
  },
  {
    id: "klutz",
    name: "Klutz",
    edition: "sects-and-violets",
    type: "outsider",
    ability: "When you learn that you died, publicly choose 1 alive player: if they are evil, your team loses.",
    firstNightOrder: 0,
    otherNightOrder: 0,
    reminders: []
  },
  // ----------------------------- Minions -----------------------------
  {
    id: "evil-twin",
    name: "Evil Twin",
    edition: "sects-and-violets",
    type: "minion",
    ability: "You & an opposing player know each other. If the good player is executed, evil wins. Good can't win if you both live.",
    firstNightOrder: 23,
    otherNightOrder: 0,
    firstNightAction: { kind: "info", prompt: "You and your opposing twin (a good player) learn each other." },
    reminders: [{ id: "eviltwin-twin", label: "Twin" }]
  },
  {
    id: "witch",
    name: "Witch",
    edition: "sects-and-violets",
    type: "minion",
    ability: "Each night, choose a player: if they nominate tomorrow, they die. If just 3 players live, you lose this ability.",
    firstNightOrder: 19,
    otherNightOrder: 15,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: if they nominate tomorrow, they die." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: if they nominate tomorrow, they die." },
    reminders: [{ id: "witch-cursed", label: "Cursed" }]
  },
  {
    id: "cerenovus",
    name: "Cerenovus",
    edition: "sects-and-violets",
    type: "minion",
    ability: "Each night, choose a player & a good character: they are \u201Cmad\u201D they are this character tomorrow, or might be executed.",
    firstNightOrder: 20,
    otherNightOrder: 17,
    firstNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player and a good character: they are 'mad' that they are that character tomorrow." },
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player and a good character: they are 'mad' that they are that character tomorrow." },
    reminders: [{ id: "cerenovus-mad", label: "Mad" }]
  },
  {
    id: "pit-hag",
    name: "Pit-Hag",
    edition: "sects-and-violets",
    type: "minion",
    ability: "Each night*, choose a player & a character they become (if not in play). If a Demon is made, deaths tonight are arbitrary.",
    firstNightOrder: 0,
    otherNightOrder: 20,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player and a character they become (if not already in play)." },
    reminders: []
  },
  // ------------------------------ Demons ------------------------------
  {
    id: "fang-gu",
    name: "Fang Gu",
    edition: "sects-and-violets",
    type: "demon",
    ability: "Each night*, choose a player: they die. The 1st Outsider this kills becomes an evil Fang Gu & you die instead. [+1 Outsider]",
    firstNightOrder: 0,
    otherNightOrder: 29,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: they die. (The first Outsider killed becomes an evil Fang Gu instead.)" },
    setupModifier: true,
    reminders: [
      { id: "fanggu-dead", label: "Dead" },
      { id: "fanggu-2nd", label: "Once" }
    ]
  },
  {
    id: "vigormortis",
    name: "Vigormortis",
    edition: "sects-and-violets",
    type: "demon",
    ability: "Each night*, choose a player: they die. Minions you kill keep their ability & poison 1 Townsfolk neighbour. [-1 Outsider]",
    firstNightOrder: 0,
    otherNightOrder: 30,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: they die. Killed Minions keep their ability and poison a Townsfolk neighbour." },
    setupModifier: true,
    reminders: [
      { id: "vigor-dead", label: "Dead" },
      { id: "vigor-poisoned", label: "Poisoned" }
    ]
  },
  {
    id: "no-dashii",
    name: "No Dashii",
    edition: "sects-and-violets",
    type: "demon",
    ability: "Each night*, choose a player: they die. Your 2 Townsfolk neighbours are poisoned.",
    firstNightOrder: 0,
    otherNightOrder: 31,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: they die. (Your 2 nearest Townsfolk neighbours are poisoned.)" },
    reminders: [
      { id: "nodashii-dead", label: "Dead" },
      { id: "nodashii-poisoned", label: "Poisoned" }
    ]
  },
  {
    id: "vortox",
    name: "Vortox",
    edition: "sects-and-violets",
    type: "demon",
    ability: "Each night*, choose a player: they die. Townsfolk abilities yield false info. Each day, if no one is executed, evil wins.",
    firstNightOrder: 0,
    otherNightOrder: 32,
    otherNightAction: { kind: "choose-one", allowSelf: false, allowDead: false, prompt: "Choose a player: they die. (All Townsfolk info is false; if no execution today, evil wins.)" },
    reminders: [{ id: "vortox-dead", label: "Dead" }]
  }
];

// src/data/characters/index.ts
var ALL_CHARACTERS = [
  ...TROUBLE_BREWING,
  ...BAD_MOON_RISING,
  ...SECTS_AND_VIOLETS
];
var CHARACTERS_BY_EDITION = {
  "trouble-brewing": TROUBLE_BREWING,
  "bad-moon-rising": BAD_MOON_RISING,
  "sects-and-violets": SECTS_AND_VIOLETS
};
var BY_ID = /* @__PURE__ */ new Map();
for (const c of ALL_CHARACTERS) {
  if (BY_ID.has(c.id)) {
    throw new Error(`Duplicate character id: ${c.id}`);
  }
  BY_ID.set(c.id, c);
}
function getCharacter(id) {
  const c = BY_ID.get(id);
  if (!c) throw new Error(`Unknown character id: ${id}`);
  return c;
}
function findCharacter(id) {
  return BY_ID.get(id);
}
function charactersOfType(edition, type) {
  return CHARACTERS_BY_EDITION[edition].filter((c) => c.type === type);
}

// src/rng.ts
var Rng = class {
  constructor(seed) {
    const s = seed ?? Date.now() ^ Math.floor(Math.random() * 4294967295);
    this.state = s >>> 0;
  }
  /** Float in [0, 1). */
  next() {
    this.state |= 0;
    this.state = this.state + 1831565813 | 0;
    let t = Math.imul(this.state ^ this.state >>> 15, 1 | this.state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  /** Integer in [0, maxExclusive). */
  int(maxExclusive) {
    return Math.floor(this.next() * maxExclusive);
  }
  /** Pick one element of an array (undefined if empty). */
  pick(arr) {
    if (arr.length === 0) return void 0;
    return arr[this.int(arr.length)];
  }
  /** Return a new array with `n` distinct elements sampled from `arr`. */
  sample(arr, n) {
    return this.shuffle(arr).slice(0, n);
  }
  /** Return a shuffled copy (Fisher–Yates) without mutating the input. */
  shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = this.int(i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  /** True with the given probability (default 0.5). */
  chance(p = 0.5) {
    return this.next() < p;
  }
};

// src/types.ts
var ALIGNMENT_OF_TYPE = {
  townsfolk: "good",
  outsider: "good",
  minion: "evil",
  demon: "evil",
  // Travellers are assigned an alignment at setup; default placeholder is good.
  traveller: "good",
  fabled: "good"
};

// src/data/setupCounts.ts
var SETUP_COUNTS = {
  5: { townsfolk: 3, outsiders: 0, minions: 1, demons: 1 },
  6: { townsfolk: 3, outsiders: 1, minions: 1, demons: 1 },
  7: { townsfolk: 5, outsiders: 0, minions: 1, demons: 1 },
  8: { townsfolk: 5, outsiders: 1, minions: 1, demons: 1 },
  9: { townsfolk: 5, outsiders: 2, minions: 1, demons: 1 },
  10: { townsfolk: 7, outsiders: 0, minions: 2, demons: 1 },
  11: { townsfolk: 7, outsiders: 1, minions: 2, demons: 1 },
  12: { townsfolk: 7, outsiders: 2, minions: 2, demons: 1 },
  13: { townsfolk: 9, outsiders: 0, minions: 3, demons: 1 },
  14: { townsfolk: 9, outsiders: 1, minions: 3, demons: 1 },
  15: { townsfolk: 9, outsiders: 2, minions: 3, demons: 1 }
};
var MIN_PLAYERS = 5;
var MAX_PLAYERS = 15;
function countsForPlayers(n) {
  if (SETUP_COUNTS[n]) return { ...SETUP_COUNTS[n] };
  if (n < MIN_PLAYERS) {
    throw new Error(`Blood on the Clocktower needs at least ${MIN_PLAYERS} players (got ${n}).`);
  }
  const base = SETUP_COUNTS[15];
  const extra = n - 15;
  return {
    townsfolk: base.townsfolk + extra,
    outsiders: base.outsiders,
    minions: base.minions,
    demons: base.demons
  };
}

// src/engine/setup.ts
function setupGame(config, rng) {
  const names = config.playerNames;
  if (names.length < MIN_PLAYERS) {
    throw new Error(`Need at least ${MIN_PLAYERS} players (got ${names.length}).`);
  }
  const assignment = config.fixedAssignment ? validateFixedAssignment(config, config.fixedAssignment) : drawCharacters(config, rng);
  const seatChars = config.fixedAssignment ? assignment : rng.shuffle(assignment);
  const players = names.map((name, seat) => {
    const characterId = seatChars[seat];
    const def = getCharacter(characterId);
    return buildPlayer(config, name, seat, def, rng);
  });
  const state = {
    config,
    edition: config.edition,
    phase: "setup",
    day: 0,
    isFirstNight: true,
    players,
    nightQueue: [],
    nightCursor: 0,
    pendingDeaths: [],
    nominations: [],
    onBlockPlayerId: null,
    onBlockVotes: 0,
    executionThisDay: null,
    nominatorsToday: [],
    nomineesToday: [],
    mastermindGraceDay: false,
    log: [],
    decisions: [],
    result: null
  };
  return state;
}
function buildPlayer(config, name, seat, def, rng) {
  const player = {
    id: `p${seat}`,
    name,
    seat,
    characterId: def.id,
    believedCharacterId: def.id,
    alignment: ALIGNMENT_OF_TYPE[def.type],
    alive: true,
    ghostVoteAvailable: false,
    statuses: []
  };
  if (def.id === "drunk") {
    const pool = charactersOfType(config.edition, "townsfolk");
    const believed = rng.pick(pool) ?? pool[0];
    player.believedCharacterId = believed.id;
    player.statuses.push({ type: "is-the-drunk", source: "drunk", reminderId: "drunk-is-the-drunk" });
  }
  if (def.id === "lunatic") {
    const demons = charactersOfType(config.edition, "demon");
    const believed = rng.pick(demons) ?? demons[0];
    player.believedCharacterId = believed.id;
    player.statuses.push({ type: "no-ability", source: "lunatic" });
  }
  return player;
}
function drawCharacters(config, rng) {
  const edition = config.edition;
  const counts = countsForPlayers(config.playerNames.length);
  const demonsPool = charactersOfType(edition, "demon");
  const minionsPool = charactersOfType(edition, "minion");
  const outsidersPool = charactersOfType(edition, "outsider");
  const townsfolkPool = charactersOfType(edition, "townsfolk");
  const demon = rng.pick(demonsPool);
  const minions = rng.sample(minionsPool, counts.minions);
  const modified = { ...counts };
  for (const m of [demon, ...minions]) {
    applySetupModifier(m, modified, rng);
  }
  clampCounts(modified, outsidersPool.length, townsfolkPool.length);
  const outsiders = rng.sample(outsidersPool, modified.outsiders);
  const townsfolk = rng.sample(townsfolkPool, modified.townsfolk);
  return [demon, ...minions, ...outsiders, ...townsfolk].map((c) => c.id);
}
function applySetupModifier(def, counts, rng) {
  switch (def.id) {
    case "baron":
      counts.outsiders += 2;
      counts.townsfolk -= 2;
      break;
    case "godfather":
      if (rng.chance(0.5)) {
        counts.outsiders += 1;
        counts.townsfolk -= 1;
      } else {
        counts.outsiders -= 1;
        counts.townsfolk += 1;
      }
      break;
    case "fang-gu":
      counts.outsiders += 1;
      counts.townsfolk -= 1;
      break;
    case "vigormortis":
      counts.outsiders -= 1;
      counts.townsfolk += 1;
      break;
    default:
      break;
  }
}
function clampCounts(counts, maxOutsiders, maxTownsfolk) {
  if (counts.outsiders < 0) {
    counts.townsfolk += counts.outsiders;
    counts.outsiders = 0;
  }
  if (counts.outsiders > maxOutsiders) {
    counts.townsfolk += counts.outsiders - maxOutsiders;
    counts.outsiders = maxOutsiders;
  }
  if (counts.townsfolk < 0) counts.townsfolk = 0;
  if (counts.townsfolk > maxTownsfolk) counts.townsfolk = maxTownsfolk;
}
function validateFixedAssignment(config, assignment) {
  if (assignment.length !== config.playerNames.length) {
    throw new Error(
      `fixedAssignment length (${assignment.length}) must equal player count (${config.playerNames.length}).`
    );
  }
  const valid = new Set(CHARACTERS_BY_EDITION[config.edition].map((c) => c.id));
  for (const id of assignment) {
    if (!valid.has(id)) {
      throw new Error(`Character "${id}" is not part of edition "${config.edition}".`);
    }
  }
  return assignment;
}

// src/engine/status.ts
function addStatus(player, status) {
  player.statuses.push(status);
}
function removeStatusesFromSource(player, source) {
  player.statuses = player.statuses.filter((s) => s.source !== source);
}
function hasStatus(player, type) {
  return player.statuses.some((s) => s.type === type);
}
function isPoisoned(player) {
  return hasStatus(player, "poisoned");
}
function isDrunk(player) {
  return hasStatus(player, "drunk") || hasStatus(player, "is-the-drunk");
}
function isDroisoned(player) {
  return isPoisoned(player) || isDrunk(player) || hasStatus(player, "no-ability");
}
function abilityWorks(player) {
  return player.alive && !isDroisoned(player);
}
function resolveRegistration(state, player, rng, opts = {}) {
  const def = getCharacter(player.characterId);
  const trueType = def.type;
  const trueAlignment = player.alignment;
  if (player.characterId === "recluse") {
    const beEvil = opts.biasEvil ?? rng.chance(0.5);
    if (beEvil) {
      const t = rng.chance(0.5) ? "minion" : "demon";
      return { alignment: "evil", type: t, misregistered: true };
    }
    return { alignment: "good", type: "outsider", misregistered: false };
  }
  if (player.characterId === "spy") {
    const beGood = opts.biasEvil === void 0 ? rng.chance(0.5) : !opts.biasEvil;
    if (beGood) {
      const t = rng.chance(0.5) ? "townsfolk" : "outsider";
      return { alignment: "good", type: t, misregistered: true };
    }
    return { alignment: "evil", type: "minion", misregistered: false };
  }
  return { alignment: trueAlignment, type: trueType, misregistered: false };
}
function registersAsDemon(state, player, rng) {
  if (hasStatus(player, "red-herring")) return true;
  const def = getCharacter(player.characterId);
  if (def.type === "demon") return true;
  if (player.characterId === "recluse") {
    return resolveRegistration(state, player, rng, { biasEvil: true }).type === "demon";
  }
  return false;
}
function registersAsEvil(state, player, rng) {
  return resolveRegistration(state, player, rng).alignment === "evil";
}

// src/engine/util.ts
function getPlayer(state, id) {
  const p = state.players.find((pl) => pl.id === id);
  if (!p) throw new Error(`Unknown player id: ${id}`);
  return p;
}
function seatingOrder(state) {
  return [...state.players].sort((a, b) => a.seat - b.seat);
}
function aliveCount(state, includeTravellers = true) {
  return state.players.filter((p) => p.alive && (includeTravellers || !p.isTraveller)).length;
}
function aliveNeighbours(state, player) {
  const ring = seatingOrder(state);
  const n = ring.length;
  const idx = ring.findIndex((p) => p.id === player.id);
  if (idx < 0) return [];
  const findSide = (dir) => {
    for (let step = 1; step < n; step++) {
      const p = ring[(idx + dir * step + n * step) % n];
      if (p.id !== player.id && p.alive) return p;
    }
    return void 0;
  };
  const left = findSide(-1);
  const right = findSide(1);
  const out = [];
  if (left) out.push(left);
  if (right && (!left || right.id !== left.id)) out.push(right);
  return out;
}
function seatNeighbours(state, player) {
  const ring = seatingOrder(state);
  const n = ring.length;
  const idx = ring.findIndex((p) => p.id === player.id);
  if (idx < 0 || n < 2) return [];
  return [ring[(idx - 1 + n) % n], ring[(idx + 1) % n]];
}
function seatDistance(state, a, b) {
  const ring = seatingOrder(state);
  const n = ring.length;
  const ia = ring.findIndex((p) => p.id === a.id);
  const ib = ring.findIndex((p) => p.id === b.id);
  if (ia < 0 || ib < 0) return -1;
  const d = Math.abs(ia - ib);
  return Math.min(d, n - d);
}

// src/engine/log.ts
var decisionCounter = 0;
function pushEvent(state, type, message, opts = {}) {
  const event = {
    day: state.day,
    phase: state.phase,
    type,
    message,
    publicKnowledge: opts.publicKnowledge ?? true,
    data: opts.data
  };
  state.log.push(event);
}
function pushDecision(state, kind, description, chosen, options) {
  const decision = {
    id: `d${decisionCounter++}`,
    kind,
    description,
    chosen,
    options
  };
  state.decisions.push(decision);
  return decision;
}

// src/engine/deaths.ts
function killPlayer(state, rng, player, source, opts = {}) {
  if (!player.alive) return;
  player.alive = false;
  player.ghostVoteAvailable = true;
  if (state.phase === "night" && !state.pendingDeaths.includes(player.id)) {
    state.pendingDeaths.push(player.id);
  }
  const def = getCharacter(player.characterId);
  pushEvent(state, "death", `${player.name} (${def.name}) died.`, {
    publicKnowledge: false,
    data: { playerId: player.id, cause: source.cause }
  });
  if (def.type === "demon" && !opts.skipDemonDeath) {
    handleDemonDeath(state, rng, player);
  }
  if (source.cause === "demon") {
    handleGrandmotherLink(state, rng, player);
  }
}
function resolveNightKill(state, rng, targetId, source) {
  let target = getPlayer(state, targetId);
  if (!target.alive) return false;
  if (source.cause === "demon" && target.characterId === "mayor" && abilityWorks(target)) {
    const candidates = state.players.filter(
      (p) => p.alive && p.id !== target.id && getCharacter(p.characterId).type !== "demon"
    );
    if (candidates.length > 0 && rng.chance(0.5)) {
      const redirected = rng.pick(candidates);
      pushDecision(
        state,
        "mayor-bounce",
        `Mayor attacked: redirected the death to ${redirected.name}.`,
        redirected.id,
        candidates.map((c) => c.id)
      );
      target = redirected;
    }
  }
  if (source.cause === "demon" && demonKillBlocked(state, target)) {
    pushEvent(state, "protected", `${target.name} was protected from the Demon.`, {
      publicKnowledge: false
    });
    return false;
  }
  if (genericDeathBlocked(state, target)) return false;
  killPlayer(state, rng, target, source);
  return true;
}
function resolveExecutionDeath(state, rng, targetId) {
  const target = getPlayer(state, targetId);
  if (!target.alive) return false;
  if (hasStatus(target, "protected") && target.statuses.some((s) => s.source === "devils-advocate")) {
    pushEvent(state, "protected", `${target.name} survived execution (Devil's Advocate).`, {
      publicKnowledge: false
    });
    return false;
  }
  if (target.alignment === "good" && pacifistInPlay(state) && rng.chance(0.5)) {
    pushDecision(state, "pacifist", `${target.name} (good) survived execution via Pacifist.`, true);
    pushEvent(state, "protected", `${target.name} survived execution (Pacifist).`, {
      publicKnowledge: false
    });
    return false;
  }
  if (genericDeathBlocked(state, target)) return false;
  killPlayer(state, rng, target, { cause: "execution", characterId: target.characterId });
  return true;
}
function demonKillBlocked(state, target) {
  if (hasStatus(target, "protected")) return true;
  if (hasStatus(target, "safe-from-demon")) return true;
  if (target.characterId === "soldier" && abilityWorks(target)) return true;
  if (protectedByTeaLady(state, target)) return true;
  return false;
}
function genericDeathBlocked(state, target) {
  if (target.characterId === "sailor" && abilityWorks(target)) return true;
  if (protectedByTeaLady(state, target)) return true;
  if (target.characterId === "fool" && abilityWorks(target) && !hasStatus(target, "no-ability")) {
    addStatus(target, { type: "no-ability", source: "fool", reminderId: "fool-no-ability" });
    pushEvent(state, "protected", `${target.name} cheated death (Fool).`, { publicKnowledge: false });
    return true;
  }
  return false;
}
function protectedByTeaLady(state, target) {
  for (const tl of state.players) {
    if (tl.characterId !== "tea-lady" || !abilityWorks(tl)) continue;
    const neigh = aliveNeighbours(state, tl);
    if (neigh.length === 2 && neigh.every((n) => n.alignment === "good")) {
      if (neigh.some((n) => n.id === target.id)) return true;
    }
  }
  return false;
}
function pacifistInPlay(state) {
  return state.players.some((p) => p.characterId === "pacifist" && abilityWorks(p));
}
function handleDemonDeath(state, rng, demon) {
  if (aliveCount(state, false) < 5) return;
  const sw = state.players.find(
    (p) => p.characterId === "scarlet-woman" && p.alive && abilityWorks(p)
  );
  if (!sw) return;
  const demonDef = getCharacter(demon.characterId);
  sw.characterId = demon.characterId;
  sw.believedCharacterId = demon.characterId;
  sw.alignment = "evil";
  addStatus(sw, { type: "custom", source: "scarlet-woman", reminderId: "sw-is-the-demon" });
  pushDecision(state, "scarlet-woman", `${sw.name} became the ${demonDef.name}.`, sw.id);
  pushEvent(state, "transform", `The Scarlet Woman became the ${demonDef.name}.`, {
    publicKnowledge: false,
    data: { playerId: sw.id }
  });
}
function handleGrandmotherLink(state, rng, victim) {
  for (const gm of state.players) {
    if (gm.characterId !== "grandmother" || !gm.alive || !abilityWorks(gm)) continue;
    const link = gm.statuses.find((s) => s.source === "grandmother" && s.data?.grandchildId);
    if (link && link.data?.grandchildId === victim.id) {
      pushEvent(state, "death", `${gm.name} (Grandmother) died of grief.`, {
        publicKnowledge: false
      });
      killPlayer(state, rng, gm, { cause: "linked", characterId: "grandmother" });
    }
  }
}
function findDemon(state) {
  return seatingOrder(state).find((p) => getCharacter(p.characterId).type === "demon" && p.alive);
}

// src/engine/abilities/helpers.ts
function randomCharacterOfType(edition, type, rng) {
  const pool = charactersOfType(edition, type);
  return (rng.pick(pool) ?? pool[0]).id;
}
function charName(id) {
  return getCharacter(id).name;
}
function infoPair(state, rng, realPlayer, excludeIds) {
  const decoys = state.players.filter(
    (p) => p.id !== realPlayer.id && !excludeIds.includes(p.id)
  );
  const decoy = rng.pick(decoys);
  const pair = decoy ? [realPlayer, decoy] : [realPlayer];
  return rng.shuffle(pair);
}
function randomPair(state, rng, excludeIds) {
  const candidates = state.players.filter((p) => !excludeIds.includes(p.id));
  return rng.sample(candidates, Math.min(2, candidates.length));
}
function playerNames(players) {
  return players.map((p) => p.name).join(" or ");
}

// src/engine/abilities/troubleBrewing.ts
var info = (text, data) => ({ info: text, data });
function startKnowing(ctx, targetType) {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    if (targetType === "outsider" && rng.chance(0.4)) {
      return info("You learn that there are no Outsiders in play.", { fabricated: true });
    }
    const charId = randomCharacterOfType(state.edition, targetType, rng);
    const pair2 = randomPair(state, rng, [player.id]);
    return info(`One of ${playerNames(pair2)} is the ${charName(charId)}.`, {
      fabricated: true,
      characterId: charId,
      playerIds: pair2.map((p) => p.id)
    });
  }
  const candidates = state.players.filter(
    (p) => p.id !== player.id && getCharacter(p.characterId).type === targetType
  );
  if (candidates.length === 0) {
    if (targetType === "outsider") {
      return info("You learn that there are no Outsiders in play.", { count: 0 });
    }
    const charId = randomCharacterOfType(state.edition, targetType, rng);
    const pair2 = randomPair(state, rng, [player.id]);
    return info(`One of ${playerNames(pair2)} is the ${charName(charId)}.`, { characterId: charId });
  }
  const real = rng.pick(candidates);
  const pair = infoPair(state, rng, real, [player.id]);
  return info(`One of ${playerNames(pair)} is the ${charName(real.characterId)}.`, {
    characterId: real.characterId,
    playerIds: pair.map((p) => p.id)
  });
}
function chefCount(ctx) {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    const fake = rng.int(3);
    return info(`You sense ${fake} pair(s) of evil players.`, { fabricated: true, count: fake });
  }
  const ring = seatingOrder(state);
  const evil = ring.map((p) => registersAsEvil(state, p, rng));
  let pairs = 0;
  for (let i = 0; i < ring.length; i++) {
    if (evil[i] && evil[(i + 1) % ring.length]) pairs++;
  }
  return info(`You sense ${pairs} pair(s) of evil players sitting together.`, { count: pairs });
}
function empathCount(ctx) {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    const fake = rng.int(3);
    return info(`You feel ${fake} of your living neighbours are evil.`, { fabricated: true, count: fake });
  }
  const neigh = aliveNeighbours(state, player);
  const count = neigh.filter((n) => registersAsEvil(state, n, rng)).length;
  return info(`You feel ${count} of your living neighbours are evil.`, { count });
}
function ensureRedHerring(ctx) {
  const { state, rng } = ctx;
  if (state.players.some((p) => hasStatus(p, "red-herring"))) return;
  const goodPlayers = state.players.filter((p) => p.alignment === "good");
  const herring = rng.pick(goodPlayers);
  if (herring) {
    addStatus(herring, { type: "red-herring", source: "fortune-teller", reminderId: "ft-red-herring" });
    pushDecision(state, "red-herring", `${herring.name} is the Fortune Teller's Red Herring.`, herring.id);
  }
}
function fortuneTeller(ctx) {
  const { state, rng, player, targets } = ctx;
  ensureRedHerring(ctx);
  if (!abilityWorks(player)) {
    const fake = rng.chance(0.5);
    return info(fake ? "Yes \u2014 one of those players registers as the Demon." : "No \u2014 neither registers as the Demon.", {
      fabricated: true,
      demon: fake
    });
  }
  const yes = targets.some((t) => registersAsDemon(state, t, rng));
  return info(
    yes ? "Yes \u2014 one of those players registers as the Demon." : "No \u2014 neither registers as the Demon.",
    { demon: yes, targetIds: targets.map((t) => t.id) }
  );
}
function undertaker(ctx) {
  const { state, rng, player } = ctx;
  const execId = state.executionThisDay;
  if (!execId) return {};
  const exec = state.players.find((p) => p.id === execId);
  if (!exec) return {};
  if (!abilityWorks(player)) {
    const fake = randomCharacterOfType(state.edition, "townsfolk", rng);
    return info(`The executed player was the ${charName(fake)}.`, { fabricated: true, characterId: fake });
  }
  return info(`The executed player was the ${charName(exec.characterId)}.`, {
    characterId: exec.characterId
  });
}
function monk(ctx) {
  const { player, targets } = ctx;
  if (abilityWorks(player) && targets[0]) {
    addStatus(targets[0], { type: "protected", source: "monk", reminderId: "monk-protected" });
  }
  return {};
}
function ravenkeeper(ctx) {
  const { state, rng, player, targets } = ctx;
  const target = targets[0];
  if (!target) return {};
  if (isDroisoned(player)) {
    const fake = randomCharacterOfType(state.edition, "townsfolk", rng);
    return info(`${target.name} is the ${charName(fake)}.`, { fabricated: true, characterId: fake });
  }
  return info(`${target.name} is the ${charName(target.characterId)}.`, {
    characterId: target.characterId
  });
}
function butler(ctx) {
  const { player, targets } = ctx;
  player.statuses = player.statuses.filter((s) => s.source !== "butler");
  if (targets[0]) {
    addStatus(player, {
      type: "master",
      source: "butler",
      reminderId: "butler-master",
      data: { masterId: targets[0].id }
    });
  }
  return {};
}
function poisoner(ctx) {
  const { player, targets } = ctx;
  if (abilityWorks(player) && targets[0]) {
    addStatus(targets[0], { type: "poisoned", source: "poisoner", reminderId: "poisoner-poisoned" });
  }
  return {};
}
function spy(ctx) {
  const { state } = ctx;
  const grimoire = state.players.map((p) => ({
    seat: p.seat,
    name: p.name,
    characterId: p.characterId,
    character: charName(p.characterId),
    alignment: p.alignment,
    alive: p.alive,
    statuses: p.statuses.map((s) => s.type)
  }));
  return info("You see the Grimoire \u2014 every player's true character and status.", { grimoire });
}
function imp(ctx) {
  const { state, rng, player, targets } = ctx;
  const target = targets[0];
  if (!target) return {};
  if (!abilityWorks(player)) return {};
  if (target.id === player.id) {
    killPlayer(state, rng, player, { cause: "demon", characterId: "imp" }, { skipDemonDeath: true });
    starPass(ctx);
  } else {
    resolveNightKill(state, rng, target.id, { cause: "demon", characterId: "imp" });
  }
  return {};
}
function starPass(ctx) {
  const { state, rng } = ctx;
  const aliveMinions = state.players.filter(
    (p) => p.alive && getCharacter(p.characterId).type === "minion"
  );
  if (aliveMinions.length === 0) return;
  const sw = aliveMinions.find((m) => m.characterId === "scarlet-woman");
  const inheritor = sw && aliveCount(state, false) >= 5 ? sw : rng.pick(aliveMinions);
  inheritor.characterId = "imp";
  inheritor.believedCharacterId = "imp";
  inheritor.alignment = "evil";
  pushDecision(state, "star-pass", `${inheritor.name} became the new Imp.`, inheritor.id, aliveMinions.map((m) => m.id));
  pushEvent(state, "transform", `The Imp passed to ${inheritor.name}.`, {
    publicKnowledge: false,
    data: { playerId: inheritor.id }
  });
}
var TROUBLE_BREWING_ABILITIES = [
  { characterId: "washerwoman", firstNight: { resolve: (c) => startKnowing(c, "townsfolk") } },
  { characterId: "librarian", firstNight: { resolve: (c) => startKnowing(c, "outsider") } },
  { characterId: "investigator", firstNight: { resolve: (c) => startKnowing(c, "minion") } },
  { characterId: "chef", firstNight: { resolve: chefCount } },
  { characterId: "empath", firstNight: { resolve: empathCount }, otherNight: { resolve: empathCount } },
  { characterId: "fortune-teller", firstNight: { resolve: fortuneTeller }, otherNight: { resolve: fortuneTeller } },
  {
    characterId: "undertaker",
    otherNight: {
      precondition: (c) => c.state.executionThisDay != null,
      resolve: undertaker
    }
  },
  { characterId: "monk", otherNight: { resolve: monk } },
  {
    characterId: "ravenkeeper",
    otherNight: {
      precondition: (c) => !c.player.alive && c.state.pendingDeaths.includes(c.player.id),
      resolve: ravenkeeper
    }
  },
  { characterId: "butler", firstNight: { resolve: butler }, otherNight: { resolve: butler } },
  { characterId: "poisoner", firstNight: { resolve: poisoner }, otherNight: { resolve: poisoner } },
  { characterId: "spy", firstNight: { resolve: spy }, otherNight: { resolve: spy } },
  { characterId: "imp", otherNight: { resolve: imp } }
];

// src/engine/abilities/badMoonRising.ts
var info2 = (text, data) => ({ info: text, data });
function grandmother(ctx) {
  const { state, rng, player } = ctx;
  const goods = state.players.filter((p) => p.id !== player.id && p.alignment === "good");
  const child = rng.pick(goods);
  if (!child) return info2("You have no grandchild.");
  removeStatusesFromSource(player, "grandmother");
  addStatus(player, {
    type: "custom",
    source: "grandmother",
    reminderId: "gm-grandchild",
    data: { grandchildId: child.id }
  });
  if (!abilityWorks(player)) {
    const other = rng.pick(goods.filter((g) => g.id !== child.id)) ?? child;
    const fake = randomCharacterOfType(state.edition, "townsfolk", rng);
    return info2(`Your grandchild is ${other.name}, the ${charName(fake)}.`, { fabricated: true });
  }
  return info2(`Your grandchild is ${child.name}, the ${charName(child.characterId)}.`, {
    playerId: child.id,
    characterId: child.characterId
  });
}
function sailor(ctx) {
  const { rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  const victim = rng.chance(0.5) ? player : targets[0];
  addStatus(victim, { type: "drunk", source: "sailor", reminderId: "sailor-drunk" });
  return {};
}
function chambermaid(ctx) {
  const { rng, player, targets, isFirstNight } = ctx;
  if (!abilityWorks(player)) {
    return info2(`${rng.int(3)} of them woke tonight.`, { fabricated: true });
  }
  const count = targets.filter((t) => {
    const def = getCharacter(t.believedCharacterId);
    const order = isFirstNight ? def.firstNightOrder : def.otherNightOrder;
    return order > 0 && abilityWorks(t);
  }).length;
  return info2(`${count} of those players woke tonight due to their ability.`, { count });
}
function innkeeper(ctx) {
  const { rng, player, targets } = ctx;
  if (!abilityWorks(player)) return {};
  for (const t of targets) {
    addStatus(t, { type: "protected", source: "innkeeper", reminderId: "innkeeper-protected" });
  }
  const drunkOne = rng.pick(targets);
  if (drunkOne) addStatus(drunkOne, { type: "drunk", source: "innkeeper", reminderId: "innkeeper-drunk" });
  return {};
}
function exorcist(ctx) {
  const { player, targets } = ctx;
  const target = targets[0];
  if (!target || !abilityWorks(player)) return {};
  if (getCharacter(target.characterId).type === "demon") {
    addStatus(target, { type: "no-ability", source: "exorcist" });
    return info2(`You chose the Demon \u2014 it will not kill tonight.`, { demon: true });
  }
  return {};
}
function professor(ctx) {
  const { state, player, targets } = ctx;
  const target = targets[0];
  if (!target || !abilityWorks(player)) return {};
  addStatus(player, { type: "no-ability", source: "professor", reminderId: "professor-no-ability" });
  if (!target.alive && getCharacter(target.characterId).type === "townsfolk") {
    target.alive = true;
    target.ghostVoteAvailable = false;
    pushEvent(state, "resurrect", `${target.name} was resurrected by the Professor.`, {
      publicKnowledge: true,
      data: { playerId: target.id }
    });
    return info2(`${target.name} (a Townsfolk) has been resurrected!`, { resurrected: target.id });
  }
  return info2(`${target.name} was not a living-eligible Townsfolk; nothing happened.`);
}
function courtier(ctx) {
  const { player, targets } = ctx;
  if (hasStatus(player, "no-ability")) return {};
  const target = targets[0];
  if (target && abilityWorks(player)) {
    addStatus(target, {
      type: "drunk",
      source: "courtier",
      reminderId: "courtier-drunk-3",
      data: { nights: 3 }
    });
  }
  addStatus(player, { type: "no-ability", source: "courtier", reminderId: "courtier-no-ability" });
  return {};
}
function devilsAdvocate(ctx) {
  const { player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  addStatus(targets[0], { type: "protected", source: "devils-advocate", reminderId: "da-survives" });
  return {};
}
function godfatherInfo(ctx) {
  const { state, rng, player } = ctx;
  const outsiders = state.players.filter((p) => getCharacter(p.characterId).type === "outsider").map((p) => charName(p.characterId));
  if (!abilityWorks(player)) {
    const fake = [randomCharacterOfType(state.edition, "outsider", rng)].map(charName);
    return info2(`Outsiders in play: ${fake.join(", ") || "none"}.`, { fabricated: true });
  }
  return info2(`Outsiders in play: ${outsiders.join(", ") || "none"}.`, { outsiders });
}
function godfatherKill(ctx) {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  const outsiderDiedToday = state.log.some(
    (e) => e.type === "death" && e.day === state.day && e.data?.outsider === true
  );
  if (outsiderDiedToday || state.executionThisDay) {
    resolveNightKill(state, rng, targets[0].id, { cause: "minion", characterId: "godfather" });
  }
  return {};
}
function assassin(ctx) {
  const { state, rng, player, targets } = ctx;
  if (hasStatus(player, "no-ability")) return {};
  const target = targets[0];
  addStatus(player, { type: "no-ability", source: "assassin", reminderId: "assassin-no-ability" });
  if (target && abilityWorks(player)) {
    killPlayer(state, rng, target, { cause: "minion", characterId: "assassin" });
  }
  return {};
}
function simpleDemonKill(characterId) {
  return (ctx) => {
    const { state, rng, player, targets } = ctx;
    if (!abilityWorks(player)) return {};
    for (const t of targets) {
      resolveNightKill(state, rng, t.id, { cause: "demon", characterId });
    }
    return {};
  };
}
function pukka(ctx) {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  const prev = state.players.find((p) => p.statuses.some((s) => s.source === "pukka" && s.type === "poisoned"));
  if (prev) {
    removeStatusesFromSource(prev, "pukka");
    resolveNightKill(state, rng, prev.id, { cause: "demon", characterId: "pukka" });
  }
  addStatus(targets[0], { type: "poisoned", source: "pukka", reminderId: "pukka-poisoned" });
  return {};
}
function zombuul(ctx) {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  if (state.executionThisDay == null) {
    resolveNightKill(state, rng, targets[0].id, { cause: "demon", characterId: "zombuul" });
  }
  return {};
}
var BAD_MOON_RISING_ABILITIES = [
  { characterId: "grandmother", firstNight: { resolve: grandmother } },
  { characterId: "sailor", firstNight: { resolve: sailor }, otherNight: { resolve: sailor } },
  { characterId: "chambermaid", firstNight: { resolve: chambermaid }, otherNight: { resolve: chambermaid } },
  { characterId: "exorcist", otherNight: { resolve: exorcist } },
  { characterId: "innkeeper", otherNight: { resolve: innkeeper } },
  { characterId: "professor", otherNight: { resolve: professor } },
  { characterId: "courtier", firstNight: { resolve: courtier }, otherNight: { resolve: courtier } },
  { characterId: "devils-advocate", firstNight: { resolve: devilsAdvocate }, otherNight: { resolve: devilsAdvocate } },
  { characterId: "godfather", firstNight: { resolve: godfatherInfo }, otherNight: { resolve: godfatherKill } },
  { characterId: "assassin", otherNight: { resolve: assassin } },
  { characterId: "zombuul", otherNight: { resolve: zombuul } },
  { characterId: "pukka", firstNight: { resolve: pukka }, otherNight: { resolve: pukka } },
  { characterId: "shabaloth", otherNight: { resolve: simpleDemonKill("shabaloth") } },
  { characterId: "po", otherNight: { resolve: simpleDemonKill("po") } }
];

// src/engine/abilities/sectsAndViolets.ts
var info3 = (text, data) => ({ info: text, data });
function clockmaker(ctx) {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    return info3(`The Demon is ${1 + rng.int(3)} step(s) from its nearest Minion.`, { fabricated: true });
  }
  const demon = state.players.find((p) => getCharacter(p.characterId).type === "demon");
  const minions = state.players.filter((p) => getCharacter(p.characterId).type === "minion");
  if (!demon || minions.length === 0) return info3("No reading is possible.");
  const steps = Math.min(...minions.map((m) => seatDistance(state, demon, m)));
  return info3(`The Demon is ${steps} step(s) from its nearest Minion.`, { steps });
}
function dreamer(ctx) {
  const { state, rng, player, targets } = ctx;
  const target = targets[0];
  if (!target) return {};
  const goodPick = () => randomCharacterOfType(state.edition, rng.chance(0.5) ? "townsfolk" : "outsider", rng);
  const evilPick = () => randomCharacterOfType(state.edition, rng.chance(0.5) ? "minion" : "demon", rng);
  let goodChar;
  let evilChar;
  if (!abilityWorks(player)) {
    goodChar = goodPick();
    evilChar = evilPick();
  } else if (target.alignment === "good") {
    goodChar = target.characterId;
    evilChar = evilPick();
  } else {
    evilChar = target.characterId;
    goodChar = goodPick();
  }
  return info3(`${target.name} is either the ${charName(goodChar)} (good) or the ${charName(evilChar)} (evil).`, {
    goodChar,
    evilChar,
    targetId: target.id
  });
}
function oracle(ctx) {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    return info3(`${rng.int(3)} of the dead are evil.`, { fabricated: true });
  }
  const count = state.players.filter((p) => !p.alive && registersAsEvil(state, p, rng)).length;
  return info3(`${count} of the dead players are evil.`, { count });
}
function seamstress(ctx) {
  const { state, rng, player, targets } = ctx;
  addStatus(player, { type: "no-ability", source: "seamstress", reminderId: "seamstress-no-ability" });
  if (targets.length < 2) return info3("You did not choose two players.");
  const same = !abilityWorks(player) ? rng.chance(0.5) : registersAsEvil(state, targets[0], rng) === registersAsEvil(state, targets[1], rng);
  return info3(
    same ? `${targets[0].name} and ${targets[1].name} are the same alignment.` : `${targets[0].name} and ${targets[1].name} are different alignments.`,
    { same }
  );
}
function sage(ctx) {
  const { state, rng } = ctx;
  const demon = findDemon(state);
  if (!demon) return info3("You sense nothing.");
  const decoys = state.players.filter((p) => p.id !== demon.id && p.alive);
  const decoy = rng.pick(decoys);
  const pair = decoy ? rng.shuffle([demon, decoy]) : [demon];
  return info3(`The Demon is one of: ${pair.map((p) => p.name).join(" or ")}.`, {
    playerIds: pair.map((p) => p.id)
  });
}
function snakeCharmer(ctx) {
  const { player, targets } = ctx;
  const target = targets[0];
  if (!target || !abilityWorks(player)) return {};
  if (getCharacter(target.characterId).type !== "demon") return {};
  const demonChar = target.characterId;
  target.characterId = "snake-charmer";
  target.believedCharacterId = "snake-charmer";
  target.alignment = "good";
  player.characterId = demonChar;
  player.believedCharacterId = demonChar;
  player.alignment = "evil";
  addStatus(player, { type: "poisoned", source: "snake-charmer", reminderId: "snake-poisoned" });
  return info3(`You charmed the Demon \u2014 you are now the ${charName(demonChar)} (and poisoned).`, {
    becameDemon: true
  });
}
function witch(ctx) {
  const { state, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  if (state.players.filter((p) => p.alive).length <= 3) return {};
  addStatus(targets[0], { type: "custom", source: "witch", reminderId: "witch-cursed", data: { cursed: true } });
  return {};
}
function simpleDemonKill2(characterId, after) {
  return (ctx) => {
    const { state, rng, player, targets } = ctx;
    if (!abilityWorks(player) || !targets[0]) return {};
    resolveNightKill(state, rng, targets[0].id, { cause: "demon", characterId });
    if (after) after(ctx, rng);
    return {};
  };
}
function noDashii(ctx) {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  resolveNightKill(state, rng, targets[0].id, { cause: "demon", characterId: "no-dashii" });
  for (const n of seatNeighbours(state, player)) {
    if (getCharacter(n.characterId).type === "townsfolk") {
      addStatus(n, { type: "poisoned", source: "no-dashii", reminderId: "nodashii-poisoned" });
    }
  }
  return {};
}
var SECTS_AND_VIOLETS_ABILITIES = [
  { characterId: "clockmaker", firstNight: { resolve: clockmaker } },
  { characterId: "dreamer", firstNight: { resolve: dreamer }, otherNight: { resolve: dreamer } },
  { characterId: "snake-charmer", firstNight: { resolve: snakeCharmer }, otherNight: { resolve: snakeCharmer } },
  { characterId: "oracle", otherNight: { resolve: oracle } },
  {
    characterId: "seamstress",
    firstNight: { precondition: (c) => !hasStatus(c.player, "no-ability"), resolve: seamstress },
    otherNight: { precondition: (c) => !hasStatus(c.player, "no-ability"), resolve: seamstress }
  },
  {
    characterId: "sage",
    otherNight: {
      precondition: (c) => !c.player.alive && c.state.pendingDeaths.includes(c.player.id) && !isDroisoned(c.player),
      resolve: sage
    }
  },
  { characterId: "witch", firstNight: { resolve: witch }, otherNight: { resolve: witch } },
  { characterId: "no-dashii", otherNight: { resolve: noDashii } },
  { characterId: "vortox", otherNight: { resolve: simpleDemonKill2("vortox") } },
  { characterId: "fang-gu", otherNight: { resolve: simpleDemonKill2("fang-gu") } },
  { characterId: "vigormortis", otherNight: { resolve: simpleDemonKill2("vigormortis") } }
];

// src/engine/abilities/registry.ts
var ALL_ABILITIES = [
  ...TROUBLE_BREWING_ABILITIES,
  ...BAD_MOON_RISING_ABILITIES,
  ...SECTS_AND_VIOLETS_ABILITIES
];
var BY_ID2 = /* @__PURE__ */ new Map();
for (const a of ALL_ABILITIES) {
  if (BY_ID2.has(a.characterId)) {
    throw new Error(`Duplicate ability handler for ${a.characterId}`);
  }
  BY_ID2.set(a.characterId, a);
}
function getAbility(characterId) {
  return BY_ID2.get(characterId);
}

// src/engine/night.ts
var MINION_INFO_ORDER = 5;
var DEMON_INFO_ORDER = 6;
function actingCharacterId(player) {
  return player.characterId === "drunk" ? player.believedCharacterId : player.characterId;
}
function actionSpec(player, firstNight) {
  const def = getCharacter(actingCharacterId(player));
  return firstNight ? def.firstNightAction : def.otherNightAction;
}
function nightOrder(player, firstNight) {
  const def = getCharacter(actingCharacterId(player));
  return firstNight ? def.firstNightOrder : def.otherNightOrder;
}
function buildNightQueue(state) {
  const firstNight = state.isFirstNight;
  const entries = [];
  if (firstNight && state.players.length >= 7) {
    entries.push({
      order: MINION_INFO_ORDER,
      step: metaStep("minion-info", "Wake the Minions: they learn who each other are and who the Demon is.")
    });
    entries.push({
      order: DEMON_INFO_ORDER,
      step: metaStep("demon-info", "Wake the Demon: show the Minions, then 3 good characters NOT in play (bluffs).")
    });
  }
  for (const player of state.players) {
    const order = nightOrder(player, firstNight);
    if (order <= 0) continue;
    const spec = actionSpec(player, firstNight);
    if (!spec || spec.kind === "none") continue;
    const actId = actingCharacterId(player);
    const def = getCharacter(actId);
    entries.push({
      order,
      step: {
        id: `${player.id}:${actId}`,
        order,
        characterId: actId,
        playerId: player.id,
        playerName: player.name,
        kind: spec.kind,
        prompt: spec.prompt ?? def.ability,
        targetCount: spec.kind === "choose-two" ? 2 : spec.kind === "choose-one" ? 1 : 0,
        validTargets: [],
        resolved: false
      }
    });
  }
  entries.sort((a, b) => a.order - b.order);
  return entries.map((e) => e.step);
}
function metaStep(id, prompt) {
  return {
    id,
    order: id === "minion-info" ? MINION_INFO_ORDER : DEMON_INFO_ORDER,
    characterId: id,
    kind: "meta",
    prompt,
    targetCount: 0,
    validTargets: [],
    resolved: false
  };
}
function beginNight(state, rng) {
  if (!state.isFirstNight) duskCleanup(state);
  state.phase = "night";
  state.pendingDeaths = [];
  state.nightQueue = buildNightQueue(state);
  state.nightCursor = -1;
  advanceToNextActive(state, rng);
}
function currentStep(state) {
  if (state.nightCursor < 0 || state.nightCursor >= state.nightQueue.length) return null;
  return state.nightQueue[state.nightCursor];
}
function isNightComplete(state) {
  return state.nightCursor >= state.nightQueue.length;
}
function advanceToNextActive(state, rng) {
  state.nightCursor++;
  while (state.nightCursor < state.nightQueue.length) {
    const step = state.nightQueue[state.nightCursor];
    if (stepIsActive(state, rng, step)) {
      step.validTargets = computeValidTargets(state, step);
      return;
    }
    step.resolved = true;
    state.nightCursor++;
  }
}
function stepIsActive(state, rng, step) {
  if (step.kind === "meta") {
    if (step.characterId === "minion-info") {
      return state.players.some((p) => getCharacter(p.characterId).type === "minion");
    }
    return state.players.some((p) => getCharacter(p.characterId).type === "demon");
  }
  const player = getPlayer(state, step.playerId);
  const ability = getAbility(step.characterId);
  const handler = state.isFirstNight ? ability?.firstNight : ability?.otherNight;
  if (handler?.precondition) {
    return handler.precondition({ state, rng, player, isFirstNight: state.isFirstNight });
  }
  return true;
}
function computeValidTargets(state, step) {
  if (step.kind === "meta" || !step.playerId) return [];
  const player = getPlayer(state, step.playerId);
  const spec = actionSpec(player, state.isFirstNight);
  if (!spec) return [];
  return state.players.filter((p) => {
    if (!spec.allowSelf && p.id === player.id) return false;
    if (!spec.allowDead && !p.alive) return false;
    return true;
  }).map((p) => p.id);
}
function resolveStep(state, rng, targetIds = []) {
  const step = currentStep(state);
  if (!step) throw new Error("No night step is currently awaiting resolution.");
  const expected = Math.min(step.targetCount, step.validTargets.length);
  if (targetIds.length !== expected) {
    throw new Error(`Step "${step.id}" expects ${expected} target(s), got ${targetIds.length}.`);
  }
  if (new Set(targetIds).size !== targetIds.length) {
    throw new Error(`Step "${step.id}" was given duplicate targets.`);
  }
  for (const id of targetIds) {
    if (!step.validTargets.includes(id)) {
      throw new Error(`Player "${id}" is not a valid target for step "${step.id}".`);
    }
  }
  let result;
  if (step.kind === "meta") {
    result = resolveMetaStep(state, rng, step);
  } else {
    result = resolveCharacterStep(state, rng, step, targetIds);
  }
  step.resolved = true;
  advanceToNextActive(state, rng);
  return result;
}
function resolveCharacterStep(state, rng, step, targetIds) {
  const player = getPlayer(state, step.playerId);
  const targets = targetIds.map((id) => getPlayer(state, id));
  const ctx = { state, rng, player, targets, isFirstNight: state.isFirstNight };
  const ability = getAbility(step.characterId);
  const handler = state.isFirstNight ? ability?.firstNight : ability?.otherNight;
  if (handler) {
    const outcome = handler.resolve(ctx);
    if (outcome.info) {
      pushEvent(state, "night-info", `${player.name}: ${outcome.info}`, {
        publicKnowledge: false,
        data: { playerId: player.id, ...outcome.data }
      });
    }
    return { step, forPlayerId: player.id, info: outcome.info, data: outcome.data };
  }
  const def = getCharacter(step.characterId);
  return {
    step,
    forPlayerId: player.id,
    info: def.ability,
    data: { generic: true, targetIds, ability: def.ability }
  };
}
function resolveMetaStep(state, rng, step) {
  const minions = state.players.filter((p) => getCharacter(p.characterId).type === "minion");
  const demon = state.players.find((p) => getCharacter(p.characterId).type === "demon");
  if (step.characterId === "minion-info") {
    return {
      step,
      info: `Minions: ${minions.map((m) => m.name).join(", ") || "none"}. The Demon is ${demon?.name ?? "unknown"}.`,
      data: { minionIds: minions.map((m) => m.id), demonId: demon?.id }
    };
  }
  const inPlay = new Set(state.players.map((p) => p.characterId));
  const goodPool = [
    ...charactersOfType(state.edition, "townsfolk"),
    ...charactersOfType(state.edition, "outsider")
  ].filter((c) => !inPlay.has(c.id));
  const bluffs = rng.sample(goodPool, 3);
  return {
    step,
    forPlayerId: demon?.id,
    info: `Your Minions: ${minions.map((m) => m.name).join(", ") || "none"}. Bluffs (not in play): ${bluffs.map((b) => b.name).join(", ")}.`,
    data: { minionIds: minions.map((m) => m.id), bluffs: bluffs.map((b) => b.id) }
  };
}
var DRUNK_UNTIL_DUSK = /* @__PURE__ */ new Set(["sailor", "innkeeper", "goon", "minstrel"]);
var POISON_REAPPLIES = /* @__PURE__ */ new Set(["poisoner", "no-dashii"]);
function duskCleanup(state) {
  for (const p of state.players) {
    const kept = [];
    for (const s of p.statuses) {
      if (s.type === "protected") continue;
      if (s.type === "poisoned" && POISON_REAPPLIES.has(s.source)) continue;
      if (s.type === "drunk" && DRUNK_UNTIL_DUSK.has(s.source)) continue;
      if (s.type === "master" && s.source === "butler") continue;
      if (s.source === "witch") continue;
      if (s.source === "exorcist") continue;
      if (s.type === "drunk" && s.source === "courtier") {
        const nights = (s.data?.nights ?? 1) - 1;
        if (nights <= 0) continue;
        s.data = { ...s.data, nights };
        s.reminderId = `courtier-drunk-${Math.min(3, nights)}`;
      }
      kept.push(s);
    }
    p.statuses = kept;
  }
}

// src/engine/winConditions.ts
function checkWin(state) {
  if (state.result) return state.result;
  if (state.phase === "setup") return null;
  const demonAlive = state.players.some(
    (p) => p.alive && getCharacter(p.characterId).type === "demon"
  );
  if (!demonAlive) {
    if (state.mastermindGraceDay) return null;
    return finish(state, "good", "The Demon is dead. Good wins!");
  }
  if (aliveCount(state, false) <= 2) {
    return finish(state, "evil", "Only two players remain alive. Evil wins!");
  }
  return null;
}
function checkMayorWin(state, executionOccurred) {
  if (state.result) return state.result;
  if (executionOccurred) return null;
  if (aliveCount(state, false) !== 3) return null;
  const mayor = state.players.find((p) => p.characterId === "mayor" && p.alive && abilityWorks(p));
  if (mayor) {
    return finish(state, "good", "Three players live and no one was executed \u2014 the Mayor wins for Good!");
  }
  return null;
}
function finish(state, winner, reason) {
  const result = { winner, reason };
  state.result = result;
  state.phase = "ended";
  return result;
}

// src/engine/day.ts
var nominationCounter = 0;
function voteThreshold(state) {
  return Math.ceil(aliveCount(state, true) / 2);
}
function beginDay(state, rng) {
  state.day += 1;
  state.phase = "day";
  state.nominations = [];
  state.onBlockPlayerId = null;
  state.onBlockVotes = 0;
  state.executionThisDay = null;
  state.nominatorsToday = [];
  state.nomineesToday = [];
  if (state.pendingDeaths.length === 0) {
    pushEvent(state, "dawn", "Dawn breaks. No one died in the night.", { publicKnowledge: true });
  } else {
    for (const id of state.pendingDeaths) {
      const p = getPlayer(state, id);
      pushEvent(state, "dawn", `${p.name} died in the night.`, {
        publicKnowledge: true,
        data: { playerId: id }
      });
    }
  }
  state.pendingDeaths = [];
  return checkWin(state);
}
function nominate(state, rng, nominatorId, nomineeId) {
  if (state.phase !== "day") throw new Error("Nominations may only be made during the day.");
  const nominator = getPlayer(state, nominatorId);
  const nominee = getPlayer(state, nomineeId);
  if (!nominator.alive) throw new Error("Dead players cannot nominate.");
  if (state.nominatorsToday.includes(nominatorId)) throw new Error("That player has already nominated today.");
  if (state.nomineesToday.includes(nomineeId)) throw new Error("That player has already been nominated today.");
  state.nominatorsToday.push(nominatorId);
  state.nomineesToday.push(nomineeId);
  pushEvent(state, "nomination", `${nominator.name} nominates ${nominee.name}.`, {
    publicKnowledge: true,
    data: { nominatorId, nomineeId }
  });
  if (nominator.statuses.some((s) => s.source === "witch" && s.data?.cursed)) {
    killPlayer(state, rng, nominator, { cause: "ability", characterId: "witch" });
    pushEvent(state, "death", `${nominator.name} died (Witch's curse).`, { publicKnowledge: true });
  }
  if (nominee.characterId === "virgin" && abilityWorks(nominee) && !hasStatus(nominee, "no-ability")) {
    addStatus(nominee, { type: "no-ability", source: "virgin", reminderId: "virgin-no-ability" });
    const reg = resolveRegistration(state, nominator, rng);
    if (reg.type === "townsfolk") {
      execute(state, rng, nominatorId);
      pushEvent(state, "execution", `${nominator.name} was executed by the Virgin's power!`, {
        publicKnowledge: true
      });
      return {
        type: "virgin",
        executed: nominatorId,
        message: `${nominator.name} nominated the Virgin and was executed.`,
        win: checkWin(state)
      };
    }
    return {
      type: "virgin",
      executed: null,
      message: `The Virgin was nominated, but ${nominator.name} is not a Townsfolk. Nothing happens.`,
      win: checkWin(state)
    };
  }
  const nomination = {
    id: `n${nominationCounter++}`,
    nominatorId,
    nomineeId,
    votes: [],
    voteCount: 0,
    threshold: voteThreshold(state),
    onBlock: false,
    resolved: false
  };
  state.nominations.push(nomination);
  return {
    type: "nomination",
    nomination,
    message: `${nominator.name} nominated ${nominee.name}. Call for votes.`,
    win: null
  };
}
function resolveNomination(state, rng, nominationId, votersInFavour) {
  const nom = state.nominations.find((n) => n.id === nominationId);
  if (!nom) throw new Error(`Unknown nomination id: ${nominationId}`);
  if (nom.resolved) throw new Error("That nomination has already been resolved.");
  let counted = 0;
  nom.votes = [];
  for (const voterId of votersInFavour) {
    const voter = getPlayer(state, voterId);
    let counts = true;
    if (!voter.alive) {
      if (voter.ghostVoteAvailable) {
        voter.ghostVoteAvailable = false;
      } else {
        counts = false;
      }
    }
    if (counts && voter.characterId === "butler" && abilityWorks(voter)) {
      const master = voter.statuses.find((s) => s.source === "butler" && s.type === "master");
      const masterId = master?.data?.masterId;
      if (masterId && !votersInFavour.includes(masterId)) counts = false;
    }
    nom.votes.push({ voterId, counted: counts });
    if (counts) counted++;
  }
  nom.voteCount = counted;
  nom.threshold = voteThreshold(state);
  if (counted >= nom.threshold) {
    if (counted > state.onBlockVotes) {
      state.onBlockPlayerId = nom.nomineeId;
      state.onBlockVotes = counted;
      nom.onBlock = true;
    } else if (counted === state.onBlockVotes) {
      state.onBlockPlayerId = null;
    }
  }
  nom.resolved = true;
  const nominee = getPlayer(state, nom.nomineeId);
  pushEvent(
    state,
    "vote",
    `${nominee.name} received ${counted} vote(s) (needs ${nom.threshold}).${nom.onBlock ? " On the block." : ""}`,
    { publicKnowledge: true, data: { nominationId, counted, threshold: nom.threshold } }
  );
  return nom;
}
function useSlayer(state, rng, slayerId, targetId) {
  if (state.phase !== "day") throw new Error("The Slayer may only act during the day.");
  const slayer = getPlayer(state, slayerId);
  const target = getPlayer(state, targetId);
  if (slayer.characterId !== "slayer") {
    return { used: false, died: false, targetId, message: `${slayer.name} is not the Slayer; nothing happens.`, win: null };
  }
  if (hasStatus(slayer, "used-day-ability")) {
    return { used: false, died: false, targetId, message: "The Slayer has already used their power.", win: null };
  }
  addStatus(slayer, { type: "used-day-ability", source: "slayer", reminderId: "slayer-no-ability" });
  let died = false;
  if (abilityWorks(slayer) && registersAsDemon(state, target, rng)) {
    killPlayer(state, rng, target, { cause: "ability", characterId: "slayer" });
    died = true;
    pushEvent(state, "slayer", `${slayer.name} slays ${target.name} \u2014 they were the Demon!`, {
      publicKnowledge: true
    });
  } else {
    pushEvent(state, "slayer", `${slayer.name} targets ${target.name} with the Slayer's power \u2014 nothing happens.`, {
      publicKnowledge: true
    });
  }
  return {
    used: true,
    died,
    targetId,
    message: died ? `${target.name} was the Demon and dies!` : `${target.name} is not the Demon.`,
    win: checkWin(state)
  };
}
function execute(state, rng, targetId) {
  const target = getPlayer(state, targetId);
  state.executionThisDay = targetId;
  pushEvent(state, "execution", `${target.name} is executed.`, {
    publicKnowledge: true,
    data: { playerId: targetId }
  });
  if (target.characterId === "saint" && abilityWorks(target)) {
    resolveExecutionDeath(state, rng, targetId);
    finish(state, "evil", "The Saint was executed \u2014 Good loses!");
    return true;
  }
  const wasDemon = getCharacter(target.characterId).type === "demon";
  const died = resolveExecutionDeath(state, rng, targetId);
  if (died && getCharacter(target.characterId).type === "minion") {
    const minstrel = state.players.find((p) => p.characterId === "minstrel" && p.alive && abilityWorks(p));
    if (minstrel) {
      for (const p of state.players) {
        if (p.id !== minstrel.id && !p.isTraveller) {
          addStatus(p, { type: "drunk", source: "minstrel", reminderId: "minstrel-drunk" });
        }
      }
    }
  }
  if (wasDemon && died) {
    const stillDemon = state.players.some((p) => p.alive && getCharacter(p.characterId).type === "demon");
    const mm = state.players.find((p) => p.characterId === "mastermind" && p.alive && abilityWorks(p));
    if (!stillDemon && mm) state.mastermindGraceDay = true;
  }
  return died;
}
function endDay(state, rng) {
  if (state.phase !== "day") throw new Error("It is not currently day.");
  const graceAtStart = state.mastermindGraceDay;
  let executionOccurred = false;
  if (state.onBlockPlayerId) {
    execute(state, rng, state.onBlockPlayerId);
    executionOccurred = true;
  } else {
    pushEvent(state, "execution", "No one was executed today.", { publicKnowledge: true });
  }
  if (graceAtStart) {
    state.mastermindGraceDay = false;
    if (executionOccurred && state.onBlockPlayerId) {
      const exec = getPlayer(state, state.onBlockPlayerId);
      const loser = exec.alignment;
      return finish(
        state,
        loser === "good" ? "evil" : "good",
        `Mastermind's last day: ${exec.name} was executed, so ${loser} loses.`
      );
    }
    return finish(state, "good", "Mastermind's last day passed with no execution \u2014 Good wins!");
  }
  if (!executionOccurred && vortoxActive(state)) {
    return finish(state, "evil", "A day passed with no execution while the Vortox reigns \u2014 Evil wins!");
  }
  const mayorWin = checkMayorWin(state, executionOccurred);
  if (mayorWin) return mayorWin;
  return checkWin(state);
}
function vortoxActive(state) {
  return state.players.some((p) => p.characterId === "vortox" && p.alive && abilityWorks(p));
}

// src/engine/Game.ts
var Game = class _Game {
  constructor(config) {
    this.rng = new Rng(config.seed);
    this.state = setupGame(config, this.rng);
  }
  /** Resume a game from a previously serialised state (uses a fresh RNG). */
  static fromState(state, seed) {
    const g = Object.create(_Game.prototype);
    const writable = g;
    writable.state = state;
    writable.rng = new Rng(seed ?? state.config.seed);
    return g;
  }
  // ---- Static data helpers ------------------------------------------------
  get edition() {
    return this.state.edition;
  }
  get phase() {
    return this.state.phase;
  }
  get day() {
    return this.state.day;
  }
  get result() {
    return this.state.result;
  }
  get isOver() {
    return this.state.phase === "ended";
  }
  // ---- Setup / reveals ----------------------------------------------------
  /** Every player's private role reveal (to be shown one at a time on the phone). */
  reveals() {
    return this.state.players.map((p) => this.revealFor(p.id));
  }
  revealFor(playerId) {
    const p = getPlayer(this.state, playerId);
    const believed = getCharacter(p.believedCharacterId);
    const believedTeam = believed.type === "minion" || believed.type === "demon" ? "evil" : "good";
    return {
      playerId: p.id,
      name: p.name,
      character: believed.name,
      characterId: believed.id,
      ability: believed.ability,
      team: believed.id === "lunatic" ? "evil" : believedTeam,
      isTrue: p.characterId === p.believedCharacterId
    };
  }
  // ---- Phase transitions --------------------------------------------------
  /** Deal roles (already done in the constructor) and begin the first night. */
  start() {
    if (this.state.phase !== "setup") throw new Error("The game has already started.");
    this.state.isFirstNight = true;
    beginNight(this.state, this.rng);
  }
  /** Dawn: end the night, announce deaths, and open the day. Returns any win. */
  advanceToDay() {
    if (this.state.phase !== "night") throw new Error("It is not currently night.");
    if (!isNightComplete(this.state)) {
      throw new Error("The night still has unresolved steps. Resolve them before dawn.");
    }
    const win = beginDay(this.state, this.rng);
    this.state.isFirstNight = false;
    return win;
  }
  /** Dusk: begin the next night. */
  advanceToNight() {
    if (this.state.phase !== "day") throw new Error("It is not currently day.");
    if (this.state.result) throw new Error("The game is over.");
    beginNight(this.state, this.rng);
  }
  // ---- Night --------------------------------------------------------------
  /** The current night step the UI should present, or null when the night is done. */
  currentNightTurn() {
    const step = currentStep(this.state);
    if (!step) return null;
    const validTargets = step.validTargets.map((id) => {
      const p = getPlayer(this.state, id);
      return { id: p.id, name: p.name, alive: p.alive };
    });
    let player;
    if (step.playerId) {
      const p = getPlayer(this.state, step.playerId);
      player = { id: p.id, name: p.name, character: getCharacter(p.characterId).name };
    }
    const targetsRequired = Math.min(step.targetCount, validTargets.length);
    return { step, player, targetsRequired, validTargets };
  }
  /** Resolve the current night step with chosen target ids; returns the result. */
  resolveNight(targetIds = []) {
    const res = resolveStep(this.state, this.rng, targetIds);
    return res;
  }
  isNightComplete() {
    return isNightComplete(this.state);
  }
  // ---- Day ----------------------------------------------------------------
  nominate(nominatorId, nomineeId) {
    return nominate(this.state, this.rng, nominatorId, nomineeId);
  }
  resolveVote(nominationId, votersInFavour) {
    return resolveNomination(this.state, this.rng, nominationId, votersInFavour);
  }
  useSlayer(slayerId, targetId) {
    return useSlayer(this.state, this.rng, slayerId, targetId);
  }
  endDay() {
    return endDay(this.state, this.rng);
  }
  // ---- Views --------------------------------------------------------------
  /** Public "Town Square": what every player can see at all times. */
  publicState() {
    return {
      edition: this.state.edition,
      phase: this.state.phase,
      day: this.state.day,
      result: this.state.result,
      players: this.state.players.map((p) => ({
        id: p.id,
        name: p.name,
        seat: p.seat,
        alive: p.alive,
        ghostVoteAvailable: p.ghostVoteAvailable
      })),
      onBlockPlayerId: this.state.onBlockPlayerId,
      publicLog: this.state.log.filter((e) => e.publicKnowledge)
    };
  }
  /** The full hidden Grimoire (every true character + status). For the Spy / debugging. */
  grimoire() {
    return this.state.players.map((p) => ({
      id: p.id,
      name: p.name,
      seat: p.seat,
      character: getCharacter(p.characterId).name,
      characterId: p.characterId,
      believedCharacter: getCharacter(p.believedCharacterId).name,
      alignment: p.alignment,
      alive: p.alive,
      statuses: p.statuses.map((s) => ({ type: s.type, source: s.source }))
    }));
  }
  /** Re-check win conditions (e.g. after a manual change). */
  checkWin() {
    return checkWin(this.state);
  }
  /** Serialise the full game state (JSON-safe) for saving / resuming. */
  serialize() {
    return JSON.parse(JSON.stringify(this.state));
  }
};

// src/data/editions.ts
var EDITIONS = {
  "trouble-brewing": {
    id: "trouble-brewing",
    name: "Trouble Brewing",
    difficulty: "beginner",
    blurb: "The classic introduction: poison, drunkenness and short-range information. Best for new players.",
    fullyAutomated: true
  },
  "bad-moon-rising": {
    id: "bad-moon-rising",
    name: "Bad Moon Rising",
    difficulty: "intermediate",
    blurb: "The death edition: Minions kill too, protection matters, and survival is everything.",
    fullyAutomated: false
  },
  "sects-and-violets": {
    id: "sects-and-violets",
    name: "Sects & Violets",
    difficulty: "advanced",
    blurb: "Madness and misinformation: rich nightly info countered by mass illusions and false data.",
    fullyAutomated: false
  }
};
var EDITION_LIST = Object.values(EDITIONS);
export {
  ALL_CHARACTERS,
  BAD_MOON_RISING,
  CHARACTERS_BY_EDITION,
  EDITIONS,
  EDITION_LIST,
  Game,
  MAX_PLAYERS,
  MIN_PLAYERS,
  Rng,
  SECTS_AND_VIOLETS,
  SETUP_COUNTS,
  TROUBLE_BREWING,
  charactersOfType,
  countsForPlayers,
  findCharacter,
  getCharacter
};
