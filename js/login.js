(function () {
  document.addEventListener("DOMContentLoaded", () => {
    Shell.Session.redirectIfAuthed();

    const brand = document.getElementById("brand");
    if (brand) brand.innerHTML = ICONS.brand;

    const form = document.getElementById("loginForm");
    const alertBox = document.getElementById("alert");

    function showAlert(text) {
      if (!alertBox) return;
      alertBox.textContent = text;
      alertBox.hidden = !text;
    }

    const VALID = { student: "student", teacher: "teacher" };

    function submit(e) {
      if (e) e.preventDefault();
      const login = (form.login.value || "").trim().toLowerCase();
      const password = form.password.value || "";
      if (!login || !password) {
        showAlert("Введите логин и пароль.");
        return;
      }
      if (VALID[login] !== password) {
        showAlert("Неверный логин или пароль.");
        return;
      }
      const session = MOCK.buildSession(login);
      if (!session) {
        showAlert("Неверный логин или пароль.");
        return;
      }
      Shell.Session.set(session);
      window.location.href = "journal.html";
    }

    form.addEventListener("submit", submit);
  });
})();
