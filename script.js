let activeSemester = "All";

const grid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const searchInput = document.getElementById("searchInput");

function renderNotes() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  grid.querySelectorAll(".note-card").forEach(card => {
    const matchesSemester = activeSemester === "All" || card.dataset.semester === activeSemester;
    const matchesSearch = card.textContent.toLowerCase().includes(query);
    const visible = matchesSemester && matchesSearch;
    card.style.display = visible ? "flex" : "none";
    if (visible) visibleCount++;
  });

  totalCount.textContent = grid.querySelectorAll(".note-card").length;
  emptyState.style.display = visibleCount ? "none" : "block";
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-semester]");
  if (!button) return;
  activeSemester = button.dataset.semester;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderNotes();
});
searchInput.addEventListener("input", renderNotes);
document.getElementById("year").textContent = new Date().getFullYear();
renderNotes();
