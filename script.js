let activeFilter = "All";
const grid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const urlParams = new URLSearchParams(window.location.search);
const initialSubject = urlParams.get("subject");
const initialSearch = urlParams.get("search");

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
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter.startsWith("papers-") &&
        card.dataset.category === "papers" &&
        card.dataset.semester === activeFilter.replace("papers-", "")) ||
      subject === activeFilter;
    const matchesSearch = card.textContent.toLowerCase().includes(query);
    const visible = matchesFilter && matchesSearch;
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
