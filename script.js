let activeFilter = "All";
const grid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const libraryLoginForm = document.getElementById("libraryLoginForm");
const libraryContent = document.getElementById("libraryContent");
const librarySemester = document.getElementById("librarySemester");
const libraryUsername = document.getElementById("libraryUsername");
const libraryPassword = document.getElementById("libraryPassword");
const libraryLoginMessage = document.getElementById("libraryLoginMessage");
const urlParams = new URLSearchParams(window.location.search);
const initialSubject = urlParams.get("subject");
const initialSearch = urlParams.get("search");
const initialSemester = urlParams.get("semester");

const semesterCredentials = {
  "1": { username: "mcaadda", password: "mca@21" },
  "2": { username: "mcaadda", password: "mca@02" },
  "3": { username: "mcaadda", password: "mca@13" },
  "4": { username: "mcaadda", password: "mca@42" }
};
let authenticatedSemester = null;

function configureSemesterFilters(semester) {
  if (!filters) return;

  filters.querySelectorAll(".filter-semester-group").forEach(group => {
    group.style.display =
      group.getAttribute("aria-label") === "Semester " + semester + " subjects" ? "" : "none";
  });
  filters.querySelectorAll("button[data-filter]").forEach(button => {
    if (button.closest(".filter-semester-group")) return;
    const filter = button.dataset.filter;
    button.style.display =
      filter === "All" || filter === "semester-" + semester ? "" : "none";
  });
  const allButton = Array.from(filters.querySelectorAll("button[data-filter]"))
    .find(button => button.dataset.filter === "All");
  if (allButton) allButton.textContent = "All Semester " + semester;
}

function openLibrary(semester) {
  authenticatedSemester = semester;
  if (libraryLoginForm) libraryLoginForm.hidden = true;
  if (libraryContent) libraryContent.hidden = false;
  sessionStorage.setItem("mcaAuthenticatedSemester", semester);

  configureSemesterFilters(semester);
  activeFilter = "semester-" + semester;
  if (filters) {
    const semesterButton = Array.from(filters.querySelectorAll("button[data-filter]"))
      .find(button => button.dataset.filter === activeFilter);
    filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === semesterButton));
  }
  renderNotes();
}

if (libraryLoginForm) {
  const sessionSemester = sessionStorage.getItem("mcaAuthenticatedSemester");

  if (sessionSemester && semesterCredentials[sessionSemester]) {
    openLibrary(sessionSemester);
  } else {
    sessionStorage.removeItem("mcaAuthenticatedSemester");
  }
  if (!sessionSemester && initialSemester && librarySemester && semesterCredentials[initialSemester]) {
    librarySemester.value = initialSemester;
  }

  libraryLoginForm.addEventListener("submit", event => {
    event.preventDefault();
    const semester = librarySemester.value;
    const selected = semesterCredentials[semester];

    if (!selected) {
      libraryLoginMessage.textContent = "Select a semester.";
      libraryLoginMessage.className = "library-login-message error";
      librarySemester.focus();
      return;
    }

    if (!selected || libraryUsername.value.trim() !== selected.username || libraryPassword.value !== selected.password) {
      libraryLoginMessage.textContent = "Incorrect username or password for Semester 2.";
      libraryLoginMessage.className = "library-login-message error";
      libraryPassword.select();
      return;
    }

    libraryLoginMessage.textContent = "Login successful.";
    libraryLoginMessage.className = "library-login-message success";
    openLibrary(semester);
  });
}

if (!authenticatedSemester && initialSemester && filters) {
  const semesterButton = Array.from(filters.querySelectorAll("button[data-filter]"))
    .find(button => button.dataset.filter === "semester-" + initialSemester);
  if (semesterButton) {
    activeFilter = semesterButton.dataset.filter;
    filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === semesterButton));
  }
}

if (!authenticatedSemester && initialSubject && filters) {
  const subjectButton = Array.from(filters.querySelectorAll("button[data-filter]"))
    .find(button => button.dataset.filter === initialSubject);
  if (subjectButton) {
    activeFilter = subjectButton.dataset.filter;
    filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === subjectButton));
  }
}

if (initialSearch && searchInput) {
  searchInput.value = initialSearch;
}

function renderNotes() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  grid.querySelectorAll(".note-card").forEach(card => {
    const link = card.querySelector("a");
    const subject = card.dataset.subject || (link ? link.getAttribute("href").split("/")[0] : "");
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter.startsWith("semester-") &&
        card.dataset.semester === activeFilter.replace("semester-", "")) ||
      (activeFilter.startsWith("papers-") &&
        card.dataset.category === "papers" &&
        card.dataset.semester === activeFilter.replace("papers-", "")) ||
      subject === activeFilter;
    const matchesSearch = card.textContent.toLowerCase().includes(query);
    const matchesSemester = !authenticatedSemester || card.dataset.semester === authenticatedSemester;
    const visible = matchesSemester && matchesFilter && matchesSearch;
    card.style.display = visible ? "flex" : "none";
    if (visible) visibleCount++;
  });

  if (totalCount) {
    totalCount.textContent = grid.querySelectorAll(".note-card").length;
  }
  if (emptyState) {
    emptyState.style.display = visibleCount ? "none" : "block";
  }
}

if (filters) filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  const group = button.closest(".filter-semester-group");
  if (
    button.style.display === "none" ||
    (group && group.style.display === "none")
  ) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderNotes();
});

if (searchInput) searchInput.addEventListener("input", renderNotes);
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderNotes();
