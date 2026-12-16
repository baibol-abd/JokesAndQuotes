const CONFIG = {
  JOKE_API_KEY: "YOUR_JOKE_API_KEY_HERE",
  QUOTE_API_KEY: "YOUR_QUOTE_API_KEY_HERE",
  JOKE_URL:
    "https://v2.jokeapi.dev/joke/Any?lang=ru&blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single",
  QUOTE_URL: "https://dummyjson.com/quotes/random",
};

const FALLBACK_JOKES = [
  "Мой план на сегодня — не строить планов. Пока всё по плану.",
  "Я не ленивый, я в энергосберегающем режиме.",
  "Работа не волк. В лес не убежит. Но лучше её не трогать.",
  "Сон — это лучшее лекарство. Жаль, что его нельзя купить в аптеке.",
];

const ALL_QUOTES = [
  {
    text: "«Путь в тысячу ли начинается с первого шага.»",
    author: "— Лао-цзы",
    category: "motivation",
    color: "var(--card-lavender)",
  },
  {
    text: "«Я могу устоять против всего, кроме искушения.»",
    author: "— Оскар Уайльд",
    category: "humor",
    color: "var(--card-peach)",
  },
  {
    text: "«Пока мы откладываем жизнь, она проходит.»",
    author: "— Сенека",
    category: "life",
    color: "var(--card-green)",
  },
  {
    text: "«Делай сегодня то, что другие не хотят, завтра будешь жить так, как другие не могут.»",
    author: "— Джаред Лето",
    category: "motivation",
    color: "var(--card-lavender)",
  },
  {
    text: "«Всё, что нас не убивает, делает нас смешнее.»",
    author: "— Народная мудрость",
    category: "humor",
    color: "var(--card-peach)",
  },
];

const MOODS = {
  happy: {
    label: "ДЛЯ ТВОЕГО «ВЕСЕЛО»",
    text: "Счастье — это когда будильник зазвонил, а тебе никуда не надо.",
  },
  neutral: {
    label: "ДЛЯ ТВОЕГО «НОРМАЛЬНО»",
    text: "Иногда лучший план — это просто выспаться и никуда не спешить.",
  },
  sad: {
    label: "ДЛЯ ТВОЕГО «ГРУСТНО»",
    text: "«Даже самая длинная ночь заканчивается, и наступает рассвет.» — Виктор Гюго",
  },
};

const THEMES = ["light", "dark", "bright"];
const THEME_NAMES = { light: "Светлая", dark: "Темная", bright: "Яркая" };
const THEME_ICONS = {
  light:
    '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
  dark: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  bright:
    '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
};

let currentTheme = "light";

function getSavedTheme() {
  try {
    const saved = localStorage.getItem("theme");
    return THEMES.includes(saved) ? saved : "light";
  } catch (e) {
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
}

function applyTheme(theme) {
  if (!THEMES.includes(theme)) theme = "light";
  currentTheme = theme;

  if (theme === "light") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", theme);
  }

  const textEl = document.getElementById("themeText");
  if (textEl) textEl.textContent = THEME_NAMES[theme];

  const iconEl = document.getElementById("themeIcon");
  if (iconEl) iconEl.innerHTML = THEME_ICONS[theme];

  saveTheme(theme);
}

function cycleTheme() {
  const idx = THEMES.indexOf(currentTheme);
  const next = THEMES[(idx + 1) % THEMES.length];
  applyTheme(next);
}

async function fetchJoke() {
  const jokeElement = document.getElementById("jokeText");
  jokeElement.innerText = "Загрузка...";

  try {
    const response = await fetch(CONFIG.JOKE_URL);
    if (!response.ok) throw new Error("API Error");
    const data = await response.json();
    jokeElement.innerText = data.joke;
  } catch (error) {
    const randomJoke =
      FALLBACK_JOKES[Math.floor(Math.random() * FALLBACK_JOKES.length)];
    jokeElement.innerText = randomJoke;
  }
}

function fetchRandomQuoteToHero() {
  const randomQuote = ALL_QUOTES[Math.floor(Math.random() * ALL_QUOTES.length)];
  const note = document.getElementById("heroNote");
  note.innerText = randomQuote.text + " " + randomQuote.author;
  note.style.color = "var(--text)";
  setTimeout(() => {
    note.style.color = "var(--text-muted)";
  }, 2000);
}

function renderQuotes(filter = "all") {
  const grid = document.getElementById("quotesGrid");
  grid.innerHTML = "";

  const filtered =
    filter === "all"
      ? ALL_QUOTES
      : ALL_QUOTES.filter((q) => q.category === filter);

  filtered.slice(0, 3).forEach((quote, index) => {
    const q = filtered[index % filtered.length] || quote;
    const card = document.createElement("div");
    card.className = "quote-card";
    card.style.background = q.color;
    card.innerHTML = `
          <div>
              <div class="quote-category">${getCategoryName(q.category)}</div>
              <button class="copy-btn" onclick="copySpecificText(this)" title="Скопировать">
                  <svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </button>
              <div class="quote-text">${q.text}</div>
          </div>
          <div class="quote-author">${q.author}</div>
      `;
    card
      .querySelector(".copy-btn")
      .setAttribute("data-copy", `${q.text} ${q.author}`);
    grid.appendChild(card);
  });
}

function getCategoryName(cat) {
  const names = { motivation: "МОТИВАЦИЯ", humor: "ЮМОР", life: "ЖИЗНЬ" };
  return names[cat] || "ЦИТАТА";
}

function filterQuotes(category, btn) {
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderQuotes(category);
}

function setMood(mood, btn) {
  document
    .querySelectorAll(".mood-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  document.getElementById("moodResultLabel").innerText = MOODS[mood].label;
  document.getElementById("moodResultText").innerText = MOODS[mood].text;
}

function shareMood() {
  const text = document.getElementById("moodResultText").innerText;
  if (navigator.share) {
    navigator.share({ title: "Шутки и цитаты", text: text });
  } else {
    copyToClipboard(text);
    alert("Текст скопирован в буфер обмена!");
  }
}

function copyText(elementId) {
  const text = document.getElementById(elementId).innerText;
  copyToClipboard(text);
}

function copySpecificText(btn) {
  const text = btn.getAttribute("data-copy");
  copyToClipboard(text);

  const originalHtml = btn.innerHTML;
  btn.innerHTML =
    '<svg viewBox="0 0 24 24" stroke="green"><polyline points="20 6 9 17 4 12"/></svg>';
  setTimeout(() => {
    btn.innerHTML = originalHtml;
  }, 2000);
}

function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {})
    .catch((err) => {
      console.error("Ошибка копирования: ", err);
    });
}

document.addEventListener("DOMContentLoaded", () => {
  currentTheme = getSavedTheme();
  applyTheme(currentTheme);

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", cycleTheme);
  }

  renderQuotes("all");
});