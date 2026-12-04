async function loadReleaseMeta() {
  try {
    const res = await fetch("release.json", { cache: "no-store" });
    if (!res.ok) return;
    const meta = await res.json();
    document.querySelectorAll("[data-mg-version]").forEach((el) => {
      el.textContent = `v${meta.version}`;
    });
    document.querySelectorAll("[data-mg-size]").forEach((el) => {
      el.textContent = meta.sizeLabel || "";
    });
    document.querySelectorAll("[data-mg-sha]").forEach((el) => {
      el.textContent = meta.sha256 ? `${meta.sha256.slice(0, 16)}...` : "";
      el.setAttribute("data-full-sha", meta.sha256 || "");
    });
    document.querySelectorAll("[data-mg-filename]").forEach((el) => {
      if (meta.versionedFileName) el.textContent = meta.versionedFileName;
    });
    const zipBtn = document.getElementById("download-zip-btn");
    if (zipBtn && meta.downloadPath) zipBtn.setAttribute("href", meta.downloadPath);
  } catch {}
}

document.addEventListener("click", async (ev) => {
  const chip = ev.target instanceof Element ? ev.target.closest("[data-copy]") : null;
  if (!chip) return;
  const text = chip.getAttribute("data-copy");
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const prev = chip.textContent;
    chip.textContent = `Copied: ${text}`;
    setTimeout(() => { chip.textContent = prev; }, 1400);
  } catch {}
});

void loadReleaseMeta();
