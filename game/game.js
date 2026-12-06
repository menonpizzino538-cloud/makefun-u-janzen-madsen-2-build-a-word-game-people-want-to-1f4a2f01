// Wordlink Market: five days at the letter market.
// Each day the player gets 7 letters and may sell up to 3 words.
// The chain rule: a word after the first must share a letter with the
// word before it. Linked words pay double; a cold word pays half and
// breaks the chain. One golden letter a day is worth double points.
import { dealRack, wordValue, sharesLetter, canSpell, isWord } from "./words.js";

const DAYS = 5;
const WORDS_PER_DAY = 3;

const state = {
  day: 1,
  score: 0,
  rack: [],
  used: [],
  current: [],
  golden: null,
  sales: [],
  previous: null,
  over: false,
};

const $ = (id) => document.getElementById(id);

function random() {
  return Math.random();
}

function startDay(day) {
  state.day = day;
  state.rack = dealRack(random);
  state.used = state.rack.map(() => false);
  state.current = [];
  state.sales = [];
  state.previous = null;
  state.golden = state.rack[Math.floor(random() * state.rack.length)];
  render();
}

function render() {
  $("dayLabel").textContent = `Day ${state.day} of ${DAYS}`;
  $("scoreLabel").textContent = `Coins: ${state.score}`;
  $("chainLabel").textContent = state.previous
    ? `Chain: ${state.previous} → ?`
    : "Chain: —";
  const rackEl = $("rack");
  rackEl.innerHTML = "";
  state.rack.forEach((letter, i) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile" + (state.used[i] ? " used" : "") + (letter === state.golden ? " golden" : "");
    tile.textContent = letter;
    tile.disabled = state.used[i];
    tile.addEventListener("click", () => pickTile(i));
    rackEl.appendChild(tile);
  });
  $("current").textContent = "Your word: " + (state.current.join("") || "—");
  $("nextDayBtn").disabled = state.sales.length < WORDS_PER_DAY;
  const salesEl = $("sales");
  salesEl.innerHTML = "";
  for (const sale of state.sales) {
    const li = document.createElement("li");
    li.textContent = `${sale.word} — ${sale.coins} coins${sale.linked ? " (linked ×2)" : sale.cold ? " (cold ×½)" : ""}`;
    li.className = sale.linked ? "linked" : sale.cold ? "cold" : "";
    salesEl.appendChild(li);
  }
}

function pickTile(i) {
  if (state.used[i] || state.current.length >= 7) return;
  state.used[i] = true;
  state.current.push(state.rack[i]);
  render();
}

function clearCurrent() {
  state.used = state.rack.map(() => false);
  state.current = [];
  render();
}

function sellWord() {
  const word = state.current.join("");
  const feedback = $("feedback");
  if (word.length < 3) {
    feedback.textContent = "Too short — a word needs at least 3 letters.";
    return;
  }
  if (!canSpell(word, state.rack)) {
    feedback.textContent = "Those letters are not on your rack.";
    return;
  }
  if (!isWord(word)) {
    feedback.textContent = `"${word}" is not in the market dictionary. Try another word.`;
    return;
  }
  if (state.sales.some((s) => s.word === word)) {
    feedback.textContent = `You already sold "${word}" today.`;
    return;
  }
  let coins = wordValue(word, state.golden);
  let linked = false;
  let cold = false;
  if (state.previous) {
    if (sharesLetter(word, state.previous)) {
      coins *= 2;
      linked = true;
    } else {
      coins = Math.max(1, Math.floor(coins / 2));
      cold = true;
    }
  }
  state.score += coins;
  state.sales.push({ word, coins, linked, cold });
  state.previous = word;
  clearCurrent();
  feedback.textContent = linked
    ? `"${word}" links to the chain — double pay, ${coins} coins!`
    : cold
      ? `"${word}" breaks the chain — half pay, ${coins} coins.`
      : `"${word}" sold for ${coins} coins.`;
  if (state.sales.length >= WORDS_PER_DAY) {
    feedback.textContent += " Day done — move to the next day.";
  }
  render();
}

function nextDay() {
  if (state.day >= DAYS) {
    endGame();
    return;
  }
  startDay(state.day + 1);
}

function brokerTitle(score) {
  if (score >= 220) return "Market Magnate";
  if (score >= 170) return "Word Broker";
  if (score >= 120) return "Stall Keeper";
  if (score >= 70) return "Letter Peddler";
  return "Window Shopper";
}

function endGame() {
  state.over = true;
  $("board").classList.add("hidden");
  $("over").classList.remove("hidden");
  $("finalScore").textContent = `You closed the market with ${state.score} coins.`;
  $("finalTitle").textContent = `Your title: ${brokerTitle(state.score)}.`;
}

function shuffleRack() {
  // Rearrange the unused tiles; used tiles stay used.
  const free = state.rack.map((letter, i) => ({ letter, i })).filter((t) => !state.used[t.i]);
  for (let i = free.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [free[i], free[j]] = [free[j], free[i]];
  }
  free.forEach((t, k) => { state.rack[t.i] = free[k].letter; });
  render();
}

$("startBtn").addEventListener("click", () => {
  $("howto").classList.add("hidden");
  $("board").classList.remove("hidden");
  startDay(1);
});
$("sellBtn").addEventListener("click", sellWord);
$("clearBtn").addEventListener("click", clearCurrent);
$("shuffleBtn").addEventListener("click", shuffleRack);
$("nextDayBtn").addEventListener("click", nextDay);
$("againBtn").addEventListener("click", () => {
  state.score = 0;
  state.over = false;
  $("over").classList.add("hidden");
  $("board").classList.remove("hidden");
  startDay(1);
});

// Demo states for screenshots (?demo=howto | mid | end): the game renders
// its own screens, so a screenshot shows the real game in that state.
const demo = new URLSearchParams(location.search).get("demo");
if (demo === "mid") {
  $("howto").classList.add("hidden");
  $("board").classList.remove("hidden");
  state.day = 3;
  state.score = 96;
  state.rack = ["S", "T", "A", "R", "E", "L", "M"];
  state.used = [false, false, true, false, false, false, true];
  state.golden = "A";
  state.previous = "LATE";
  state.sales = [
    { word: "STARE", coins: 12, linked: false, cold: false },
    { word: "LATE", coins: 16, linked: true, cold: false },
  ];
  state.current = ["M", "A"];
  render();
  $("feedback").textContent = "Building M A … — link it to LATE to double the pay.";
} else if (demo === "end") {
  $("howto").classList.add("hidden");
  $("board").classList.add("hidden");
  $("over").classList.remove("hidden");
  $("finalScore").textContent = "You closed the market with 186 coins.";
  $("finalTitle").textContent = "Your title: Word Broker.";
}
