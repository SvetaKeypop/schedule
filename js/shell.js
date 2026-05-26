(function () {
  const SESSION_KEY = "session";
  const THEME_KEY = "theme";
  const DAY_KEY = "selectedDay";
  const WEEK_KEY = "selectedWeek";
  const TODAY_CACHE_KEY = "todayCache";
  const TIME_API_PRIMARY = "https://timeapi.io/api/Time/current/zone?timeZone=Europe/Moscow";
  const TIME_API_FALLBACK = "https://worldtimeapi.org/api/timezone/Europe/Moscow";

  const Theme = {
    apply(value) {
      const next = value === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
    },
    get() {
      return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    },
    set(value) {
      const next = value === "dark" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, next);
      this.apply(next);
    },
    init() {
      this.apply(this.get());
    }
  };

  const Session = {
    get() {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      } catch (e) {
        return null;
      }
    },
    set(user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    },
    clear() {
      localStorage.removeItem(SESSION_KEY);
    },
    requireAuth() {
      const user = this.get();
      if (!user) {
        window.location.replace("login.html");
        return null;
      }
      return user;
    },
    redirectIfAuthed() {
      if (this.get()) {
        window.location.replace("journal.html");
      }
    }
  };

  function localToday() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${dd}`;
  }

  function readCache() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(TODAY_CACHE_KEY) || "null");
      if (raw && raw.date && raw.fetchedAt && Date.now() - raw.fetchedAt < 3600000) return raw.date;
    } catch (e) {}
    return null;
  }

  function writeCache(date) {
    try {
      sessionStorage.setItem(TODAY_CACHE_KEY, JSON.stringify({ date, fetchedAt: Date.now() }));
    } catch (e) {}
  }

  async function fetchWithTimeout(url, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await window.fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error("bad_status");
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  async function fetchPrimary() {
    const j = await fetchWithTimeout(TIME_API_PRIMARY, 3500);
    if (!j.year || !j.month || !j.day) throw new Error("bad_format");
    return `${j.year}-${pad2(j.month)}-${pad2(j.day)}`;
  }

  async function fetchFallback() {
    const j = await fetchWithTimeout(TIME_API_FALLBACK, 3500);
    const date = (j.datetime || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("bad_format");
    return date;
  }

  const Today = {
    async fetch() {
      const cached = readCache();
      if (cached) return { date: cached, source: "cache" };
      try {
        const date = await fetchPrimary();
        writeCache(date);
        return { date, source: "timeapi.io" };
      } catch (e) {}
      try {
        const date = await fetchFallback();
        writeCache(date);
        return { date, source: "worldtimeapi.org" };
      } catch (e) {}
      return { date: localToday(), source: "local" };
    }
  };

  const Day = {
    get() {
      return localStorage.getItem(DAY_KEY) || null;
    },
    set(id) {
      if (id) localStorage.setItem(DAY_KEY, id);
    }
  };

  const Week = {
    get() {
      const v = Number(localStorage.getItem(WEEK_KEY));
      return Number.isInteger(v) && v >= 1 && v <= MOCK.SEMESTER.weeks ? v : null;
    },
    set(num) {
      if (Number.isInteger(num)) localStorage.setItem(WEEK_KEY, String(num));
    }
  };

  function renderTabBar(container, active) {
    if (!container) return;
    container.innerHTML = `
      <button class="tab-bar__item ${active === "journal" ? "tab-bar__item--active" : ""}" data-go="journal.html">
        <span class="tab-bar__icon">${ICONS.journal}</span>
        Журнал
      </button>
      <button class="tab-bar__item ${active === "settings" ? "tab-bar__item--active" : ""}" data-go="settings.html">
        <span class="tab-bar__icon">${ICONS.gear}</span>
        Настройки
      </button>
    `;
    container.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = btn.dataset.go;
      });
    });
  }

  function renderRolePill(role) {
    const isTeacher = role === "teacher";
    return `
      <span class="role-pill ${isTeacher ? "role-pill--filled" : ""}">
        <span class="role-pill__dot"></span>
        ${isTeacher ? "Преподаватель" : "Студент"}
      </span>
    `;
  }

  function renderHeader(container, opts) {
    if (!container) return;
    const right = opts.role ? renderRolePill(opts.role) : "";
    container.innerHTML = `
      <div class="header__main">
        <h1 class="header__title">${opts.title}</h1>
        ${opts.subtitle ? `<div class="header__subtitle">${opts.subtitle}</div>` : ""}
      </div>
      ${right}
    `;
  }

  function renderWeekBar(container, opts) {
    if (!container) return;
    const { weekNum, currentWeek, onChange } = opts;
    const isCurrent = weekNum === currentWeek;
    const canPrev = weekNum > 1;
    const canNext = weekNum < MOCK.SEMESTER.weeks;
    container.innerHTML = `
      <button class="chevron" type="button" data-dir="prev" ${canPrev ? "" : "disabled"} aria-label="Предыдущая неделя">${ICONS.chevronLeft}</button>
      <div class="week-bar__label">
        <div class="week-bar__title">${MOCK.weekRangeLabel(weekNum)}</div>
        <div class="week-bar__sub">${weekNum} неделя${isCurrent ? " · текущая" : ""}</div>
      </div>
      <button class="chevron" type="button" data-dir="next" ${canNext ? "" : "disabled"} aria-label="Следующая неделя">${ICONS.chevronRight}</button>
    `;
    container.querySelectorAll("[data-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.dataset.dir;
        const next = dir === "prev" ? weekNum - 1 : weekNum + 1;
        if (next < 1 || next > MOCK.SEMESTER.weeks) return;
        onChange && onChange(next);
      });
    });
  }

  function renderDayPills(container, opts) {
    if (!container) return;
    const { days, activeId, todayId, onSelect } = opts;
    container.innerHTML = days
      .map((d) => {
        const active = d.id === activeId;
        const today = d.id === todayId;
        return `
          <button class="day-pill ${active ? "day-pill--active" : ""} ${today && !active ? "day-pill--today" : ""}" data-day="${d.id}" type="button">
            <span class="day-pill__label">${d.short}</span>
            <span class="day-pill__num mono">${d.num}</span>
          </button>
        `;
      })
      .join("");
    container.querySelectorAll("[data-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        onSelect && onSelect(btn.dataset.day);
      });
    });
  }

  function pluralPairs(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} пара`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} пары`;
    return `${n} пар`;
  }

  window.Shell = {
    Theme,
    Session,
    Day,
    Week,
    Today,
    renderTabBar,
    renderHeader,
    renderRolePill,
    renderWeekBar,
    renderDayPills,
    pluralPairs
  };

  Theme.init();
})();
