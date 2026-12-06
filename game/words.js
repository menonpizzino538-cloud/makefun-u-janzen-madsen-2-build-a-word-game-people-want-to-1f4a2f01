// Wordlink Market dictionary: common English words, 3 to 7 letters.
// Written for this game; every word below is one the market accepts.
export const WORDS = new Set([
  "act", "age", "ago", "air", "ale", "all", "and", "ant", "ape", "arc", "are", "arm", "art", "ash", "ask", "ate",
  "bad", "bag", "bar", "bat", "bay", "bed", "bee", "beg", "bet", "bid", "big", "bin", "bit", "bow", "box", "boy", "bus", "but", "buy",
  "can", "cap", "car", "cat", "cod", "cog", "cop", "cow", "cry", "cup", "cut",
  "dad", "dam", "day", "den", "dew", "did", "die", "dig", "dim", "dip", "dog", "dot", "dry",
  "ear", "eat", "egg", "ego", "end", "era", "eye",
  "fan", "far", "fat", "few", "fit", "fix", "fly", "fog", "for", "fun", "fur",
  "gap", "gas", "gem", "get", "gig", "gin", "god", "got", "gum", "gun", "gut", "guy",
  "ham", "has", "hat", "hay", "hen", "her", "hey", "hid", "him", "hip", "his", "hit", "hog", "hop", "hot", "how", "hub", "hue", "hug", "hum", "hut",
  "ice", "ill", "ink", "inn", "ion", "its",
  "jam", "jar", "jaw", "joy", "jug", "jut",
  "ken", "key", "kid", "kin", "kit",
  "lab", "lad", "lag", "lap", "law", "lay", "leg", "let", "lid", "lie", "lip", "lit", "log", "lot", "low",
  "mad", "man", "map", "mat", "may", "men", "met", "mix", "mob", "mom", "mud", "mug",
  "nap", "net", "new", "nil", "nod", "nor", "not", "now", "nut",
  "oak", "oar", "oat", "odd", "off", "oil", "old", "one", "opt", "orb", "our", "out", "owl", "own",
  "pad", "pan", "par", "pat", "pay", "pea", "pen", "per", "pet", "pie", "pig", "pin", "pit", "ply", "pod", "pop", "pot", "pro", "pry", "pub", "pun", "put",
  "rag", "ram", "ran", "rap", "rat", "raw", "ray", "red", "rib", "rid", "rig", "rim", "rip", "rob", "rod", "rot", "row", "rub", "rug", "rum", "run", "rut",
  "sad", "sap", "sat", "saw", "say", "sea", "see", "set", "sew", "she", "shy", "sin", "sip", "sir", "sit", "six", "ski", "sky", "sob", "son", "sow", "soy", "spa", "spy", "sub", "sun",
  "tab", "tag", "tan", "tap", "tar", "tea", "ten", "the", "tie", "tin", "tip", "toe", "ton", "top", "toy", "try", "tub", "tug", "two",
  "use", "van", "vat", "vet", "via",
  "war", "was", "wax", "way", "web", "wed", "wet", "who", "why", "win", "wit", "woe", "won",
  "yak", "yam", "yap", "yaw", "yea", "yes", "yet", "you",
  "zap", "zip", "zoo",
  // 4 letters
  "able", "acid", "aged", "also", "area", "army", "away", "baby", "back", "bake", "ball", "band", "bank", "bare", "barn", "base", "bath", "beam", "bean", "bear", "beat", "beer", "bell", "belt", "bend", "bent", "best", "bill", "bird", "bite", "blew", "blow", "blue", "boat", "body", "boil", "bold", "bolt", "bomb", "bond", "bone", "book", "boom", "boot", "born", "boss", "both", "bowl", "bulk", "bull", "bump", "burn", "bush", "busy",
  "cake", "calm", "came", "camp", "cane", "cape", "card", "care", "cart", "case", "cash", "cast", "cave", "cell", "cent", "chap", "char", "chat", "chef", "chin", "chip", "chop", "city", "clan", "clap", "claw", "clay", "clip", "club", "clue", "coal", "coat", "code", "coil", "coin", "cold", "come", "cook", "cool", "cope", "copy", "cord", "core", "corn", "cost", "cozy", "crab", "crew", "crib", "crop", "crow", "cube", "cure", "curl", "cute",
  "dare", "dark", "dart", "dash", "data", "date", "dawn", "dead", "deaf", "deal", "dear", "debt", "deck", "deed", "deep", "deer", "deny", "desk", "dial", "dice", "died", "diet", "dime", "dine", "dirt", "dish", "dive", "dock", "does", "doll", "door", "dose", "down", "drag", "draw", "drew", "drip", "drop", "drum", "duck", "dude", "dull", "dusk", "dust", "duty",
  "each", "eager", "eagle", "early", "earth", "ease", "east", "easy", "edge", "edit", "else", "emit", "empty", "end", "enemy", "enjoy", "enter", "entry", "equal", "era", "error", "even", "ever", "every", "exact",
  "face", "fact", "fail", "fair", "fall", "fame", "farm", "fast", "fate", "fear", "feat", "feed", "feel", "feet", "fell", "felt", "fern", "file", "fill", "film", "find", "fine", "fire", "firm", "fish", "fist", "fist", "five", "flag", "flap", "flat", "flea", "fled", "flee", "flex", "flip", "flow", "foam", "fold", "folk", "fond", "food", "fool", "foot", "ford", "fore", "fork", "form", "fort", "foul", "four", "free", "frog", "from", "fuel", "full", "fund", "funk",
  "gain", "game", "gap", "garb", "gate", "gave", "gaze", "gear", "gem", "gene", "gift", "gill", "girl", "give", "glad", "glee", "glow", "glue", "goal", "goat", "gold", "golf", "gone", "good", "gown", "grab", "gram", "gray", "grid", "grim", "grin", "grip", "grit", "grow",
  "hail", "hair", "half", "hall", "hand", "hang", "hard", "harm", "harp", "hart", "hate", "have", "hawk", "haze", "head", "heal", "heap", "hear", "heat", "heel", "held", "hell", "helm", "help", "herb", "herd", "hero", "hide", "high", "hill", "hint", "hire", "hold", "hole", "holy", "home", "hone", "honk", "hood", "hook", "hope", "horn", "hose", "host", "hour", "huge", "hull", "hunt", "hurl", "hurt",
  "idea", "idle", "idol", "inch", "into", "ion", "iron", "isle",
  "jack", "jail", "jazz", "jeep", "jell", "jerk", "jibe", "jilt", "jinx", "jock", "join", "joke", "jolt", "jowl", "jump", "junk", "jury", "just",
  "keen", "keep", "kept", "khan", "kick", "kids", "kill", "kind", "king", "kiss", "kite", "knee", "knew", "knit", "knot", "know",
  "lace", "lack", "lady", "laid", "lake", "lamb", "lamp", "land", "lane", "lap", "lard", "lash", "last", "late", "lath", "laud", "lava", "lawn", "laws", "lays", "lazy", "lead", "leaf", "leak", "lean", "leap", "led", "leek", "leer", "left", "lend", "lens", "lent", "less", "lest", "lets", "liar", "lice", "lick", "lids", "lied", "lien", "lies", "life", "lift", "like", "lily", "limb", "lime", "line", "link", "lint", "lion", "lips", "lire", "lisp", "list", "lite", "live", "load", "loaf", "loan", "lock", "loft", "logs", "lone", "long", "look", "loom", "loop", "loot", "lord", "lore", "lose", "loss", "lost", "loud", "love", "luck", "lump", "lung", "lure", "lurk", "lush", "lust",
  "made", "maid", "mail", "main", "make", "male", "mall", "malt", "mama", "mane", "many", "mare", "mark", "mars", "mart", "mask", "mass", "mast", "mate", "math", "mats", "maze", "mead", "meal", "mean", "meat", "meek", "meet", "melt", "memo", "mend", "menu", "meow", "mere", "merry", "mesh", "mess", "mice", "mild", "mile", "milk", "mill", "mime", "mind", "mine", "mini", "mint", "mire", "mirth", "mist", "mite", "mitt", "moan", "mock", "mode", "mold", "mole", "molt", "moms", "monk", "mood", "moon", "moor", "moot", "mop", "more", "moss", "most", "moth", "move", "much", "muck", "muff", "mug", "mule", "mull", "mump", "muse", "mush", "musk", "must", "mute", "mutt",
  "nail", "name", "naps", "nary", "nave", "navy", "near", "neat", "neck", "need", "nest", "nets", "news", "newt", "next", "nice", "nick", "nigh", "nine", "node", "nods", "noel", "none", "nook", "noon", "nope", "norm", "nose", "note", "noun", "now", "nude", "nuke", "null", "numb", "nuns",
  "oath", "oats", "obey", "odds", "odes", "odor", "offs", "ogle", "ohms", "oils", "oink", "okay", "okra", "old", "omen", "omit", "once", "ones", "only", "onto", "onus", "onyx", "oops", "ooze", "opal", "open", "opts", "oral", "orca", "ores", "ours", "oust", "oval", "oven", "over", "owed", "owes", "owls", "owns",
  "pace", "pack", "pact", "pads", "page", "paid", "pail", "pain", "pair", "pale", "palm", "pane", "pang", "pans", "papa", "pare", "park", "pars", "part", "pass", "past", "pate", "path", "pats", "paws", "peak", "peal", "pear", "peas", "peat", "peck", "peed", "peek", "peel", "peep", "peer", "pegs", "pelt", "pens", "pent", "peps", "perk", "perm", "pest", "pets", "pews", "phew", "pick", "pics", "pies", "pigs", "pile", "pill", "pine", "ping", "pink", "pins", "pint", "pipe", "pips", "pith", "pits", "pity", "plan", "play", "plea", "pled", "plod", "plop", "plot", "ploy", "plug", "plum", "plus", "pods", "poem", "poet", "poke", "pole", "poll", "polo", "pond", "pong", "pony", "pool", "poor", "pope", "pops", "pore", "pork", "port", "pose", "posh", "post", "pots", "pout", "pram", "prat", "pray", "prep", "prey", "prig", "prim", "prod", "prom", "prop", "pros", "prow", "pry", "puck", "puff", "puke", "pull", "pulp", "puma", "pump", "punk", "puns", "punt", "pups", "pure", "purr", "push", "puts", "putt",
  "quad", "quay", "quiz",
  "race", "rack", "rage", "rags", "raid", "rail", "rain", "rake", "ramp", "rams", "rang", "rank", "rant", "raps", "rapt", "rare", "rash", "rats", "rave", "rays", "read", "real", "ream", "reap", "rear", "redo", "reed", "reef", "reek", "reel", "rein", "rely", "rent", "reps", "rest", "ribs", "rice", "rich", "ride", "rig", "rile", "rill", "rims", "ring", "riot", "ripe", "rips", "rise", "risk", "rite", "ritz", "road", "roam", "roar", "robe", "rock", "rode", "rods", "roes", "role", "roll", "romp", "roof", "rook", "room", "root", "rope", "rose", "rosy", "rote", "rots", "rough", "round", "rout", "rove", "rows", "rubs", "rude", "ruff", "rugs", "ruin", "rule", "rung", "runs", "runt", "ruse", "rush", "rust", "ruts",
  "sack", "safe", "saga", "sage", "said", "sail", "sake", "sale", "salt", "same", "sand", "sane", "sang", "sank", "saps", "sari", "sash", "sats", "save", "saws", "says", "scab", "scam", "scan", "scar", "scot", "scow", "scum", "seal", "seam", "sear", "seas", "seat", "sect", "seed", "seek", "seem", "seen", "seep", "seer", "sees", "self", "sell", "semi", "send", "sent", "serf", "sets", "sewn", "sews", "sext", "shack", "shade", "shag", "shah", "sham", "shame", "shank", "shape", "shard", "share", "shark", "sharn", "sharp", "shave", "shawl", "sheaf", "shear", "shed", "sheen", "sheep", "sheer", "sheet", "sheik", "shelf", "shell", "shied", "shift", "shill", "shim", "shin", "shine", "shiny", "ship", "shire", "shirk", "shirt", "shod", "shoe", "shone", "shoo", "shop", "shore", "shorn", "short", "shot", "shout", "shove", "shown", "showy", "shred", "shrew", "shrub", "shrug", "shuck", "shun", "shut", "shy", "sick", "side", "sift", "sigh", "sign", "silk", "sill", "silo", "silt", "sine", "sing", "sink", "sins", "sips", "sire", "sirs", "site", "sits", "six", "size", "skew", "skid", "skied", "skier", "skies", "skill", "skim", "skin", "skip", "skis", "skit", "skull", "skunk", "sky", "slab", "slag", "slam", "slap", "slat", "slave", "sled", "sleek", "sleep", "sleet", "slept", "slice", "slick", "slid", "slide", "slim", "slime", "slip", "slit", "sloe", "slog", "slop", "slot", "slow", "slug", "slum", "slur", "sly", "smack", "small", "smart", "smash", "smell", "smelt", "smile", "smirk", "smith", "smock", "smoke", "smoky", "smug", "smut", "snack", "snag", "snail", "snake", "snap", "snare", "snarl", "snatch", "sneak", "sneer", "snide", "sniff", "snip", "snipe", "snob", "snoop", "snore", "snort", "snout", "snow", "snub", "snug", "soak", "soap", "soar", "sob", "sock", "soda", "sofa", "soft", "soil", "sold", "sole", "solo", "solve", "some", "song", "sons", "soon", "soot", "sop", "sore", "sort", "soul", "soup", "sour", "sown", "span", "spar", "spat", "spawn", "speak", "spear", "spec", "sped", "speed", "spell", "spend", "spent", "spice", "spill", "spin", "spine", "spire", "spite", "split", "spoil", "spoke", "sponge", "spoof", "spook", "spool", "spoon", "sport", "spot", "spout", "sprang", "spray", "spread", "spree", "sprig", "spring", "sprint", "spur", "spy", "squad", "squat", "squib", "squid", "stack", "staff", "stage", "stain", "stair", "stake", "stale", "stalk", "stall", "stamp", "stand", "stank", "staple", "star", "stare", "stark", "stars", "start", "stash", "state", "stave", "stay", "stead", "steak", "steal", "steam", "steel", "steep", "steer", "stem", "step", "stern", "stick", "stiff", "still", "sting", "stink", "stint", "stir", "stock", "stole", "stomp", "stone", "stood", "stool", "stoop", "stop", "store", "storm", "story", "stout", "stove", "strap", "straw", "stray", "streak", "stream", "street", "stress", "stretch", "strew", "stride", "strike", "string", "strip", "stripe", "stroke", "stroll", "strong", "strut", "stuck", "stud", "study", "stuff", "stump", "stun", "stung", "stunk", "stunt", "style", "suave", "sub", "such", "suck", "sued", "sues", "sugar", "suit", "suite", "sulky", "sullen", "sum", "sun", "sung", "sunk", "sunny", "super", "supper", "sure", "surf", "surge", "surly", "survey", "swab", "swag", "swam", "swamp", "swan", "swap", "swarm", "sway", "swear", "sweat", "sweep", "sweet", "swell", "swept", "swift", "swim", "swine", "swing", "swipe", "swirl", "switch", "swore", "sworn", "swum", "swung",
  "table", "tack", "tacky", "tact", "tail", "take", "tale", "talk", "tall", "tame", "tank", "tape", "taps", "tare", "tarn", "tarp", "tart", "task", "taste", "tasty", "tat", "tats", "taunt", "taut", "tax", "taxi", "tea", "teach", "teak", "teal", "team", "tear", "teas", "tease", "tech", "ted", "teem", "teen", "tell", "temp", "tend", "tent", "term", "tern", "test", "text", "than", "thank", "that", "thaw", "the", "thee", "them", "then", "they", "thick", "thief", "thigh", "thin", "thing", "think", "third", "thorn", "those", "thou", "three", "threw", "throb", "throne", "throng", "throw", "thrum", "thumb", "thump", "thus", "tick", "tide", "tidy", "tie", "tier", "ties", "tiger", "tight", "tile", "till", "tilt", "time", "tin", "tinge", "tint", "tiny", "tip", "tips", "tire", "tired", "tires", "tissue", "toad", "toast", "today", "toe", "toes", "toil", "told", "toll", "tom", "tomb", "tome", "ton", "tone", "tong", "tons", "tool", "toot", "top", "tops", "torch", "tore", "torn", "tort", "toss", "tot", "total", "touch", "tough", "tour", "tout", "tow", "towel", "tower", "town", "toy", "toys", "trace", "track", "trade", "trail", "train", "trait", "tram", "trap", "trash", "tray", "tread", "treat", "tree", "trek", "trend", "tress", "trial", "tribe", "trick", "tried", "tries", "trim", "trio", "trip", "trod", "troop", "trot", "trout", "troy", "true", "truly", "trump", "trunk", "trust", "truth", "try", "tub", "tube", "tuck", "tuff", "tuft", "tug", "tugs", "tulip", "tumble", "tuna", "tune", "tunic", "turf", "turn", "tusk", "tutor", "tutu", "twig", "twin", "twine", "twirl", "twist", "twitch", "two", "type",
  "ugly", "ulcer", "ultra", "ump", "unable", "uncle", "under", "undo", "undue", "unify", "union", "unit", "unite", "unity", "until", "unto", "upon", "upper", "upset", "urban", "urge", "urged", "urges", "urn", "us", "use", "used", "user", "uses", "usher", "usual", "utter",
  "vague", "vain", "vale", "valid", "value", "valve", "vamp", "van", "vane", "vans", "vapor", "vary", "vase", "vast", "vat", "vault", "veal", "vee", "veil", "vein", "velvet", "vent", "verb", "verge", "verse", "very", "vest", "vet", "veto", "via", "vial", "vice", "video", "view", "vigor", "vile", "villa", "vine", "vinyl", "viola", "viper", "viral", "visa", "vise", "visit", "visor", "vista", "vivid", "vocal", "vodka", "voice", "void", "volt", "vote", "vow", "vows",
  "wade", "wage", "wagon", "waif", "wail", "waist", "wait", "wake", "wale", "walk", "wall", "walnut", "wand", "wane", "want", "ward", "ware", "warm", "warn", "warp", "wart", "wash", "wasp", "waste", "watch", "water", "watt", "wave", "wavy", "wax", "waxed", "waxes", "way", "ways", "weak", "weal", "wealth", "wean", "wear", "weary", "weave", "web", "wed", "wedge", "weed", "week", "weep", "weird", "well", "went", "wept", "were", "west", "wet", "whale", "wham", "what", "wheat", "wheel", "whelp", "when", "where", "which", "whiff", "while", "whim", "whine", "whip", "whir", "whirl", "whisk", "white", "who", "whole", "whom", "whose", "why", "wick", "wide", "widow", "width", "wield", "wife", "wild", "will", "wilt", "wily", "win", "wind", "wine", "wing", "wink", "win", "wino", "wins", "wipe", "wire", "wiry", "wise", "wish", "wisp", "with", "wits", "woe", "woke", "wolf", "woman", "women", "won", "wonder", "wood", "wool", "word", "wore", "work", "world", "worm", "worn", "worry", "worse", "worst", "worth", "wound", "woven", "wrap", "wreck", "wren", "wrist", "write", "wrong", "wrote", "wry",
  "yacht", "yak", "yam", "yank", "yard", "yarn", "yaw", "yawn", "year", "yeast", "yell", "yellow", "yelp", "yes", "yet", "yield", "yoga", "yoke", "yolk", "yon", "you", "young", "your", "youth",
  "zany", "zap", "zeal", "zebra", "zen", "zero", "zest", "zig", "zinc", "zip", "zone", "zoo", "zoom",
]);

// Letter values, like the tiles on a market stall: rare letters pay more.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// Deal a fresh rack of 7 letters: weighted so vowels show up often enough to play.
export function dealRack(random) {
  const bag = "AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ";
  const rack = [];
  for (let i = 0; i < 7; i++) rack.push(bag[Math.floor(random() * bag.length)]);
  return rack;
}

export function wordValue(word, golden) {
  let total = 0;
  for (const ch of word) total += LETTER_VALUES[ch] ?? 1;
  if (golden && word.includes(golden)) total += LETTER_VALUES[golden] ?? 1;
  return total;
}

export function sharesLetter(a, b) {
  return [...a].some((ch) => b.includes(ch));
}

// Can this word be built from the rack, using each tile at most once?
export function canSpell(word, rack) {
  const left = [...rack];
  for (const ch of word) {
    const i = left.indexOf(ch);
    if (i < 0) return false;
    left.splice(i, 1);
  }
  return true;
}

export function isWord(word) {
  return word.length >= 3 && word.length <= 7 && WORDS.has(word.toLowerCase());
}
