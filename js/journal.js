(function () {
  document.addEventListener("DOMContentLoaded", async () => {
    const user = Shell.Session.requireAuth();
    if (!user) return;

    const headerEl = document.getElementById("header");
    const weekBarEl = document.getElementById("weekBar");
    const dayPillsEl = document.getElementById("dayPills");
    const sectionTitleEl = document.getElementById("sectionTitle");
    const sectionHintEl = document.getElementById("sectionHint");
    const pairListEl = document.getElementById("pairList");
    const extraSlot = document.getElementById("extraSlot");
    const tabBarEl = document.getElementById("tabBar");

    if (user.role === "teacher") {
      Shell.renderHeader(headerEl, {
        title: "Журнал",
        subtitle: `${shortenName(user.name)} · ${MOCK.userInfo.teacher.subjectsCount} предмета`,
        role: "teacher"
      });
    } else {
      Shell.renderHeader(headerEl, {
        title: "Журнал",
        subtitle: `${user.group} · ${user.semester} семестр`,
        role: "student"
      });
    }

    Shell.renderTabBar(tabBarEl, "journal");

    function shortenName(full) {
      const parts = (full || "").split(/\s+/);
      if (parts.length < 2) return full;
      return `${parts[0]} ${parts[1][0]}.${parts[2] ? ` ${parts[2][0]}.` : ""}`;
    }

    function statusClass(s) {
      if (s === "+") return "status-badge--plus";
      if (s === "Н") return "status-badge--abs";
      if (s === "У") return "status-badge--exc";
      return "";
    }

    function renderStudentPair(p, isFuture) {
      const badge = isFuture || !p.status
        ? `<div class="status-badge status-badge--md status-badge--future">—</div>`
        : `<div class="status-badge status-badge--md ${statusClass(p.status)}">${p.status}</div>`;
      return `
        <article class="pair-card pair-card--student">
          <div class="pair-card__body">
            <div class="pair-card__top">
              <span class="pair-card__time">${p.time}</span>
              <span class="chip">${p.type}</span>
            </div>
            <h3 class="pair-card__title">${p.subject}</h3>
            <div class="pair-card__meta">
              <span class="pair-card__meta-item">${ICONS.pin}<span class="pair-card__meta-text">${p.room}</span></span>
              <span class="pair-card__meta-sep">·</span>
              <span class="pair-card__meta-text">${p.teacher}</span>
            </div>
          </div>
          ${badge}
        </article>
      `;
    }

    function renderTeacherPair(p, isFuture, pairKey) {
      let statusPill;
      let right;
      if (isFuture) {
        statusPill = `<span class="pair-card__status pair-card__status--future">ещё не было</span>`;
        right = `<div class="pair-card__future">—</div>`;
      } else if (p.marked) {
        statusPill = `<span class="pair-card__status pair-card__status--marked">${ICONS.check} отмечено</span>`;
        right = `
          <div class="mini-stats">
            <span class="mini-stat mini-stat--plus"><span class="mini-stat__value">${p.present ?? 0}</span><span class="mini-stat__label">+</span></span>
            <span class="mini-stat mini-stat--abs"><span class="mini-stat__value">${p.absent ?? 0}</span><span class="mini-stat__label">Н</span></span>
            <span class="mini-stat mini-stat--exc"><span class="mini-stat__value">${p.exc ?? 0}</span><span class="mini-stat__label">У</span></span>
          </div>`;
      } else {
        statusPill = `<span class="pair-card__status pair-card__status--pending">требует отметки</span>`;
        right = `<button class="btn-mark" type="button" data-pair-id="${pairKey}">Отметить ${ICONS.arrow}</button>`;
      }
      return `
        <article class="pair-card pair-card--teacher">
          <div class="pair-card__top">
            <span class="pair-card__time">${p.time}</span>
            <span class="chip">${p.type}</span>
            ${statusPill}
          </div>
          <h3 class="pair-card__title">${p.subject}</h3>
          <div class="pair-card__divider">
            <div class="pair-card__info">${p.group} · ${p.room} · ${p.count} студ.</div>
            ${right}
          </div>
        </article>
      `;
    }

    function renderStudentStats() {
      const s = MOCK.userInfo.student.stats;
      const total = s.present + s.absent + s.exc || 1;
      const w = (n) => `${(n / total) * 100}%`;
      return `
        <div class="stat-card">
          <div class="stat-card__head">
            <div>
              <div class="stat-card__label">Посещаемость за семестр</div>
              <div class="stat-card__value">${s.percent}<span class="stat-card__value-pct"> %</span></div>
            </div>
            <div class="stat-card__delta">↑ ${s.deltaMonth} % за месяц</div>
          </div>
          <div class="stat-bar">
            <div class="stat-bar__plus" style="width:${w(s.present)}"></div>
            <div class="stat-bar__abs" style="width:${w(s.absent)}"></div>
            <div class="stat-bar__exc" style="width:${w(s.exc)}"></div>
          </div>
          <div class="stat-card__legend">
            <span class="legend-dot"><span class="legend-dot__mark" style="background:var(--plus)"></span>${s.present} присут.</span>
            <span class="legend-dot"><span class="legend-dot__mark" style="background:var(--abs)"></span>${s.absent} пропуск.</span>
            <span class="legend-dot"><span class="legend-dot__mark" style="background:var(--exc)"></span>${s.exc} уваж.</span>
          </div>
        </div>
      `;
    }

    const { date: todayIso } = await Shell.Today.fetch();
    const currentWeek = MOCK.weekNumberFor(todayIso);
    const todayDayId = (() => {
      const days = MOCK.weekDays(currentWeek);
      const match = days.find((d) => d.date === todayIso);
      return match ? match.id : null;
    })();

    let selectedWeek = Shell.Week.get();
    if (!selectedWeek) selectedWeek = currentWeek;
    let selectedDay = Shell.Day.get();
    if (!selectedDay || !MOCK.DAY_IDS.includes(selectedDay)) {
      selectedDay = todayDayId || "mon";
    }

    function refresh() {
      const days = MOCK.weekDays(selectedWeek);
      const day = days.find((d) => d.id === selectedDay) || days[0];
      const isFutureDay = day.date > todayIso;
      const pairs = MOCK.pairsForDay(user.role, day.id);

      Shell.renderWeekBar(weekBarEl, {
        weekNum: selectedWeek,
        currentWeek,
        onChange: (next) => {
          selectedWeek = next;
          Shell.Week.set(selectedWeek);
          refresh();
        }
      });

      Shell.renderDayPills(dayPillsEl, {
        days,
        activeId: selectedDay,
        todayId: selectedWeek === currentWeek ? todayDayId : null,
        onSelect: (id) => {
          selectedDay = id;
          Shell.Day.set(id);
          refresh();
        }
      });

      sectionTitleEl.textContent = `Пары · ${MOCK.dayLongLabel(day.id, days)}`;

      if (user.role === "teacher") {
        const visibleMarked = pairs.filter((p) => !isFutureDay && p.marked).length;
        sectionHintEl.textContent = pairs.length
          ? isFutureDay
            ? "ещё не было"
            : `${visibleMarked} из ${pairs.length} отмечено`
          : "";
        extraSlot.innerHTML = "";
      } else {
        sectionHintEl.textContent = pairs.length ? Shell.pluralPairs(pairs.length) : "";
        extraSlot.innerHTML = selectedWeek === currentWeek ? renderStudentStats() : "";
      }

      pairListEl.innerHTML = pairs.length
        ? pairs
            .map((p) => {
              if (user.role === "teacher") {
                const key = MOCK.pairIdFor(selectedWeek, day.id, p.slot);
                return renderTeacherPair(p, isFutureDay, key);
              }
              return renderStudentPair(p, isFutureDay);
            })
            .join("")
        : `<div class="empty">На этот день пар нет.</div>`;

      pairListEl.querySelectorAll("[data-pair-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.location.href = `pair.html?id=${encodeURIComponent(btn.dataset.pairId)}`;
        });
      });
    }

    refresh();
  });
})();
