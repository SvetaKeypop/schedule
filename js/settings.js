(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const user = Shell.Session.requireAuth();
    if (!user) return;

    const headerEl = document.getElementById("header");
    const userCardEl = document.getElementById("userCard");
    const themeSwitchEl = document.getElementById("themeSwitch");
    const aboutGroupEl = document.getElementById("aboutGroup");
    const logoutBtn = document.getElementById("logoutBtn");
    const tabBarEl = document.getElementById("tabBar");

    Shell.renderHeader(headerEl, { title: "Настройки", role: user.role });
    Shell.renderTabBar(tabBarEl, "settings");

    const isTeacher = user.role === "teacher";
    const role = isTeacher ? "Преподаватель" : `Студент · ${user.group}`;
    const sub = isTeacher
      ? `${user.department} · ${user.subjectsCount} предмета`
      : `Шифр студента ${user.cipher} · ${user.semester} семестр`;

    userCardEl.innerHTML = `
      <div class="avatar ${isTeacher ? "avatar--accent" : ""}">${MOCK.initials(user.name)}</div>
      <div class="user-card__body">
        <div class="user-card__name">${user.name}</div>
        <div class="user-card__role">${role}</div>
        <div class="user-card__sub">${sub}</div>
      </div>
    `;

    aboutGroupEl.innerHTML = `
      <div class="row">
        <span class="row__icon">${ICONS.info}</span>
        <span class="row__label">Версия</span>
        <span class="row__value">1.4.0</span>
      </div>
    `;

    function renderTheme() {
      const current = Shell.Theme.get();
      const opts = [
        { id: "light", label: "Светлая", icon: ICONS.sun },
        { id: "dark", label: "Тёмная", icon: ICONS.moon }
      ];
      themeSwitchEl.innerHTML = opts
        .map(
          (o) => `
            <button class="theme-switch__opt ${o.id === current ? "theme-switch__opt--active" : ""}" type="button" data-theme="${o.id}">
              ${o.icon}
              ${o.label}
            </button>
          `
        )
        .join("");
      themeSwitchEl.querySelectorAll("[data-theme]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Shell.Theme.set(btn.dataset.theme);
          renderTheme();
        });
      });
    }

    renderTheme();

    logoutBtn.addEventListener("click", () => {
      Shell.Session.clear();
      window.location.href = "login.html";
    });
  });
})();
