// Search box of the news page: shows only the posts that contain every word typed.
(() => {
  const input = document.getElementById("post-search");
  const count = document.getElementById("post-count");
  if (!input) return;
  const plain = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase();
  const posts = [...document.querySelectorAll(".posts-list li")].map(item => {
    const post = document.getElementById(item.querySelector("a").hash.slice(1));
    return { item, post, text: plain(post.textContent) };
  });

  const search = () => {
    const words = plain(input.value).split(/\s+/).filter(Boolean);
    let found = 0;
    for (const { item, post, text } of posts) {
      const match = words.every(w => text.includes(w));
      item.hidden = post.hidden = !match;
      if (match) found++;
    }
    const d = count.dataset;
    count.textContent = !words.length ? "" : found === 0 ? d.none : found === 1 ? d.one : d.many.replace("{n}", found);
  };

  input.closest(".posts-search").hidden = false;
  input.addEventListener("input", search);
  // A link to a post hidden by the search shows every post again.
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.closest("[hidden]")) {
      input.value = "";
      search();
      target.scrollIntoView();
    }
  });
})();
