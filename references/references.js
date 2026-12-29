// Search box of the references page: shows only the sources that contain every word typed.
(() => {
  const input = document.getElementById("ref-search");
  const count = document.getElementById("ref-count");
  const plain = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase();
  const refs = [...document.querySelectorAll(".ref")].map(item => ({
    item,
    // not the "Used in" line: the names of the hubs there would match every country
    text: plain([...item.children].filter(c => !c.classList.contains("ref-links")).map(c => c.textContent).join(" ")),
  }));
  const years = [...document.querySelectorAll(".ref-year")];

  const search = () => {
    const words = plain(input.value).split(/\s+/).filter(Boolean);
    let found = 0;
    for (const { item, text } of refs) {
      item.hidden = !words.every(w => text.includes(w));
      if (!item.hidden) found++;
    }
    for (const y of years) y.hidden = !y.querySelector(".ref:not([hidden])");
    count.textContent = !words.length ? "" : found === 0 ? "No document found" : found === 1 ? "1 document found" : `${found} documents found`;
  };

  input.closest(".posts-search").hidden = false;
  input.addEventListener("input", search);
  // A link such as references/?q=mercury opens the page with this search.
  const asked = new URLSearchParams(location.search).get("q");
  if (asked) { input.value = asked; search(); }
  for (const b of document.querySelectorAll(".ref-keys button")) b.addEventListener("click", () => {
    input.value = b.textContent;
    search();
    input.scrollIntoView({ block: "center" });
    input.focus({ preventScroll: true });
  });
})();
