// One job: when the open-source list comes into view, ask GitHub whether any of
// those pull requests changed since this page was written. One request, and if it
// fails the tags in the HTML stay as they are.
(() => {
  const rows = new Map([...document.querySelectorAll("[data-pr]")].map((li) => [li.dataset.pr.toLowerCase(), li]));
  const list = document.getElementById("pulls");
  if (!rows.size || !list || !("IntersectionObserver" in window)) return;

  const check = async () => {
    const res = await fetch("https://api.github.com/search/issues?per_page=100&q=" + encodeURIComponent("author:maxxhaj type:pr -user:maxxhaj"));
    if (!res.ok) return;
    for (const pr of (await res.json()).items) {
      const key = pr.repository_url.split("/repos/")[1] + "/" + pr.number;
      const tag = rows.get(key.toLowerCase())?.querySelector("b");
      if (!tag) continue;
      const merged = Boolean(pr.pull_request?.merged_at);
      tag.textContent = merged ? "merged" : pr.state;
      tag.classList.toggle("merged", merged);
    }
  };

  new IntersectionObserver((entries, seen) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    seen.disconnect();
    check().catch(() => {});
  }, { rootMargin: "400px" }).observe(list);
})();
