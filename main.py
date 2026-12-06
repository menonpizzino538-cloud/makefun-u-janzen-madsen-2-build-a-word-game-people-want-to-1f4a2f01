#!/usr/bin/env python3
"""Wordlink Market -- a terminal word game.

You are a word broker at a five-day letter market. Each day you are dealt
a rack of seven letters. Form real words from the rack, bank the points,
and keep the chain alive: within a day, every word after the first must
share at least one letter with the word before it. Linked words pay
double; a cold word (one that shares nothing) pays half and snaps the
chain. Each new day starts a fresh chain.

Golden letter: one letter per day is golden and worth double.
Rack clear: use all seven rack letters in one word for +25.
Buy a letter: once per day you may spend 8 points to swap one rack
letter for a fresh one (interactive play only).

Play:  python3 main.py
Demo:  python3 main.py --demo        (fixed racks, fixed words, same output every run)
Seeded: python3 main.py --seed 42

Standard library only. No network. No files read or written.
"""

import argparse
import random
import sys

LETTER_VALUES = {
    "A": 1, "B": 3, "C": 3, "D": 2, "E": 1, "F": 4, "G": 2, "H": 4,
    "I": 1, "J": 8, "K": 5, "L": 1, "M": 3, "N": 1, "O": 1, "P": 3,
    "Q": 10, "R": 1, "S": 1, "T": 1, "U": 1, "V": 4, "W": 4, "X": 8,
    "Y": 4, "Z": 10,
}

# Curated built-in dictionary (no external word list needed).
WORDS = {
    "ACT", "ACE", "AGE", "AID", "AIM", "AIR", "ALE", "ALL", "AND",
    "ANT", "APE", "APT", "ARC", "ARE", "ARM", "ART", "ASH", "ASK",
    "BAD", "BAG", "BAN", "BAR", "BAT", "BAY", "BEA", "BED", "BEE",
    "BEG", "BET", "BID", "BIG", "BIN", "BIT", "BOW", "BOX", "BOY",
    "BRAIN", "BREAD", "BRICK", "BRIGHT", "BROOK", "BROWN",
    "CAKE", "CALM", "CAMP", "CAN", "CAP", "CAR", "CARD", "CARE",
    "CAT", "CATCH", "CHAIN", "CHAIR", "CHALK", "CHARM", "CHEAP",
    "CHESS", "CHIEF", "CHILD", "CHIN", "CHIP", "CHOIR", "CLAIM",
    "CLAP", "CLAW", "CLAY", "CLEAN", "CLEAR", "CLEVER", "CLIMB",
    "CLOCK", "CLOSE", "CLOUD", "CLUE", "COAT", "CODE", "COIN",
    "COLD", "COMB", "COME", "COOK", "COOL", "COPE", "CORN", "COST",
    "COW", "CRAB", "CREAM", "CREEK", "CREW", "CRY", "CUP", "CURE",
    "DANCE", "DARE", "DARK", "DATE", "DAWN", "DAY", "DEAL", "DEAR",
    "DEED", "DEEP", "DEER", "DEN", "DESK", "DIAL", "DICE", "DID",
    "DIE", "DIG", "DIM", "DIN", "DIP", "DIRT", "DISH", "DIVE",
    "DOG", "DOLL", "DONE", "DOOR", "DOT", "DRAIN", "DRAW", "DREAM",
    "DRESS", "DRIFT", "DRILL", "DRINK", "DRIVE", "DROP", "DRUM",
    "DRY", "DUCK", "DUE", "DUST",
    "EACH", "EAR", "EARN", "EAST", "EAT", "ECHO", "EDGE", "EGG",
    "EIGHT", "ELBOW", "ELK", "ELM", "ELSE", "END", "ENGINE", "EVEN",
    "EVER", "EVERY", "EYE",
    "FACE", "FACT", "FADE", "FAIL", "FAIR", "FAITH", "FALL", "FAME",
    "FAN", "FAR", "FARM", "FAST", "FAT", "FEAR", "FEED", "FEEL",
    "FEET", "FELL", "FELT", "FENCE", "FERN", "FERRY", "FEW", "FIELD",
    "FIG", "FILL", "FILM", "FIND", "FINDER", "FINE", "FINGER", "FINISH",
    "FIRE", "FIRM", "FIRST", "FISH", "FIT", "FIVE", "FIX", "FLAG",
    "FLAME", "FLAT", "FLEET", "FLEW", "FLIGHT", "FLOAT", "FLOOD",
    "FLOOR", "FLOW", "FLOWER", "FLY", "FOG", "FOLD", "FOLK", "FOND",
    "FOOD", "FOOL", "FOOT", "FORD", "FOREST", "FORK", "FORM", "FORT",
    "FOUND", "FOX", "FRAME", "FREE", "FRESH", "FRIEND", "FROG",
    "FROM", "FRONT", "FROST", "FRUIT", "FUEL", "FULL", "FUN",
    "GAIN", "GAME", "GAP", "GARDEN", "GAS", "GATE", "GAVE", "GAY",
    "GEM", "GET", "GIFT", "GIRL", "GIVE", "GLAD", "GLASS", "GLEAM",
    "GLIDE", "GLOW", "GOAL", "GOAT", "GOLD", "GONE", "GOOD", "GOT",
    "GRAB", "GRADE", "GRAIN", "GRAND", "GRAPE", "GRASS", "GREAT",
    "GREEN", "GREW", "GRID", "GRIN", "GRIP", "GROW", "GUARD",
    "GUESS", "GUEST", "GUIDE", "GULF", "GUM",
    "HABIT", "HAIR", "HALL", "HAND", "HANG", "HAPPY", "HARD",
    "HARM", "HAT", "HATE", "HAVE", "HAWK", "HAY", "HEAD", "HEAL",
    "HEAR", "HEART", "HEAT", "HEEL", "HELD", "HELL", "HELP", "HEN",
    "HER", "HERD", "HERE", "HERO", "HIDE", "HIGH", "HILL", "HIM",
    "HINT", "HIP", "HIRE", "HIS", "HIT", "HOLD", "HOLE", "HOLY",
    "HOME", "HONEST", "HONEY", "HOOK", "HOPE", "HORN", "HORSE",
    "HOST", "HOT", "HOUR", "HOUSE", "HOW", "HUGE", "HUNT", "HURT",
    "ICE", "IDEA", "ILL", "INCH", "INK", "INN", "INTO", "IRON",
    "ISLE",
    "JAM", "JAR", "JAW", "JAY", "JET", "JOB", "JOIN", "JOKE", "JOY",
    "JUMP", "JUNE", "JUST",
    "KEEN", "KEEP", "KEPT", "KEY", "KICK", "KID", "KILL", "KIND",
    "KING", "KISS", "KIT", "KNEE", "KNEW", "KNIFE", "KNOCK", "KNOW",
    "LACE", "LACK", "LADY", "LAKE", "LAMB", "LAMP", "LAND", "LANE",
    "LAP", "LATE", "LAUGH", "LAW", "LAY", "LAZY", "LEAD", "LEAF",
    "LEARN", "LEAST", "LEATHER", "LEAVE", "LED", "LEFT", "LEG",
    "LEND", "LENT", "LESS", "LET", "LEVEL", "LIFE", "LIFT", "LIGHT",
    "LIKE", "LILY", "LIME", "LINE", "LINK", "LION", "LIP", "LIST",
    "LIVE", "LOAD", "LOAN", "LOCK", "LOG", "LONG", "LOOK", "LOOSE",
    "LORD", "LOSE", "LOSS", "LOST", "LOT", "LOUD", "LOVE", "LOW",
    "LUCK", "LUNCH",
    "MAD", "MADE", "MAGIC", "MAIL", "MAIN", "MAKE", "MALE", "MAN",
    "MANY", "MAP", "MARCH", "MARK", "MASS", "MASTER", "MAT", "MATCH",
    "MAY", "MEAL", "MEAN", "MEANT", "MEAT", "MEET", "MELT", "MEN",
    "MEND", "MENU", "MERRY", "MESS", "MET", "MICE", "MID", "MIGHT",
    "MILD", "MILE", "MILK", "MILL", "MIND", "MINE", "MINT", "MISS",
    "MIST", "MIX", "MODE", "MODEL", "MOMENT", "MONEY", "MONTH",
    "MOON", "MORE", "MORN", "MOST", "MOTHER", "MOTOR", "MOUNT",
    "MOUSE", "MOUTH", "MOVE", "MOVIE", "MUCH", "MUD", "MUSIC",
    "MUST", "MY",
    "NAIL", "NAME", "NEAR", "NEAT", "NECK", "NEED", "NEST", "NET",
    "NEVER", "NEW", "NEWS", "NEXT", "NICE", "NIGHT", "NINE", "NO",
    "NOBLE", "NOD", "NOISE", "NONE", "NOON", "NORTH", "NOSE", "NOTE",
    "NOTHING", "NOTICE", "NOW",
    "OAK", "OAR", "OAT", "OBEY", "OCEAN", "ODD", "OF", "OFF",
    "OFFER", "OFFICE", "OFTEN", "OIL", "OLD", "ON", "ONCE", "ONE",
    "ONLY", "OPEN", "OR", "ORANGE", "ORDER", "OTHER", "OUR", "OUT",
    "OVER", "OWE", "OWL", "OWN",
    "PACK", "PAGE", "PAIL", "PAIN", "PAINT", "PAIR", "PALE", "PAN",
    "PANE", "PANTS", "PAPER", "PARK", "PART", "PARTY", "PASS",
    "PAST", "PATH", "PAT", "PAY", "PEACE", "PEACH", "PEAK", "PEAR",
    "PEARL", "PEARLS", "PEN", "PENCIL", "PEOPLE", "PER", "PET",
    "PICK", "PIECE", "PIG", "PILE", "PIN", "PINE", "PINK", "PIPE",
    "PIT", "PITCH", "PLACE", "PLAIN", "PLAN", "PLANE", "PLANT",
    "PLATE", "PLAY", "PLEASE", "PLENTY", "PLOT", "PLOW", "PLUM",
    "PLUS", "POCKET", "POEM", "POET", "POINT", "POKE", "POLE", "POLICE",
    "POLISH", "POND", "POOL", "POOR", "POP", "PORT", "POSE", "POST",
    "POT", "POUND", "POUR", "POWDER", "POWER", "PRAISE", "PRAY",
    "PRESS", "PRETTY", "PRICE", "PRIDE", "PRIEST", "PRINCE", "PRINT",
    "PRIZE", "PROUD", "PROVE", "PULL", "PUMP", "PUNCH", "PURE",
    "PURSE", "PUSH", "PUT",
    "QUEEN", "QUICK", "QUIET", "QUIT", "QUITE",
    "RACE", "RACK", "RADIO", "RAGE", "RAIL", "RAIN", "RAISE", "RAN",
    "RANGE", "RANK", "RAPID", "RARE", "RAT", "RATE", "RATHER", "RAW",
    "RAY", "REACH", "READ", "READY", "REAL", "REALM", "REAP", "REAR",
    "REASON", "REBEL", "RED", "REED", "REEL", "REIGN", "REIN", "REST",
    "RICE", "RICH", "RIDE", "RIDGE", "RIFLE", "RIGHT", "RING",
    "RIPE", "RISE", "RISK", "RIVER", "ROAD", "ROAR", "ROAST", "ROBE",
    "ROBIN", "ROCK", "RODE", "ROLL", "ROOF", "ROOM", "ROOT", "ROPE",
    "ROSE", "ROUGH", "ROUND", "ROUTE", "ROW", "ROYAL", "RUB", "RUDE",
    "RULE", "RUN", "RUSH", "RUST",
    "SAD", "SAFE", "SAID", "SAIL", "SAINT", "SALE", "SALT", "SAME",
    "SAND", "SANG", "SANK", "SAP", "SAT", "SAVE", "SAW", "SAY",
    "SCALE", "SCARE", "SCENE", "SCHOOL", "SCORE", "SEA", "SEAL",
    "SEARCH", "SEASON", "SEAT", "SECOND", "SECRET", "SEE", "SEED",
    "SEEK", "SEEM", "SEEN", "SELF", "SELL", "SEND", "SENT", "SET",
    "SETTLE", "SEVEN", "SEW", "SHADE", "SHAKE", "SHALL", "SHAME",
    "SHAPE", "SHARE", "SHARK", "SHARP", "SHE", "SHEEP", "SHEET",
    "SHELL", "SHINE", "SHIP", "SHIRT", "SHOCK", "SHOE", "SHONE",
    "SHOOK", "SHORE", "SHORT", "SHOT", "SHOULD", "SHOUT", "SHOW",
    "SHUT", "SICK", "SIDE", "SIGH", "SIGHT", "SIGN", "SILK", "SILL",
    "SILLY", "SILVER", "SINCE", "SING", "SINGLE", "SINK", "SIR", "SLIM",
    "SISTER", "SIT", "SITE", "SIX", "SIZE", "SKILL", "SKIN", "SKIP",
    "SKIRT", "SKY", "SLEEP", "SLICE", "SLIDE", "SLIGHT", "SLIP",
    "SLOPE", "SLOW", "SMALL", "SMART", "SMELL", "SMILE", "SMITH",
    "SMOKE", "SMOOTH", "SNAKE", "SNAP", "SNOW", "SO", "SOAP",
    "SOCK", "SOFT", "SOIL", "SOLD", "SOLE", "SOLID", "SOLVE", "SOME",
    "SON", "SONG", "SOON", "SORE", "SORT", "SOUL", "SOUND", "SOUP",
    "SOUR", "SOUTH", "SPACE", "SPARE", "SPARK", "SPEAK", "SPEED",
    "SPELL", "SPEND", "SPENT", "SPILL", "SPIN", "SPIRIT", "SPOKE",
    "SPOON", "SPORT", "SPOT", "SPRAY", "SPREAD", "SPRING", "SQUARE",
    "STABLE", "STAFF", "STAGE", "STAIR", "STAND", "STAPLE", "STAR",
    "STARE", "START", "STATE", "STATION", "STAY", "STEADY", "STEAL",
    "STEAM", "STEEL", "STEEP", "STEER", "STEM", "STEP", "STICK",
    "STILL", "STING", "STIR", "STOCK", "STONE", "STOOD", "STOP",
    "STORE", "STORM", "STORY", "STOVE", "STRAIGHT", "STRANGE",
    "STREAM", "STREET", "STRESS", "STRETCH", "STRING", "STRIP",
    "STRONG", "STRUCK", "STUDY", "STUFF", "STUMP", "STYLE", "SUCH",
    "SUDDEN", "SUFFER", "SUGAR", "SUIT", "SUMMER", "SUN", "SUPPER",
    "SURE", "SURFACE", "SURPRISE", "SWEEP", "SWEET", "SWELL",
    "SWIFT", "SWIM", "SWING", "SWORD",
    "TABLE", "TAIL", "TAKE", "TALE", "TALK", "TALL", "TAME", "TANK",
    "TAP", "TAPE", "TARGET", "TASK", "TASTE", "TAX", "TEA", "TEACH",
    "TEAM", "TEAR", "TEETH", "TELL", "TEMPER", "TEN", "TENT", "TERM",
    "TEST", "THAN", "THANK", "THAT", "THE", "THEIR", "THEM", "THEN",
    "THERE", "THESE", "THEY", "THICK", "THIN", "THING", "THINK",
    "THIRD", "THIS", "THORN", "THOSE", "THOUGH", "THOUGHT",
    "THOUSAND", "THREE", "THREW", "THROW", "THUMB", "THUS", "TIDE",
    "TIE", "TIGHT", "TILL", "TIME", "TIN", "TIRE", "TITLE", "TO",
    "TOAST", "TODAY", "TOE", "TOGETHER", "TOLD", "TOMORROW", "TONE",
    "TONGUE", "TONIGHT", "TOO", "TOOK", "TOOL", "TOOTH", "TOP",
    "TORE", "TORN", "TOTAL", "TOUCH", "TOUGH", "TOUR", "TOWARD",
    "TOWER", "TOWN", "TOY", "TRACE", "TRACK", "TRADE", "TRAIL",
    "TRAIN", "TRAP", "TRAPS", "TRAVEL", "TRAY", "TREAD", "TREAT",
    "TREE", "TREND", "TRIAL", "TRIBE", "TRICK", "TRIED", "TRIM",
    "TRIP", "TROOP", "TROUBLE", "TRUCK", "TRUE", "TRUNK", "TRUST",
    "TRUTH", "TRY", "TUBE", "TUNE", "TURN", "TWICE", "TWIN", "TWO",
    "TYPE",
    "UGLY", "UNDER", "UNIT", "UNTIL", "UP", "UPON", "UPPER", "USE",
    "USED", "USEFUL",
    "VALLEY", "VALUE", "VAN", "VAST", "VERY", "VESSEL", "VEST",
    "VIEW", "VILLAGE", "VISIT", "VOICE", "VOTE",
    "WAGE", "WAIST", "WAIT", "WAKE", "WALK", "WALL", "WANDER",
    "WANT", "WAR", "WARM", "WARN", "WASH", "WASTE", "WATCH", "WATER",
    "WAVE", "WAY", "WE", "WEAK", "WEALTH", "WEAR", "WEATHER",
    "WEAVE", "WEB", "WEEK", "WEEP", "WEIGH", "WELCOME", "WELL",
    "WENT", "WERE", "WEST", "WET", "WHAT", "WHEAT", "WHEEL", "WHEN",
    "WHERE", "WHICH", "WHILE", "WHISPER", "WHITE", "WHO", "WHOLE",
    "WHOM", "WHOSE", "WHY", "WIDE", "WIFE", "WILD", "WILL", "WIN",
    "WIND", "WINDOW", "WINE", "WING", "WINTER", "WIPE", "WIRE",
    "WISE", "WISH", "WITH", "WITHIN", "WITHOUT", "WOLF", "WOMAN",
    "WONDER", "WOOD", "WOOL", "WORD", "WORK", "WORLD", "WORM",
    "WORN", "WORRY", "WORSE", "WORST", "WORTH", "WOULD", "WOUND",
    "WRAP", "WRITE", "WRONG",
    "YARD", "YEAR", "YELLOW", "YES", "YET", "YOU", "YOUNG", "YOUR",
    "ZERO", "ZONE",
}

RANKS = [
    (0, "Apprentice Broker"),
    (60, "Journeyman Wordsmith"),
    (120, "Market Trader"),
    (200, "Word Broker"),
    (300, "Market Mogul"),
]

# Fixed demo script: racks, golden letters and words are chosen so every
# demo word is in WORDS, fits its rack, and links to the previous word.
DEMO_DAYS = [
    {"rack": "STARLEP", "golden": "R",
     "words": ["PEARLS", "STAPLE", "TRAP"]},
    {"rack": "BRAINED", "golden": "A",
     "words": ["BRAIN", "BREAD", "DRAIN"]},
    {"rack": "GLOWING", "golden": "G",
     "words": ["GLOW", "WING", "LONG"]},
    {"rack": "MUSICAL", "golden": "C",
     "words": ["MUSIC", "CLAIM", "CALM"]},
    {"rack": "FRIENDS", "golden": "E",
     "words": ["FRIEND", "FINDER", "SEND"]},
]


def letter_score(letter):
    return LETTER_VALUES[letter]


def fits_rack(word, rack):
    """True when the rack holds every letter of word, in count."""
    pool = list(rack)
    for ch in word:
        if ch not in pool:
            return False
        pool.remove(ch)
    return True


def score_word(word, golden, linked, previous):
    """Return (points, breakdown lines)."""
    base = 0
    lines = []
    for ch in word:
        value = LETTER_VALUES[ch]
        if ch == golden:
            value *= 2
            lines.append("  %s is golden: %d" % (ch, value))
        base += value
    points = base
    detail = "base %d" % base
    if len(word) >= 6:
        points += 10
        detail += " + long-word 10"
    if len(word) == 7:
        points += 15
        detail += " + rack-clear 15"
    if previous is None:
        detail += " (first word, chain starts)"
    elif linked:
        points *= 2
        detail += " x2 linked"
    else:
        points //= 2
        detail += " /2 cold word"
    lines.append("  %s -> %d points (%s)" % (word, points, detail))
    return points, lines


def rank_for(total):
    name = RANKS[0][1]
    for threshold, title in RANKS:
        if total >= threshold:
            name = title
    return name


def play_day(day_no, rack, golden, words, interactive, state):
    """Play one day. `words` is None for interactive input."""
    print("\n--- Day %d of 5 ---" % day_no)
    print("Rack: %s   Golden letter: %s (worth double)" % (
        " ".join(rack), golden))
    print("Link rule: each word after the first must share a letter")
    print("with the word before it, or it pays half and breaks the chain.")
    print("A new day starts a new chain: yesterday's word does not")
    print("have to link to today's rack.")
    # Each day starts a fresh chain -- racks change overnight, so asking
    # the first word of a new day to link to yesterday's word would be
    # unfair. The chain only has to hold within a day.
    state["previous"] = None
    state["chain"] = 0
    played = []
    if interactive:
        played = interactive_day(rack, golden, state)
    else:
        for word in words:
            ok, earned, lines = attempt(word, rack, golden, state)
            for line in lines:
                print(line)
            if ok:
                played.append(word)
                state["total"] += earned
                state["words"] += 1
                if len(word) > state["longest"]:
                    state["longest"] = len(word)
    print("Day %d total so far: %d points" % (day_no, state["total"]))
    return played


def attempt(word, rack, golden, state):
    """Validate and score one word. Returns (ok, points, lines)."""
    word = word.strip().upper()
    lines = []
    if not word:
        return False, 0, ["  (empty -- skipped)"]
    if len(word) < 3:
        return False, 0, ["  %s is too short (need 3+ letters)." % word]
    if word not in WORDS:
        return False, 0, ["  %s is not in the market dictionary." % word]
    if word in state["used"]:
        return False, 0, ["  %s was already played." % word]
    if not fits_rack(word, rack):
        return False, 0, ["  %s cannot be made from rack %s." % (word, rack)]
    previous = state["previous"]
    linked = True
    if previous is not None:
        linked = bool(set(word) & set(previous))
    points, lines = score_word(word, golden, linked, previous)
    if previous is not None and not linked:
        lines.insert(0, "  COLD WORD: %s shares no letter with %s -- half pay, chain broken."
                     % (word, previous))
    elif previous is not None:
        shared = sorted(set(word) & set(previous))
        lines.insert(0, "  LINKED by %s -- double pay!" % ", ".join(shared))
    state["used"].add(word)
    if linked:
        state["chain"] += 1
        if state["chain"] > state["best_chain"]:
            state["best_chain"] = state["chain"]
        state["previous"] = word
    else:
        state["chain"] = 1
        state["previous"] = word
    return True, points, lines


def interactive_day(rack, golden, state):
    played = []
    bought = False
    rack_list = list(rack)
    while len(played) < 3:
        prompt = ("Word %d/3 (or 'done', 'buy' to swap a letter for 8 pts): "
                  % (len(played) + 1))
        try:
            raw = input(prompt).strip()
        except (EOFError, KeyboardInterrupt):
            print("\nGoodbye -- the market closes early.")
            sys.exit(0)
        if raw.lower() in ("done", "pass", "quit", "q"):
            break
        if raw.lower() == "buy":
            if bought:
                print("  You already bought a letter today.")
                continue
            if state["total"] < 8:
                print("  You need 8 points to buy a letter (you have %d)."
                      % state["total"])
                continue
            try:
                old = input("  Which rack letter to swap out? ").strip().upper()
            except (EOFError, KeyboardInterrupt):
                print("\nGoodbye -- the market closes early.")
                sys.exit(0)
            if old not in rack_list:
                print("  %s is not in your rack." % old)
                continue
            fresh = random.choice([c for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                                   if c not in rack_list])
            rack_list.remove(old)
            rack_list.append(fresh)
            state["total"] -= 8
            bought = True
            print("  Swapped %s for %s. Rack is now %s."
                  % (old, fresh, " ".join(rack_list)))
            continue
        ok, earned, lines = attempt(raw, "".join(rack_list), golden, state)
        for line in lines:
            print(line)
        if ok:
            played.append(raw.strip().upper())
            state["total"] += earned
            state["words"] += 1
            if len(played[-1]) > state["longest"]:
                state["longest"] = len(played[-1])
    return played


def deal_rack(rng):
    letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    # Weight vowels a little so racks stay playable.
    pool = "AEIOU" * 2 + letters
    rack = "".join(rng.choice(pool) for _ in range(7))
    # Redraw until the rack can actually make a few dictionary words,
    # so no day starts as a dead rack. Falls back to the last draw.
    for _ in range(200):
        usable = sum(1 for w in WORDS
                     if len(w) >= 3 and fits_rack(w, rack))
        if usable >= 3:
            return rack
        rack = "".join(rng.choice(pool) for _ in range(7))
    return rack


def main(argv=None):
    parser = argparse.ArgumentParser(description="Wordlink Market")
    parser.add_argument("--demo", action="store_true",
                        help="run the fixed scripted game (deterministic)")
    parser.add_argument("--seed", type=int, default=None,
                        help="random seed for interactive racks")
    args = parser.parse_args(argv)

    print("=" * 52)
    print("  WORDLINK MARKET -- buy letters, link words, bank the chain")
    print("=" * 52)
    print("5 market days. 7 letters a day. Words of 3+ letters from the")
    print("rack, each linked to the one before it. Golden letter pays")
    print("double. Long words and rack clears earn bonuses.")
    print("Type 'done' to end a day early; 'buy' swaps one rack letter")
    print("for 8 points (once a day, interactive play only).")

    state = {"total": 0, "words": 0, "longest": 0, "used": set(),
             "previous": None, "chain": 0, "best_chain": 0}

    if args.demo:
        for i, day in enumerate(DEMO_DAYS, start=1):
            play_day(i, day["rack"], day["golden"], day["words"],
                     interactive=False, state=state)
    else:
        rng = random.Random(args.seed)
        for i in range(1, 6):
            rack = deal_rack(rng)
            golden = rng.choice(list(rack))
            play_day(i, rack, golden, None, interactive=True, state=state)

    print("\n" + "=" * 52)
    print("  MARKET CLOSED")
    print("  Words played: %d" % state["words"])
    print("  Longest word: %d letters" % state["longest"])
    print("  Best chain:   %d linked words" % state["best_chain"])
    print("  TOTAL SCORE:  %d points" % state["total"])
    print("  Rank:         %s" % rank_for(state["total"]))
    print("=" * 52)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
