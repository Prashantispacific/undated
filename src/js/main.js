/* Filters the home page post list. The list itself is fully
   rendered by Eleventy at build time — this script only toggles
   visibility based on each row's data-tags attribute, and keeps
   the dropdown + pill controls in sync with each other. */

(function () {
  const listEl = document.getElementById("post-list");
  if (!listEl) return; // not on the home page

  const rows = [...listEl.querySelectorAll("li[data-tags]")];
  const emptyStateEl = document.getElementById("empty-state");
  const selectEl = document.getElementById("tag-select");
  const pillRowEl = document.getElementById("tag-pills");
  const countEl = document.getElementById("result-count");

  let activeTag = "All";

  function setActiveTag(tag) {
    activeTag = tag;
    selectEl.value = tag;

    [...pillRowEl.children].forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.tag === tag));
    });

    render();
  }

  function render() {
    let visible = 0;

    rows.forEach((row) => {
      const tags = (row.dataset.tags || "").split("|");
      const match = activeTag === "All" || tags.includes(activeTag);
      row.style.display = match ? "" : "none";
      if (match) visible += 1;
    });

    emptyStateEl.style.display = visible === 0 ? "" : "none";
    if (visible === 0) {
      emptyStateEl.textContent = `Nothing filed under "${activeTag}" yet.`;
    }

    countEl.textContent = `${visible} ${visible === 1 ? "entry" : "entries"}`;
  }

  pillRowEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (btn) setActiveTag(btn.dataset.tag);
  });

  selectEl.addEventListener("change", () => setActiveTag(selectEl.value));

  render();
})();
