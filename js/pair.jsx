const { useState, useMemo } = React;

function BackIcon() {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
      <path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
      <path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function BigCheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 7L6 11L12 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PairHeader({ pair, dayLong, counts, onBack, onMarkAll }) {
  return (
    <header className="pair-page__head">
      <div className="pair-page__top">
        <button className="icon-btn" type="button" aria-label="Назад" onClick={onBack}>
          <BackIcon />
        </button>
        <div className="pair-page__caption">Отметка пары</div>
        <div style={{ width: 36 }} />
      </div>
      <h1 className="pair-page__title">
        {pair.subject} <span className="pair-page__title-tag">· {pair.type}</span>
      </h1>
      <div className="pair-page__sub">
        {dayLong} · {pair.time} · {pair.room} · {pair.group}
      </div>
      <StatsRow counts={counts} />
      <QuickAction onClick={onMarkAll} />
    </header>
  );
}

function StatCol({ value, label, kind }) {
  return (
    <div className={`stat-col stat-col--${kind}`}>
      <div className="stat-col__value">{value}</div>
      <div className="stat-col__label">{label}</div>
    </div>
  );
}

function StatsRow({ counts }) {
  return (
    <div className="stats-row">
      <StatCol value={counts.p} label="присут." kind="plus" />
      <div className="stat-divider" />
      <StatCol value={counts.a} label="пропуск." kind="abs" />
      <div className="stat-divider" />
      <StatCol value={counts.e} label="уваж." kind="exc" />
      <div className="stat-divider" />
      <StatCol value={counts.n} label="нет отм." kind="none" />
    </div>
  );
}

function QuickAction({ onClick }) {
  return (
    <button className="quick-action" type="button" onClick={onClick}>
      <span className="quick-action__left">
        <BigCheckIcon /> Отметить всех присутствующими
      </span>
      <ArrowIcon />
    </button>
  );
}

function ToggleGroup({ status, onChange }) {
  const opts = ["+", "Н", "У"];
  return (
    <div className="toggle-group">
      {opts.map((opt) => {
        const active = opt === status;
        const extra = opt === "+" ? " toggle-group__btn--plus" : "";
        return (
          <button
            key={opt}
            type="button"
            className={"toggle-group__btn" + extra}
            data-status={opt}
            data-active={active}
            onClick={() => onChange(active ? null : opt)}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function StudentRow({ student, num, onChange }) {
  const initials = MOCK.initials(student.name);
  return (
    <div className="student-row">
      <div className="student-row__num">{num}</div>
      <div className="student-row__avatar">{initials}</div>
      <div className="student-row__name">{student.name}</div>
      <ToggleGroup status={student.status} onChange={(s) => onChange(num - 1, s)} />
    </div>
  );
}

function StudentsList({ students, onStatusChange }) {
  return (
    <main className="phone__scroll">
      <div className="section-label">
        <div className="section-label__title">Студенты · {students.length}</div>
        <div className="section-label__hint">Списочно</div>
      </div>
      <div className="students-card">
        {students.map((s, i) => (
          <StudentRow key={i} student={s} num={i + 1} onChange={onStatusChange} />
        ))}
      </div>
    </main>
  );
}

function SaveBar({ saved, onSave }) {
  return (
    <div className="pair-page__save">
      <button className="btn-primary" type="button" onClick={onSave}>
        {saved ? "Сохранено ✓" : "Сохранить отметку"}
      </button>
    </div>
  );
}

function PairPage({ pair, pairId }) {
  const [students, setStudents] = useState(() => MOCK.defaultStudentMarks(pair.group, pairId));
  const [saved, setSaved] = useState(false);

  const counts = useMemo(() => {
    let p = 0, a = 0, e = 0, n = 0;
    students.forEach((s) => {
      if (s.status === "+") p++;
      else if (s.status === "Н") a++;
      else if (s.status === "У") e++;
      else n++;
    });
    return { p, a, e, n };
  }, [students]);

  const days = MOCK.weekDays(pair.weekNum);
  const dayLong = MOCK.dayLongLabel(pair.dayId, days);

  function handleStatusChange(idx, newStatus) {
    setStudents((prev) => prev.map((s, i) => (i === idx ? { ...s, status: newStatus } : s)));
  }

  function handleMarkAll() {
    setStudents((prev) => prev.map((s) => ({ ...s, status: s.status || "+" })));
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => {
      window.location.href = "journal.html";
    }, 600);
  }

  function handleBack() {
    window.location.href = "journal.html";
  }

  return (
    <div className="app">
      <div className="phone">
        <PairHeader
          pair={pair}
          dayLong={dayLong}
          counts={counts}
          onBack={handleBack}
          onMarkAll={handleMarkAll}
        />
        <StudentsList students={students} onStatusChange={handleStatusChange} />
        <SaveBar saved={saved} onSave={handleSave} />
      </div>
    </div>
  );
}

(function init() {
  const user = Shell.Session.get();
  if (!user) {
    window.location.replace("login.html");
    return;
  }
  if (user.role !== "teacher") {
    window.location.replace("journal.html");
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const pairId = params.get("id");
  const pair = pairId ? MOCK.teacherPairById(pairId) : null;
  if (!pair) {
    window.location.replace("journal.html");
    return;
  }
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<PairPage pair={pair} pairId={pairId} />);
})();
