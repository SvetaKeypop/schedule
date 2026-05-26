(function () {
  const SEMESTER = { start: "2026-02-09", weeks: 16 };

  const DAY_IDS = ["mon", "tue", "wed", "thu", "fri", "sat"];
  const DAY_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  const DAY_LONG = {
    mon: "понедельник",
    tue: "вторник",
    wed: "среда",
    thu: "четверг",
    fri: "пятница",
    sat: "суббота",
    sun: "воскресенье"
  };
  const MONTH_GEN = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря"
  ];
  const MONTH_SHORT = [
    "янв", "фев", "мар", "апр", "мая", "июн",
    "июл", "авг", "сен", "окт", "ноя", "дек"
  ];

  const studentSchedule = {
    mon: [
      { time: "10:40–12:10", subject: "Математический анализ", type: "Лекция", room: "А-301", teacher: "Кузнецова Л.А.", status: "+" },
      { time: "12:40–14:10", subject: "Архитектура ЭВМ", type: "Лекция", room: "А-101", teacher: "Жуков С.П.", status: "+" },
      { time: "14:20–15:50", subject: "Алгоритмы и структуры данных", type: "Практика", room: "И-202-б", teacher: "Соколова Е.В.", status: "+" }
    ],
    tue: [
      { time: "09:00–10:30", subject: "Иностранный язык", type: "Практика", room: "И-313", teacher: "Ослякова И.В.", status: "+" },
      { time: "10:40–12:10", subject: "Дискретная математика", type: "Лекция", room: "А-211", teacher: "Виноградов Б.К.", status: "Н" },
      { time: "12:40–14:10", subject: "Дискретная математика", type: "Практика", room: "Г-216", teacher: "Виноградов Б.К.", status: "+" },
      { time: "15:30–17:00", subject: "Физическая культура", type: "Практика", room: "ФОК-8", teacher: "Падалец А.А.", status: "+" }
    ],
    wed: [
      { time: "09:00–10:30", subject: "Проектирование баз данных", type: "Практика", room: "И-212-б", teacher: "Морозов Д.В.", status: "+" },
      { time: "10:40–12:10", subject: "Иностранный язык", type: "Практика", room: "И-313", teacher: "Ослякова И.В.", status: "+" },
      { time: "12:40–14:10", subject: "ТРПП", type: "Практика", room: "И-202-б", teacher: "Соколова Е.В.", status: "Н" },
      { time: "14:20–15:50", subject: "Фронтенд-разработка", type: "Лекция", room: "А-18", teacher: "Беляев П.В.", status: "У" },
      { time: "15:30–17:00", subject: "Физическая культура", type: "Практика", room: "ФОК-8", teacher: "Падалец А.А.", status: "+" }
    ],
    thu: [
      { time: "10:40–12:10", subject: "Проектирование баз данных", type: "Лекция", room: "А-307", teacher: "Морозов Д.В.", status: "+" },
      { time: "12:40–14:10", subject: "Фронтенд-разработка", type: "Практика", room: "И-301", teacher: "Беляев П.В.", status: "+" },
      { time: "14:20–15:50", subject: "Курсовой проект", type: "Консульт.", room: "Г-208", teacher: "Морозов Д.В.", status: "+" }
    ],
    fri: [
      { time: "09:00–10:30", subject: "Информатика", type: "Лекция", room: "А-411", teacher: "Зайцев И.К.", status: "+" },
      { time: "10:40–12:10", subject: "ТРПП", type: "Лекция", room: "А-101", teacher: "Соколова Е.В.", status: "+" },
      { time: "12:40–14:10", subject: "Алгоритмы и структуры данных", type: "Лекция", room: "А-211", teacher: "Соколова Е.В.", status: "+" },
      { time: "14:20–15:50", subject: "Иностранный язык", type: "Практика", room: "И-313", teacher: "Ослякова И.В.", status: "+" }
    ],
    sat: [
      { time: "10:40–12:10", subject: "История России", type: "Лекция", room: "А-505", teacher: "Игнатова М.Ю.", status: "+" },
      { time: "12:40–14:10", subject: "Философия", type: "Семинар", room: "А-510", teacher: "Игнатова М.Ю.", status: "У" }
    ]
  };

  const teacherSchedule = {
    mon: [
      { slot: 1, time: "10:40–12:10", subject: "Базы данных", type: "Лекция", room: "А-307", group: "ИКБО-04-24", count: 22, marked: true, present: 19, absent: 2, exc: 1 },
      { slot: 2, time: "12:40–14:10", subject: "Курсовой проект", type: "Консульт.", room: "Г-208", group: "ИКБО-12-24", count: 24, marked: false }
    ],
    tue: [
      { slot: 1, time: "09:00–10:30", subject: "Информатика", type: "Лекция", room: "А-411", group: "ИКБО-12-24 + 04-24", count: 46, marked: true, present: 41, absent: 4, exc: 1 },
      { slot: 2, time: "14:20–15:50", subject: "Базы данных", type: "Практика", room: "Г-216", group: "ИКБО-04-24", count: 22, marked: false }
    ],
    wed: [
      { slot: 1, time: "09:00–10:30", subject: "Базы данных", type: "Лекция", room: "А-307", group: "ИКБО-12-24", count: 24, marked: false },
      { slot: 2, time: "10:40–12:10", subject: "Базы данных", type: "Практика", room: "Г-216", group: "ИКБО-04-24", count: 22, marked: true, present: 20, absent: 2, exc: 0 },
      { slot: 3, time: "14:20–15:50", subject: "Информатика", type: "Лекция", room: "А-411", group: "ИКБО-12-24 + 04-24", count: 46, marked: false },
      { slot: 4, time: "16:20–17:50", subject: "Курсовой проект", type: "Консульт.", room: "Г-208", group: "ИКБО-12-24", count: 24, marked: false }
    ],
    thu: [
      { slot: 1, time: "12:40–14:10", subject: "Базы данных", type: "Практика", room: "Г-216", group: "ИКБО-12-24", count: 24, marked: false }
    ],
    fri: [
      { slot: 1, time: "09:00–10:30", subject: "Информатика", type: "Практика", room: "Г-216", group: "ИКБО-12-24", count: 24, marked: true, present: 22, absent: 1, exc: 1 },
      { slot: 2, time: "12:40–14:10", subject: "Базы данных", type: "Лекция", room: "А-307", group: "ИКБО-04-24", count: 22, marked: false }
    ],
    sat: []
  };

  const groupStudents = {
    "ИКБО-12-24": [
      "Арестова Александра Сергеевна",
      "Арипов Ахмад Рустамович",
      "Белоусов Тимофей Игоревич",
      "Будинов Николай Дмитриевич",
      "Бутромеева Татьяна Андреевна",
      "Василенко Фёдор Михайлович",
      "Второв Андрей Олегович",
      "Лапин Матвей Максимович"
    ]
  };

  const userInfo = {
    student: {
      role: "student",
      name: "Лапин Матвей Максимович",
      group: "ИКБО-12-24",
      semester: 4,
      cipher: "24И0781",
      stats: { percent: 87, present: 68, absent: 11, exc: 8, deltaMonth: 3 }
    },
    teacher: {
      role: "teacher",
      name: "Морозов Даниил Владимирович",
      department: "Кафедра ИИТ",
      subjectsCount: 4
    }
  };

  function parseISO(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  }

  function fmtISO(d) {
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${dd}`;
  }

  function addDays(d, n) {
    return new Date(d.getTime() + n * 86400000);
  }

  function mondayOf(d) {
    const dow = d.getUTCDay() || 7;
    return addDays(d, -(dow - 1));
  }

  function weekMonday(num) {
    return addDays(parseISO(SEMESTER.start), (num - 1) * 7);
  }

  function weekNumberFor(iso) {
    const target = mondayOf(parseISO(iso));
    const start = parseISO(SEMESTER.start);
    const diff = Math.round((target - start) / (7 * 86400000)) + 1;
    if (diff < 1) return 1;
    if (diff > SEMESTER.weeks) return SEMESTER.weeks;
    return diff;
  }

  function weekDays(num) {
    const mon = weekMonday(num);
    return DAY_IDS.map((id, i) => {
      const d = addDays(mon, i);
      return {
        id,
        short: DAY_SHORT[i],
        num: d.getUTCDate(),
        date: fmtISO(d)
      };
    });
  }

  function weekRangeLabel(num) {
    const mon = weekMonday(num);
    const sun = addDays(mon, 6);
    const m1 = mon.getUTCMonth();
    const m2 = sun.getUTCMonth();
    const y1 = mon.getUTCFullYear();
    const y2 = sun.getUTCFullYear();
    if (m1 === m2 && y1 === y2) {
      return `${mon.getUTCDate()} – ${sun.getUTCDate()} ${MONTH_GEN[m1]} ${y1}`;
    }
    if (y1 === y2) {
      return `${mon.getUTCDate()} ${MONTH_SHORT[m1]} – ${sun.getUTCDate()} ${MONTH_GEN[m2]} ${y2}`;
    }
    return `${mon.getUTCDate()} ${MONTH_SHORT[m1]} ${y1} – ${sun.getUTCDate()} ${MONTH_GEN[m2]} ${y2}`;
  }

  function dayLongLabel(dayId, days) {
    const day = days.find((d) => d.id === dayId);
    if (!day) return DAY_LONG[dayId] || "";
    const date = parseISO(day.date);
    return `${DAY_LONG[dayId]}, ${date.getUTCDate()} ${MONTH_GEN[date.getUTCMonth()]}`;
  }

  function pairsForDay(role, dayId) {
    const src = role === "teacher" ? teacherSchedule : studentSchedule;
    return (src[dayId] || []).map((p) => Object.assign({}, p));
  }

  function isPastOrToday(dateIso, todayIso) {
    return dateIso <= todayIso;
  }

  function pairIdFor(weekNum, dayId, slot) {
    return `${weekNum}-${dayId}-${slot}`;
  }

  function teacherPairById(pairId) {
    const m = /^(\d+)-([a-z]+)-(\d+)$/.exec(pairId || "");
    if (!m) return null;
    const weekNum = Number(m[1]);
    const dayId = m[2];
    const slot = Number(m[3]);
    const list = teacherSchedule[dayId] || [];
    const pair = list.find((p) => p.slot === slot);
    if (!pair) return null;
    const days = weekDays(weekNum);
    const day = days.find((d) => d.id === dayId);
    return Object.assign({}, pair, { weekNum, dayId, date: day ? day.date : null });
  }

  function defaultStudentMarks(groupId, pairKey) {
    const names = groupStudents[groupId] || [];
    return names.map((name, i) => {
      let status = "+";
      if (/wed.*-1$/.test(pairKey)) {
        if (i % 7 === 2) status = "Н";
        else if (i % 11 === 5) status = "У";
        else status = i < 6 ? "+" : null;
      } else if (/-3$/.test(pairKey)) {
        status = i % 5 === 0 ? "Н" : "+";
      }
      return { name, status };
    });
  }

  function initials(fullName) {
    return (fullName || "")
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0] || "")
      .join("")
      .toUpperCase();
  }

  function resolveRole(login) {
    const lower = (login || "").trim().toLowerCase();
    if (!lower) return null;
    if (lower === "teacher") return "teacher";
    if (lower === "student") return "student";
    return null;
  }

  function buildSession(login) {
    const role = resolveRole(login);
    if (!role) return null;
    const base = role === "teacher" ? userInfo.teacher : userInfo.student;
    return Object.assign({ login: login.trim() }, base);
  }

  window.MOCK = {
    SEMESTER,
    DAY_IDS,
    weekMonday,
    weekNumberFor,
    weekDays,
    weekRangeLabel,
    dayLongLabel,
    pairsForDay,
    pairIdFor,
    teacherPairById,
    isPastOrToday,
    defaultStudentMarks,
    buildSession,
    initials,
    userInfo,
    groupStudents
  };
})();
