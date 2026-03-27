/* EcoLifeTracker (school project) — vanilla JS, общ скрипт за няколко страници */

// ---------- Data (content) ----------

const ARTICLES = [
  {
    id: "air-1",
    category: "Въздух",
    title: "Замърсяване на въздуха: основни източници",
    summary: "Трафик, отопление и индустрия са сред най-честите източници на фини прахови частици.",
    details:
      "Фини прахови частици (PM2.5/PM10) влияят на здравето и качеството на живот. Намаляването на трафика, по-чистото отопление и мерки в индустрията са ключови стъпки.",
  },
  {
    id: "water-1",
    category: "Вода",
    title: "Замърсяване на водите: какво означава това?",
    summary: "Замърсяването включва химикали, пластмаси и отпадни води, които попадат в реки и морета.",
    details:
      "Решенията включват пречиствателни станции, контрол на отпадните води и намаляване на пластмасовите отпадъци чрез повторна употреба и рециклиране.",
  },
  {
    id: "bio-1",
    category: "Биоразнообразие",
    title: "Загуба на биоразнообразие: защо е проблем?",
    summary: "Изчезването на видове нарушава екосистемите и услугите, които те предоставят (опрашване, чиста вода и др.).",
    details:
      "Опазването на местообитания, устойчиво земеделие и ограничаване на замърсяването помагат да се запазят видове и екосистеми.",
  },
  {
    id: "climate-1",
    category: "Климат",
    title: "Климатични промени и парников ефект",
    summary: "Повишаването на температурата е свързано с емисии на парникови газове (CO₂, метан и др.).",
    details:
      "Енергийна ефективност, ВЕИ, устойчив транспорт и промени в потреблението са сред подходите за намаляване на емисиите.",
  },
  {
    id: "ngo-1",
    category: "НПО",
    title: "Как НПО кампаниите помагат локално?",
    summary: "Кампании за почистване, засаждане, образователни инициативи и граждански натиск за политики.",
    details:
      "Участието може да бъде чрез доброволчество, дарения или разпространяване на информация. В бъдеща версия: календар на събития/кампании.",
  },
  {
    id: "waste-1",
    category: "Отпадъци",
    title: "Рециклиране: как да започнем правилно?",
    summary: "Първо намали отпадъка, после сортирай правилно и използвай повторно, когато е възможно.",
    details:
      "Провери местните правила за разделно събиране. Почиствай опаковките, сплесквай пластмасите и избягвай смесването на различни материали.",
  },
];

const CONCEPTS = [
  {
    title: "Глобално затопляне",
    text: "Дългосрочно повишаване на средната температура на Земята, свързано с увеличени парникови газове.",
  },
  {
    title: "Въглероден отпечатък",
    text: "Количеството парникови газове, свързано с дадена дейност/продукт (често измерено като CO₂e).",
  },
  {
    title: "Рециклиране",
    text: "Процес на обработка на отпадъци, за да се превърнат в нови материали/продукти.",
  },
  {
    title: "Устойчиво потребление",
    text: "Избор на продукти и навици, които намаляват вредата за природата и ресурсите (по-малко, по-добре, по-дълго).",
  },
  {
    title: "Енергийна ефективност",
    text: "Използване на по-малко енергия за постигане на същия резултат. Включва LED лампи, енергоспестяващи уреди и добра изолация.",
  },
  {
    title: "Замърсяване на почвата",
    text: "Натрупване на токсични вещества в почвата от пестициди, тежки метали и промишлени отпадъци, което застрашава хранителната верига.",
  },
  {
    title: "Опазване на водите",
    text: "Мерки за защита на водните ресурси от замърсяване и прекомерно използване, включително пречистване, рециклиране и намаляване на консумацията.",
  },
  {
    title: "Кръгова икономика",
    text: "Икономически модел, при който ресурсите се използват максимално, отпадъците се минимизират и материалите се рециклират в затворен цикъл, вместо да се изхвърлят.",
  },
];

const QUIZ = [
  {
    id: "q1",
    question: "Кое най-добре описва „въглероден отпечатък“?",
    choices: [
      "Колко боклук изхвърляме за ден",
      "Количеството парникови газове, свързано с дейност или продукт",
      "Температурата в даден град",
    ],
    correctIndex: 1,
  },
  {
    id: "q2",
    question: "Коя стъпка е най-добра първа при намаляване на отпадъците?",
    choices: ["Рециклиране", "Намаляване на отпадъка", "Изгаряне на отпадъци"],
    correctIndex: 1,
  },
  {
    id: "q3",
    question: "Кое е пример за устойчиво потребление?",
    choices: ["Купуване на нови дрехи всяка седмица", "Поправка и повторна употреба", "Използване на еднократни продукти"],
    correctIndex: 1,
  },
  {
    id: "q4",
    question: "Какво означава „кръгова икономика\"?",
    choices: [
      "Икономика, базирана само на нови ресурси",
      "Модел, при който ресурсите се рециклират и използват максимално в затворен цикъл",
      "Икономика без производство",
    ],
    correctIndex: 1,
  },
  {
    id: "q5",
    question: "Кое е най-ефективно за намаляване на енергийния разход?",
    choices: [
      "Използване на стари лампи с нажежаема жичка",
      "Енергоспестяващи LED лампи и добра изолация",
      "Постоянно включени уреди",
    ],
    correctIndex: 1,
  },
  {
    id: "q6",
    question: "Защо замърсяването на почвата е проблем?",
    choices: [
      "Не влияе на нищо",
      "Застрашава хранителната верига и здравето на хората и животните",
      "Подобрява качеството на храната",
    ],
    correctIndex: 1,
  },
];

const CHALLENGES = [
  {
    id: "ch-walk",
    title: "Отиди пеша или с колело (1 ден)",
    description: "Избери активен транспорт вместо кола/такси за поне едно пътуване.",
    category: "Въздух",
    difficulty: "лесно",
  },
  {
    id: "ch-bottle",
    title: "Носи бутилка за многократна употреба",
    description: "Замени еднократните бутилки с една, която използваш ежедневно.",
    category: "Отпадъци",
    difficulty: "лесно",
  },
  {
    id: "ch-sort",
    title: "Разделно събиране (7 дни)",
    description: "Сортирай отпадъците у дома/в училище в продължение на седмица.",
    category: "Отпадъци",
    difficulty: "средно",
  },
  {
    id: "ch-shower",
    title: "По-кратък душ",
    description: "Намали времето за душ с 2–3 минути. Спестява вода и енергия.",
    category: "Вода",
    difficulty: "лесно",
  },
  {
    id: "ch-meatless",
    title: "Един ден без месо",
    description: "Пробвай растителен ден. Това често намалява въглеродния отпечатък.",
    category: "Климат",
    difficulty: "средно",
  },
  {
    id: "ch-plant",
    title: "Засади растение",
    description: "Засади цвете/дърво или помогни в училищна/локална инициатива.",
    category: "Биоразнообразие",
    difficulty: "средно",
  },
  {
    id: "ch-ngo",
    title: "Подкрепи НПО инициатива",
    description: "Сподели кампания или се включи като доброволец (дори за 1 час).",
    category: "НПО",
    difficulty: "трудно",
  },
];

const DIFFICULTY_POINTS = { лесно: 10, средно: 20, трудно: 30 };

const TIP_BY_CATEGORY = {
  Въздух: "Комбинирай ходене пеша с градски транспорт. Това често намалява трафика и емисиите.",
  Вода: "Затваряй водата при сапунисване/миене на зъби. Малка промяна, голям ефект във времето.",
  Отпадъци: "Започни с 1 навик: носи торбичка и бутилка за многократна употреба.",
  Климат: "Планирай храненията си и намалявай хранителните отпадъци — това също влияе на емисиите.",
  Биоразнообразие: "Избирай местни растения и избягвай излишни пестициди — подкрепя опрашителите.",
  НПО: "Провери локални кампании или училищни инициативи — участието е най-лесно, когато е близо.",
};

// ---------- API Client ----------

// API base URL - change if backend runs on different host/port
const API_BASE = window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1')
  ? 'http://localhost:5000'
  : window.location.origin; // Use same origin if served from Flask

async function apiCall(endpoint, method = 'GET', data = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for session
    };
    
    if (data && (method === 'POST' || method === 'PUT')) {
      options.body = JSON.stringify(data);
    }
    
    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const result = await response.json();
    
    if (!response.ok && response.status !== 200) {
      return { ok: false, message: result.message || 'Грешка при заявка.' };
    }
    
    return result;
  } catch (error) {
    console.error('API call error:', error);
    return { ok: false, message: 'Грешка при свързване със сървъра. Уверете се, че backend-ът работи.' };
  }
}

async function apiRegister(username, password) {
  return await apiCall('/api/auth/register', 'POST', { username, password });
}

async function apiLogin(username, password) {
  return await apiCall('/api/auth/login', 'POST', { username, password });
}

async function apiLogout() {
  return await apiCall('/api/auth/logout', 'POST');
}

async function apiGetCurrentUser() {
  const result = await apiCall('/api/auth/me', 'GET');
  return result.user || null;
}

async function apiCompleteChallenge(challengeId) {
  return await apiCall('/api/challenges/complete', 'POST', { challenge_id: challengeId });
}

async function apiGetProgress() {
  return await apiCall('/api/challenges/progress', 'GET');
}

async function apiGetStats() {
  return await apiCall('/api/stats/summary', 'GET');
}

async function apiResetProgress() {
  return await apiCall('/api/profile/reset', 'POST');
}

async function apiGetTip() {
  return await apiCall('/api/profile/tip', 'GET');
}

async function apiUpdateQuizBest(scorePercent) {
  return await apiCall('/api/quiz/update-best', 'POST', { score_percent: scorePercent });
}

// ---------- App state ----------

const state = {
  infoCategory: "Всички",
  infoSearch: "",
  currentUser: null, // full user object or null
};

function computeLevel(points) {
  if (points >= 200) return "Еко герой";
  if (points >= 120) return "Еко лидер";
  if (points >= 60) return "Еко приятел";
  if (points >= 20) return "Еко ученик";
  return "Начинаещ";
}

function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(notify._t);
  notify._t = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

// ---------- DOM helper ----------
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) node.setAttribute(k, "");
    else if (v !== false && v != null) node.setAttribute(k, String(v));
  });
  for (const c of children) node.append(c);
  return node;
}

// ---------- Auth ----------

function setAuthUI() {
  const status = document.getElementById("authStatus");
  const logoutBtn = document.getElementById("logoutBtn");
  if (!status || !logoutBtn) return;
  
  if (state.currentUser) {
    status.textContent = `Влязъл: ${state.currentUser.username}`;
    logoutBtn.hidden = false;
  } else {
    status.textContent = "Не сте в профил";
    logoutBtn.hidden = true;
  }
}

async function signIn(username, password) {
  const result = await apiLogin(username, password);
  if (result.ok && result.user) {
    state.currentUser = result.user;
    setAuthUI();
  }
  return result;
}

async function register(username, password) {
  const cleanName = String(username).trim();
  const result = await apiRegister(cleanName, password);
  if (result.ok && result.user) {
    state.currentUser = result.user;
    setAuthUI();
  }
  return result;
}

async function signOut() {
  await apiLogout();
  state.currentUser = null;
  setAuthUI();
}

async function resetCurrentUserProgress() {
  if (!state.currentUser) return;
  const result = await apiResetProgress();
  if (result.ok) {
    // Reload user data
    const user = await apiGetCurrentUser();
    if (user) {
      state.currentUser = user;
      setAuthUI();
    }
    notify("Данните са нулирани.");
  } else {
    notify(result.message || "Грешка при нулиране.");
  }
}

// ---------- Rendering: Home ----------

let progressCache = null;

async function getProgress() {
  try {
    const result = await apiGetProgress();
    if (result.ok !== false) {
      progressCache = result;
      return result;
    }
  } catch (error) {
    console.error('Error fetching progress:', error);
  }
  
  // Fallback if API fails
  const total = CHALLENGES.length;
  const list =
    state.currentUser && Array.isArray(state.currentUser.completedChallenges)
      ? state.currentUser.completedChallenges
      : [];
  const done = list.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
}

let tipCache = null;

async function getPersonalTip() {
  if (!state.currentUser) {
    return { title: "Влез в профила си", text: "Регистрирай се/влез и започни еко-предизвикателства, за да получиш персонализиран съвет." };
  }

  try {
    const result = await apiGetTip();
    if (result.ok !== false && result.title && result.text) {
      tipCache = result;
      return result;
    }
  } catch (error) {
    console.error('Error fetching tip:', error);
  }
  
  // Fallback if API fails
  const list = Array.isArray(state.currentUser.completedChallenges) ? state.currentUser.completedChallenges : [];
  const completed = new Set(list);
  const categories = Array.from(new Set(CHALLENGES.map((c) => c.category)));
  const counts = Object.fromEntries(categories.map((c) => [c, 0]));
  for (const ch of CHALLENGES) {
    if (completed.has(ch.id)) counts[ch.category] += 1;
  }
  let minCat = categories[0] ?? "Отпадъци";
  for (const cat of categories) {
    if (counts[cat] < counts[minCat]) minCat = cat;
  }

  return {
    title: `Фокус: ${minCat}`,
    text: TIP_BY_CATEGORY[minCat] ?? "Избери малка промяна, която можеш да повториш всеки ден.",
  };
}

async function renderHome() {
  const valueEl = document.getElementById("homeProgressValue");
  const totalEl = document.getElementById("homeProgressTotal");
  const barEl = document.getElementById("homeProgressBar");
  const tipTitleEl = document.getElementById("todayTipTitle");
  const tipTextEl = document.getElementById("todayTipText");
  if (!valueEl || !totalEl || !barEl || !tipTitleEl || !tipTextEl) return;

  const progress = await getProgress();
  valueEl.textContent = String(progress.done);
  totalEl.textContent = String(progress.total);
  barEl.style.width = `${progress.percent}%`;

  const tip = await getPersonalTip();
  tipTitleEl.textContent = tip.title;
  tipTextEl.textContent = tip.text;
}

// ---------- Rendering: Info ----------

function getInfoCategories() {
  const cats = Array.from(new Set(ARTICLES.map((a) => a.category)));
  cats.sort((a, b) => a.localeCompare(b, "bg"));
  return ["Всички", ...cats];
}

function renderInfoFilters() {
  const wrap = document.getElementById("infoFilters");
  if (!wrap) return;
  wrap.innerHTML = "";
  for (const cat of getInfoCategories()) {
    const btn = el("button", {
      type: "button",
      class: `chip ${cat === state.infoCategory ? "is-active" : ""}`,
      "data-cat": cat,
      text: cat,
      onclick: () => {
        state.infoCategory = cat;
        renderInfoFilters();
        renderArticles();
      },
    });
    wrap.append(btn);
  }
}

function articleMatchesSearch(article, q) {
  const query = q.trim().toLowerCase();
  if (!query) return true;
  const hay = `${article.title} ${article.summary} ${article.details}`.toLowerCase();
  return hay.includes(query);
}

function renderArticles() {
  const grid = document.getElementById("articlesGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = ARTICLES.filter((a) => (state.infoCategory === "Всички" ? true : a.category === state.infoCategory))
    .filter((a) => articleMatchesSearch(a, state.infoSearch));

  if (filtered.length === 0) {
    grid.append(
      el("div", { class: "empty card" }, [
        el("div", { class: "panel-title", text: "Няма резултати" }),
        el("div", { class: "muted", text: "Пробвай друг филтър или различно търсене." }),
      ]),
    );
    return;
  }

  for (const a of filtered) {
    const details = el("details", { class: "details" }, [
      el("summary", { class: "details-summary" }, [
        el("div", { class: "card-title", text: a.title }),
        el("div", { class: "muted", text: a.summary }),
        el("div", { class: "details-hint", text: "Научи повече" }),
      ]),
      el("div", { class: "details-body", text: a.details }),
    ]);

    const card = el("article", { class: "card article-card" }, [
      el("div", { class: "tag", text: a.category }),
      details,
    ]);
    grid.append(card);
  }
}

// ---------- Rendering: Academy ----------

function renderConcepts() {
  const list = document.getElementById("conceptsList");
  if (!list) return;
  list.innerHTML = "";
  for (const c of CONCEPTS) {
    const d = el("details", { class: "details" }, [
      el("summary", { class: "details-summary" }, [
        el("div", { class: "card-title", text: c.title }),
        el("div", { class: "muted", text: "Отвори за обяснение" }),
      ]),
      el("div", { class: "details-body", text: c.text }),
    ]);
    list.append(el("div", { class: "card" }, [d]));
  }
}

function renderQuiz() {
  const wrap = document.getElementById("quizQuestions");
  if (!wrap) return;
  wrap.innerHTML = "";
  for (const q of QUIZ) {
    const block = el("fieldset", { class: "quiz-q" }, [
      el("legend", { class: "quiz-legend", text: q.question }),
    ]);

    q.choices.forEach((choice, idx) => {
      const id = `${q.id}-${idx}`;
      block.append(
        el("label", { class: "radio" }, [
          el("input", { type: "radio", name: q.id, value: String(idx), id }),
          el("span", { text: choice }),
        ]),
      );
    });
    wrap.append(block);
  }
}

function gradeQuiz(form) {
  let correct = 0;
  for (const q of QUIZ) {
    const picked = form.elements[q.id]?.value;
    if (picked === String(q.correctIndex)) correct += 1;
  }
  const percent = QUIZ.length === 0 ? 0 : Math.round((correct / QUIZ.length) * 100);
  return { correct, total: QUIZ.length, percent };
}

async function updateQuizBest(percent) {
  if (!state.currentUser) return;
  const best = Math.max(state.currentUser.quizBestPercent ?? 0, percent);
  if (best === (state.currentUser.quizBestPercent ?? 0)) return;
  
  const result = await apiUpdateQuizBest(best);
  if (result.ok) {
    // Reload user data
    const user = await apiGetCurrentUser();
    if (user) {
      state.currentUser = user;
    }
  }
}

// ---------- Challenges ----------

function challengeIsDone(chId) {
  if (!state.currentUser) return false;
  const list = Array.isArray(state.currentUser.completedChallenges) ? state.currentUser.completedChallenges : [];
  return list.includes(chId);
}

function updateUserCompletedChallenges(completedIds) {
  if (state.currentUser) {
    state.currentUser.completedChallenges = completedIds;
  }
}

async function completeChallenge(chId) {
  // Always ensure session is restored before proceeding
  if (!state.currentUser) {
    await restoreSession();
  }
  
  // Double-check: if still null, the user is not logged in
  if (!state.currentUser) {
    notify("Първо влез в профила си, за да запазиш прогреса.");
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 500);
    return;
  }

  if (challengeIsDone(chId)) return;
  const ch = CHALLENGES.find((c) => c.id === chId);
  if (!ch) return;

  const result = await apiCompleteChallenge(chId);
  if (result.ok) {
    // Reload user data from API
    const user = await apiGetCurrentUser();
    if (user) {
      state.currentUser = user;
      setAuthUI();
    }
    
    notify(result.message || `Браво! +${result.points_earned || 0} точки.`);
    
    // Refresh all views
    await Promise.all([
      renderChallenges(),
      renderHome(),
      renderStats(),
      renderProfile()
    ]);
  } else {
    notify(result.message || "Грешка при обновяване на данните.");
  }
}

async function renderChallenges() {
  // Ensure user session is restored before rendering
  if (!state.currentUser) {
    await restoreSession();
  }

  const doneEl = document.getElementById("chDone");
  const totalEl = document.getElementById("chTotal");
  const barEl = document.getElementById("chProgressBar");
  const pointsEl = document.getElementById("chPoints");
  const levelEl = document.getElementById("chLevel");
  const grid = document.getElementById("challengesGrid");
  if (!doneEl || !totalEl || !barEl || !pointsEl || !levelEl || !grid) return;

  const progress = await getProgress();
  doneEl.textContent = String(progress.done);
  totalEl.textContent = String(progress.total);
  barEl.style.width = `${progress.percent}%`;
  
  // Update user's completed challenges list from progress
  if (progress.completed_ids) {
    updateUserCompletedChallenges(progress.completed_ids);
  }

  const points = state.currentUser ? state.currentUser.points ?? 0 : 0;
  pointsEl.textContent = String(points);
  levelEl.textContent = state.currentUser ? computeLevel(points) : "—";

  grid.innerHTML = "";

  for (const ch of CHALLENGES) {
    const doneFlag = challengeIsDone(ch.id);
    const pts = DIFFICULTY_POINTS[ch.difficulty] ?? 10;

    const card = el("div", { class: "card challenge-card" }, [
      el("div", { class: "row-between" }, [
        el("div", { class: "tag", text: ch.category }),
        el("div", { class: "tag tag-soft", text: `${ch.difficulty} • ${pts} т.` }),
      ]),
      el("div", { class: "card-title", text: ch.title }),
      el("div", { class: "muted", text: ch.description }),
      el("div", { class: "card-actions" }, [
        el("button", {
          class: `btn ${doneFlag ? "btn-ghost" : ""}`,
          type: "button",
          disabled: doneFlag,
          text: doneFlag ? "Изпълнена" : "Отбележи като изпълнена",
          onclick: () => completeChallenge(ch.id),
        }),
      ]),
    ]);
    grid.append(card);
  }
}

// ---------- Stats ----------

function getCountsByCategory() {
  const categories = Array.from(new Set(CHALLENGES.map((c) => c.category)));
  categories.sort((a, b) => a.localeCompare(b, "bg"));
  const completed = new Set(state.currentUser?.completedChallenges ?? []);
  const counts = categories.map((cat) => {
    const total = CHALLENGES.filter((c) => c.category === cat).length;
    const done = CHALLENGES.filter((c) => c.category === cat && completed.has(c.id)).length;
    return { cat, done, total };
  });
  return counts;
}

let statsCache = null;

function renderStatsTable(counts) {
  const wrap = document.getElementById("statsTable");
  if (!wrap) return;
  wrap.innerHTML = "";

  const header = el("div", { class: "table-row table-head" }, [
    el("div", { text: "Категория" }),
    el("div", { text: "Изпълнени" }),
    el("div", { text: "Общо" }),
  ]);
  wrap.append(header);

  counts.forEach((r) => {
    wrap.append(el("div", { class: "table-row" }, [el("div", { text: r.cat }), el("div", { text: String(r.done) }), el("div", { text: String(r.total) })]));
  });
}

function renderStatsChart(counts) {
  const canvas = document.getElementById("statsChart");
  const fallback = document.getElementById("statsChartFallback");
  if (!canvas || !canvas.getContext) {
    fallback.hidden = false;
    return;
  }

  fallback.hidden = true;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // background
  ctx.fillStyle = "#0c1410";
  ctx.fillRect(0, 0, w, h);

  const padding = 28;
  const max = Math.max(1, ...counts.map((c) => c.done));
  const barAreaW = w - padding * 2;
  const barAreaH = h - padding * 2;
  const barW = barAreaW / counts.length;

  // axis line
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.beginPath();
  ctx.moveTo(padding, h - padding);
  ctx.lineTo(w - padding, h - padding);
  ctx.stroke();

  counts.forEach((c, i) => {
    const x = padding + i * barW + barW * 0.15;
    const bw = barW * 0.7;
    const bh = Math.round((c.done / max) * (barAreaH * 0.72));
    const y = h - padding - bh;

    ctx.fillStyle = "rgba(61, 203, 122, 0.9)";
    ctx.fillRect(x, y, bw, bh);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "12px system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(c.done), x + bw / 2, y - 6);

    // label (short)
    const label = c.cat.length > 10 ? `${c.cat.slice(0, 9)}…` : c.cat;
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.fillText(label, x + bw / 2, h - padding + 16);
  });
}

async function renderStats() {
  const pointsEl = document.getElementById("statsPoints");
  const completedEl = document.getElementById("statsCompleted");
  const quizBestEl = document.getElementById("statsQuizBest");
  if (!pointsEl || !completedEl || !quizBestEl) return;

  try {
    const stats = await apiGetStats();
    if (stats.ok !== false) {
      statsCache = stats;
      
      pointsEl.textContent = String(stats.points || 0);
      completedEl.textContent = String(stats.completed_count || 0);
      quizBestEl.textContent = `${stats.quiz_best_percent || 0}%`;
      
      // Update user state
      if (state.currentUser) {
        state.currentUser.points = stats.points || 0;
        state.currentUser.quizBestPercent = stats.quiz_best_percent || 0;
        if (stats.counts_by_category) {
          // Reconstruct completed challenges from counts
          const completedIds = [];
          for (const catData of stats.counts_by_category) {
            const catChallenges = CHALLENGES.filter(c => c.category === catData.cat);
            for (let i = 0; i < catData.done && i < catChallenges.length; i++) {
              completedIds.push(catChallenges[i].id);
            }
          }
          state.currentUser.completedChallenges = completedIds;
        }
      }
      
      const counts = stats.counts_by_category || getCountsByCategory();
      renderStatsTable(counts);
      renderStatsChart(counts);
      return;
    }
  } catch (error) {
    console.error('Error fetching stats:', error);
  }
  
  // Fallback if API fails
  const points = state.currentUser ? state.currentUser.points ?? 0 : 0;
  const completed =
    state.currentUser && Array.isArray(state.currentUser.completedChallenges)
      ? state.currentUser.completedChallenges.length
      : 0;
  const quizBest = state.currentUser ? state.currentUser.quizBestPercent ?? 0 : 0;

  pointsEl.textContent = String(points);
  completedEl.textContent = String(completed);
  quizBestEl.textContent = `${quizBest}%`;

  const counts = getCountsByCategory();
  renderStatsTable(counts);
  renderStatsChart(counts);
}

// ---------- Profile ----------

async function renderProfile() {
  const authCard = document.getElementById("authCard");
  const profileCard = document.getElementById("profileCard");
  if (!authCard || !profileCard) return;

  const nameEl = document.getElementById("profileName");
  const pointsEl = document.getElementById("profilePoints");
  const levelEl = document.getElementById("profileLevel");
  const tipTitleEl = document.getElementById("profileTipTitle");
  const tipTextEl = document.getElementById("profileTipText");

  if (!state.currentUser) {
    authCard.hidden = false;
    profileCard.hidden = true;
    if (tipTitleEl) tipTitleEl.textContent = "—";
    if (tipTextEl) tipTextEl.textContent = "—";
    return;
  }

  authCard.hidden = true;
  profileCard.hidden = false;

  const points = state.currentUser.points ?? 0;
  if (nameEl) nameEl.textContent = state.currentUser.username;
  if (pointsEl) pointsEl.textContent = String(points);
  if (levelEl) levelEl.textContent = computeLevel(points);

  const tip = await getPersonalTip();
  if (tipTitleEl) tipTitleEl.textContent = tip.title;
  if (tipTextEl) tipTextEl.textContent = tip.text;
}

// ---------- Init / Event wiring ----------

function initAuthTabs() {
  const tabButtons = document.querySelectorAll("[data-auth-tab]");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (!tabButtons.length || !loginForm || !registerForm) return;

  function setTab(tab) {
    tabButtons.forEach((b) => {
      const active = b.dataset.authTab === tab;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    loginForm.classList.toggle("hidden", tab !== "login");
    registerForm.classList.toggle("hidden", tab !== "register");
  }

  tabButtons.forEach((b) => b.addEventListener("click", () => setTab(b.dataset.authTab)));
}

function initAuthForms() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const logoutBtn = document.getElementById("logoutBtn");
  const resetBtn = document.getElementById("resetUserBtn");

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const username = String(fd.get("username") ?? "");
      const password = String(fd.get("password") ?? "");
      const res = await signIn(username, password);
      notify(res.message);
      if (res.ok) {
        await renderAll();
        window.location.href = "profile.html";
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(registerForm);
      const username = String(fd.get("username") ?? "");
      const password = String(fd.get("password") ?? "");
      const res = await register(username, password);
      notify(res.message);
      if (res.ok) {
        await renderAll();
        window.location.href = "profile.html";
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await signOut();
      notify("Излязохте от профила.");
      await renderAll();
      window.location.href = "index.html";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", async () => {
      if (!state.currentUser) return;
      const ok = window.confirm("Сигурен/сигурна ли си? Това ще нулира прогреса ти.");
      if (!ok) return;
      await resetCurrentUserProgress();
      await renderAll();
    });
  }
}

function initInfo() {
  const search = document.getElementById("infoSearch");
  if (!search) return;
  search.addEventListener("input", () => {
    state.infoSearch = search.value;
    renderArticles();
  });
  renderInfoFilters();
  renderArticles();
}

function initAcademy() {
  if (!document.getElementById("quizForm") || !document.getElementById("conceptsList")) return;

  renderConcepts();
  renderQuiz();

  const quizForm = document.getElementById("quizForm");
  const result = document.getElementById("quizResult");
  const resetBtn = document.getElementById("quizResetBtn");

  quizForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = gradeQuiz(quizForm);
    result.textContent = `Резултат: ${r.correct}/${r.total} (${r.percent}%).`;
    await updateQuizBest(r.percent);
    await renderStats();
  });

  resetBtn.addEventListener("click", () => {
    quizForm.reset();
    result.textContent = "";
  });
}

async function restoreSession() {
  const user = await apiGetCurrentUser();
  if (user) {
    state.currentUser = user;
  } else {
    state.currentUser = null;
  }
}

async function renderAll() {
  setAuthUI();
  await Promise.all([
    renderHome(),
    renderChallenges(),
    renderStats(),
    renderProfile()
  ]);
}

async function init() {
  await restoreSession();
  setAuthUI();
  initAuthTabs();
  initAuthForms();
  initInfo();
  initAcademy();
  await renderAll();
}

document.addEventListener("DOMContentLoaded", init);

