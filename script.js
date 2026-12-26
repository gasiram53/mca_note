let activeFilter = "All";
let activePaperSemester = "All";

const grid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const paperFilters = document.getElementById("paperFilters");

const urlParams = new URLSearchParams(window.location.search);
const initialSubject = urlParams.get("subject");
const initialSearch = urlParams.get("search");

if (initialSubject && filters) {
  const subjectButton = Array.from(filters.querySelectorAll("button[data-filter]"))
    .find(button => button.dataset.filter === initialSubject);
  if (subjectButton) {
    activeFilter = subjectButton.dataset.filter;
    filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === subjectButton));
    if (paperFilters) {
      paperFilters.hidden = activeFilter !== "papers";
      paperFilters.querySelectorAll(".filter").forEach(item =>
        item.classList.toggle("active", item.dataset.paperSemester === "All")
      );
    }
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
      (activeFilter === "papers" && card.dataset.category === "papers") ||
      subject === activeFilter;
    const matchesPaperSemester =
      activeFilter !== "papers" ||
      activePaperSemester === "All" ||
      card.dataset.semester === activePaperSemester;
    const matchesSearch = card.textContent.toLowerCase().includes(query);
    const visible = matchesFilter && matchesPaperSemester && matchesSearch;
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
  activePaperSemester = "All";
  if (paperFilters) {
    paperFilters.hidden = activeFilter !== "papers";
    document.querySelectorAll("#paperFilters .filter").forEach(item =>
      item.classList.toggle("active", item.dataset.paperSemester === "All")
    );
  }
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderNotes();
});

if (paperFilters) paperFilters.addEventListener("click", event => {
  const button = event.target.closest("button[data-paper-semester]");
  if (!button) return;
  activePaperSemester = button.dataset.paperSemester;
  document.querySelectorAll("#paperFilters .filter").forEach(item =>
    item.classList.toggle("active", item === button)
  );
  renderNotes();
});
if (searchInput) searchInput.addEventListener("input", renderNotes);
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderNotes();
