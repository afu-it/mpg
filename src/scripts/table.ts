import { pageLocale, tr } from "../i18n/client";

const T = tr(pageLocale(), {
  en: { custom: "Custom", popularity: "Popularity" },
  ms: { custom: "Pilihan sendiri", popularity: "Populariti" },
});

const table = document.getElementById("gw-table") as HTMLTableElement | null;

if (table && table.tBodies[0]) {
  const tbody = table.tBodies[0];
  const divider = document.getElementById("gw-divider");
  const rows = () =>
    Array.from(tbody.rows).filter((r) => !r.hasAttribute("data-divider"));

  const search = document.getElementById("gw-search") as HTMLInputElement | null;
  const countEl = document.getElementById("gw-count");
  const emptyEl = document.getElementById("gw-empty");
  const resetBtn = document.getElementById("gw-reset");

  const sortRoot = document.getElementById("gw-sort");
  const sortTrigger = document.getElementById("gw-sort-trigger");
  const sortMenu = document.getElementById("gw-sort-menu");
  const sortLabel = document.getElementById("gw-sort-label");
  const sortItems = Array.from(
    sortMenu?.querySelectorAll<HTMLButtonElement>("[data-sort-key]") ?? [],
  );
  const defaultOrder = Array.from(tbody.rows).filter(
    (r) => !r.hasAttribute("data-divider"),
  );

  let sortMode = "value";
  function updateDivider() {
    if (!divider) return;
    divider.remove();
    if (sortMode !== "value") return;
    const visible = rows().filter((r) => !r.hidden);
    const firstOnRequest = visible.find((r) => r.dataset.rankable === "false");
    if (!firstOnRequest || visible.indexOf(firstOnRequest) === 0) return;
    tbody.insertBefore(divider, firstOnRequest);
  }

  const categoryInputs = Array.from(
    document.querySelectorAll<HTMLInputElement>('input[name="gw-category"]'),
  );
  const channelInputs = Array.from(
    document.querySelectorAll<HTMLInputElement>("input[data-filter-channel]"),
  );
  const featureInputs = Array.from(
    document.querySelectorAll<HTMLInputElement>("input[data-filter-feature]"),
  );

  function activeCategory(): string {
    return categoryInputs.find((i) => i.checked)?.value ?? "all";
  }

  function applyFilters() {
    const q = (search?.value ?? "").trim().toLowerCase();
    const cat = activeCategory();
    const channels = channelInputs.filter((i) => i.checked).map((i) => i.getAttribute("data-filter-channel")!);
    const features = featureInputs.filter((i) => i.checked).map((i) => i.getAttribute("data-filter-feature")!);

    let visible = 0;
    for (const row of rows()) {
      const name = row.getAttribute("data-name") ?? "";
      const rowCat = row.getAttribute("data-category") ?? "gateway";
      const rowChannels = (row.getAttribute("data-channels") ?? "").split(" ");

      let ok = cat === "all" || rowCat === cat;
      if (ok && q) ok = name.includes(q);
      if (ok) for (const c of channels) if (!rowChannels.includes(c)) { ok = false; break; }
      if (ok) for (const f of features) if (row.getAttribute(`data-${f}`) !== "true") { ok = false; break; }

      row.hidden = !ok;
      if (ok) visible++;
    }

    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.hidden = visible !== 0;
    updateDivider();
    updateFilterCount();
    renderChips();
  }

  const filterCountEl = document.getElementById("gw-filters-count");
  function updateFilterCount() {
    if (!filterCountEl) return;
    let n = channelInputs.filter((i) => i.checked).length + featureInputs.filter((i) => i.checked).length;
    if (activeCategory() !== "gateway") n++;
    filterCountEl.textContent = String(n);
    filterCountEl.hidden = n === 0;
  }

  const chipsRoot = document.getElementById("gw-chips");
  const chipList = document.getElementById("gw-chip-list");
  const chipTpl = document.getElementById("gw-chip-tpl") as HTMLTemplateElement | null;
  const labelOf = (i: HTMLInputElement) => (i.closest("label")?.textContent ?? "").replace(/\s+/g, " ").trim();
  function renderChips() {
    if (!chipsRoot || !chipList || !chipTpl) return;
    const active: { label: string; clear: () => void }[] = [];
    const cat = categoryInputs.find((i) => i.checked);
    if (cat && cat.value !== "gateway") {
      active.push({
        label: labelOf(cat),
        clear: () => {
          const def = categoryInputs.find((i) => i.value === "gateway");
          if (def) def.checked = true;
        },
      });
    }
    for (const i of [...channelInputs, ...featureInputs]) {
      if (i.checked) active.push({ label: labelOf(i), clear: () => (i.checked = false) });
    }
    const removeLabel = chipsRoot.dataset.removeLabel ?? "Remove filter";
    chipList.replaceChildren(
      ...active.map((a) => {
        const li = chipTpl.content.firstElementChild!.cloneNode(true) as HTMLElement;
        li.querySelector("[data-chip-label]")!.textContent = a.label;
        const btn = li.querySelector("button")!;
        btn.setAttribute("aria-label", `${removeLabel}: ${a.label}`);
        btn.addEventListener("click", () => {
          a.clear();
          applyFilters();
          search?.focus();
        });
        return li;
      }),
    );
    chipsRoot.hidden = active.length === 0;
  }
  document.getElementById("gw-chips-clear")?.addEventListener("click", () => resetBtn?.click());

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const el = e.target as HTMLElement | null;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault();
    search?.focus();
  });

  categoryInputs.forEach((i) => i.addEventListener("change", applyFilters));
  channelInputs.forEach((i) => i.addEventListener("change", applyFilters));
  featureInputs.forEach((i) => i.addEventListener("change", applyFilters));
  search?.addEventListener("input", applyFilters);

  resetBtn?.addEventListener("click", () => {
    if (search) search.value = "";
    channelInputs.forEach((i) => (i.checked = false));
    featureInputs.forEach((i) => (i.checked = false));
    const def = categoryInputs.find((i) => i.value === "gateway") ?? categoryInputs[0];
    if (def) def.checked = true;
    applyFilters();
  });

  const headerCells = Array.from(table.tHead?.rows[0]?.cells ?? []);
  const colIndex: Record<string, number> = {};
  headerCells.forEach((cell, i) => {
    const k = cell.getAttribute("data-col-key");
    if (k) colIndex[k] = i;
  });
  let sortIndex = -1;
  let sortDir: "asc" | "desc" = "asc";

  function sortRows(index: number, type: string, dir: "asc" | "desc") {
    const sorted = rows().sort((a, b) => {
      const ca = a.cells[index];
      const cb = b.cells[index];
      const av = ca.getAttribute("data-sort-value") ?? ca.textContent!.trim();
      const bv = cb.getAttribute("data-sort-value") ?? cb.textContent!.trim();

      let cmp: number;
      if (type === "num") {
        const na = parseFloat(av);
        const nb = parseFloat(bv);
        cmp = na === nb ? 0 : na < nb ? -1 : 1;
      } else {
        cmp = av.localeCompare(bv);
      }
      return dir === "asc" ? cmp : -cmp;
    });

    for (const row of sorted) tbody.appendChild(row);
  }

  headerCells.forEach((th, index) => {
    const btn = th.querySelector<HTMLButtonElement>("button[data-sort-type]");
    if (!btn) return;
    const type = btn.getAttribute("data-sort-type") ?? "text";

    btn.addEventListener("click", () => {
      sortDir = sortIndex === index && sortDir === "asc" ? "desc" : "asc";
      sortIndex = index;
      headerCells.forEach((cell) => cell.setAttribute("aria-sort", "none"));
      th.setAttribute("aria-sort", sortDir === "asc" ? "ascending" : "descending");
      sortRows(index, type, sortDir);
      sortItems.forEach((i) => i.setAttribute("aria-checked", "false"));
      if (sortLabel) sortLabel.textContent = T.custom;
      sortMode = "custom";
      updateDivider();
    });
  });

  function setMenuOpen(open: boolean) {
    if (!sortMenu || !sortTrigger) return;
    sortMenu.hidden = !open;
    sortTrigger.setAttribute("aria-expanded", String(open));
  }

  function cmpNum(av: string, bv: string) {
    const a = parseFloat(av);
    const b = parseFloat(bv);
    return a === b ? 0 : a < b ? -1 : 1;
  }

  function colVal(row: HTMLTableRowElement, idx: number): string {
    const c = row.cells[idx];
    return c ? (c.getAttribute("data-sort-value") ?? c.textContent ?? "") : "";
  }

  function applyDropdownSort(key: string) {
    let sorted: HTMLTableRowElement[];
    if (key === "value") {
      sorted = [...defaultOrder].sort((a, b) =>
        cmpNum(a.dataset.value ?? "Infinity", b.dataset.value ?? "Infinity"),
      );
    } else if (key === "popularity") {
      sorted = [...defaultOrder].sort((a, b) => {
        const pa = parseFloat(a.dataset.popularity ?? "0");
        const pb = parseFloat(b.dataset.popularity ?? "0");
        if (pa !== pb) return pb - pa;
        return (a.dataset.name ?? "").localeCompare(b.dataset.name ?? "");
      });
    } else if (key === "name-asc") {
      sorted = [...defaultOrder].sort((a, b) =>
        (a.dataset.name ?? "").localeCompare(b.dataset.name ?? ""),
      );
    } else if (key === "name-desc") {
      sorted = [...defaultOrder].sort((a, b) =>
        (b.dataset.name ?? "").localeCompare(a.dataset.name ?? ""),
      );
    } else if (key in colIndex) {
      const idx = colIndex[key];
      sorted = [...defaultOrder].sort((a, b) => cmpNum(colVal(a, idx), colVal(b, idx)));
    } else {
      sorted = defaultOrder;
    }
    for (const row of sorted) tbody.appendChild(row);
    headerCells.forEach((cell) => cell.setAttribute("aria-sort", "none"));
    sortIndex = -1;
    sortMode = key;
    updateDivider();
  }

  sortTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenuOpen(Boolean(sortMenu?.hidden));
  });

  sortItems.forEach((item) => {
    item.addEventListener("click", () => {
      const key = item.dataset.sortKey ?? "popularity";
      sortItems.forEach((i) => i.setAttribute("aria-checked", String(i === item)));
      if (sortLabel) sortLabel.textContent = item.dataset.sortLabel ?? T.popularity;
      applyDropdownSort(key);
      setMenuOpen(false);
    });
  });

  document.addEventListener("click", (e) => {
    if (sortRoot && !sortRoot.contains(e.target as Node)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  rows().forEach((row) => {
    const href = row.getAttribute("data-href");
    if (!href) return;
    row.addEventListener("click", (e) => {
      if ((e.target as HTMLElement).closest("a")) return;
      window.location.href = href;
    });
  });

  const urlCat = new URLSearchParams(location.search).get("category");
  if (urlCat) {
    const match = categoryInputs.find((i) => i.value === urlCat);
    if (match) match.checked = true;
  }

  const drawer = document.getElementById("gw-filters");
  const drawerScrim = document.getElementById("gw-filters-scrim");
  const drawerOpenBtn = document.getElementById("gw-filters-open");
  const drawerCloseBtn = document.getElementById("gw-filters-close");

  function setDrawer(open: boolean) {
    if (!drawer || !drawerScrim) return;
    if (open) drawer.setAttribute("data-open", "");
    else drawer.removeAttribute("data-open");
    drawerScrim.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    drawerOpenBtn?.setAttribute("aria-expanded", String(open));
    if (open) drawerCloseBtn?.focus();
    else drawerOpenBtn?.focus();
  }

  drawerOpenBtn?.addEventListener("click", () => setDrawer(true));
  drawerCloseBtn?.addEventListener("click", () => setDrawer(false));
  drawerScrim?.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.hasAttribute("data-open")) setDrawer(false);
  });

  applyFilters();
}

const scrollBox = table?.closest<HTMLElement>(".gw-scroll");
if (scrollBox) {
  const fit = () => {
    const top = scrollBox.getBoundingClientRect().top + window.scrollY;
    const room = window.innerHeight - top - 16;
    const headerH = document.querySelector("header")?.getBoundingClientRect().height ?? 80;
    scrollBox.style.maxHeight = `${room >= 360 ? room : window.innerHeight - headerH - 16}px`;
  };
  fit();
  window.addEventListener("resize", fit);
}
