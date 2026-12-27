let activeFilter = "All";
const grid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const urlParams = new URLSearchParams(window.location.search);
const initialSubject = urlParams.get("subject");
const initialSearch = urlParams.get("search");
const initialSemester = urlParams.get("semester");
const notesLoginForm = document.getElementById("notesLoginForm");
const backToSignIn = document.getElementById("backToSignIn");
const subjectContent = [filters, grid, document.getElementById("emptyState")];
const semesterCredentials = {
  "1": { username: "mcaadda", password: "mca@21" },
  "2": { username: "mcaadda", password: "mca@02" },
  "3": { username: "mcaadda", password: "mca@13" },
  "4": { username: "mcaadda", password: "mca@42" }
};
let authenticatedSemester = null;

function updateSemesterVisibility() {
  if (!filters) return;
  filters.querySelectorAll(".filter-semester-group").forEach(group => {
    group.hidden = group.dataset.semester !== authenticatedSemester;
  });
}

function showSubjectContent() {
  if (notesLoginForm) notesLoginForm.hidden = true;
  if (backToSignIn) backToSignIn.hidden = false;
  subjectContent.forEach(element => {
    if (element) element.hidden = false;
  });
  updateSemesterVisibility();
  const activeButton = Array.from(filters.querySelectorAll("button[data-filter]"))
    .find(button => button.dataset.filter === activeFilter);
  const activeGroup = activeButton && activeButton.closest(".filter-semester-group");
  if (activeGroup && activeGroup.dataset.semester !== authenticatedSemester) {
    activeFilter = "All";
  }
  filters.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === activeFilter);
  });
}

const sessionSemester = sessionStorage.getItem("mcaAuthenticatedSemester");
if (sessionSemester && semesterCredentials[sessionSemester]) {
  authenticatedSemester = sessionSemester;
  showSubjectContent();
}

if (notesLoginForm) {
  notesLoginForm.addEventListener("submit", event => {
    event.preventDefault();
    const username = document.getElementById("notesUsername");
    const password = document.getElementById("notesPassword");
    const semester = document.getElementById("notesSemester");
    const message = document.getElementById("notesLoginMessage");

    if (!semester.checkValidity() || !username.checkValidity() || !password.checkValidity()) {
      message.textContent = "Select a semester and enter a username and password.";
      message.className = "login-message error";
      (semester.checkValidity() ? (username.checkValidity() ? password : username) : semester).focus();
      return;
    }

    const credentials = semesterCredentials[semester.value];
    if (!credentials || username.value !== credentials.username || password.value !== credentials.password) {
      message.textContent = "Incorrect username or password for this semester.";
      message.className = "login-message error";
      username.focus();
      return;
    }

    authenticatedSemester = semester.value;
    sessionStorage.setItem("mcaAuthenticatedSemester", authenticatedSemester);
    message.textContent = `Semester ${semester.value} access granted.`;
    message.className = "login-message success";
    showSubjectContent();
    renderNotes();
  });
}

if (backToSignIn) {
  backToSignIn.addEventListener("click", () => {
    authenticatedSemester = null;
    sessionStorage.removeItem("mcaAuthenticatedSemester");
    activeFilter = "All";
    if (notesLoginForm) notesLoginForm.hidden = false;
    if (backToSignIn) backToSignIn.hidden = true;
    subjectContent.forEach(element => {
      if (element) element.hidden = true;
    });
    const username = document.getElementById("notesUsername");
    const password = document.getElementById("notesPassword");
    const semester = document.getElementById("notesSemester");
    const message = document.getElementById("notesLoginMessage");
    if (username) username.value = "";
    if (password) password.value = "";
    if (semester) semester.value = "";
    if (message) {
      message.textContent = "";
      message.className = "login-message";
    }
  });
}

if (!authenticatedSemester && initialSemester && semesterCredentials[initialSemester]) {
  const semesterSelect = document.getElementById("notesSemester");
  if (semesterSelect) semesterSelect.value = initialSemester;
}

if (initialSubject && filters) {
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
    const matchesSemester = card.dataset.semester === authenticatedSemester;
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter.startsWith("papers-") &&
        card.dataset.category === "papers" &&
        card.dataset.semester === activeFilter.replace("papers-", "")) ||
      subject === activeFilter;
    const matchesSearch = card.textContent.toLowerCase().includes(query);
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
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderNotes();
});

if (searchInput) searchInput.addEventListener("input", renderNotes);
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderNotes();
