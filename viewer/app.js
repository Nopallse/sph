(() => {
  "use strict";

  const CATEGORY_LABELS = {
    presentation: "Presentasi & Ringkasan",
    analysis: "Analisis UX",
    diagrams: "Diagram Alur",
    root: "Dokumen Utama",
    sph_refs: "Referensi SPH",
  };

  const CATEGORY_ORDER = ["presentation", "analysis", "diagrams", "root", "sph_refs"];

  const state = {
    docs: [],
    images: [],
    others: [],
    currentPath: null,
    currentRaw: "",
    viewMode: "doc", // 'doc' | 'gallery'
    rawMode: false,
    lightboxIndex: -1,
    searchTimer: null,
  };

  const el = {
    sidebar: document.getElementById("sidebar"),
    sidebarNav: document.getElementById("sidebarNav"),
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    menuToggleBtn: document.getElementById("menuToggleBtn"),
    breadcrumb: document.getElementById("breadcrumb"),
    docPathPill: document.getElementById("docPathPill"),
    docSizeInfo: document.getElementById("docSizeInfo"),
    docContent: document.getElementById("docContent"),
    tocPanel: document.getElementById("tocPanel"),
    tocList: document.getElementById("tocList"),
    toggleRawBtn: document.getElementById("toggleRawBtn"),
    printBtn: document.getElementById("printBtn"),
    themeBtn: document.getElementById("themeBtn"),
    lightbox: document.getElementById("lightbox"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxPath: document.getElementById("lightboxPath"),
    lightboxDownload: document.getElementById("lightboxDownload"),
    lbPrevBtn: document.getElementById("lbPrevBtn"),
    lbNextBtn: document.getElementById("lbNextBtn"),
    lbCloseBtn: document.getElementById("lbCloseBtn"),
  };

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-") || "section";
  }

  function resolveRelativePath(baseFile, target) {
    if (!target) return "";
    if (/^(https?:|mailto:|tel:|#)/i.test(target)) return target;
    const cleanTarget = target.split("#")[0].split("?")[0];
    const baseParts = baseFile.split("/").slice(0, -1);
    const targetParts = cleanTarget.replace(/\\/g, "/").split("/");
    const stack = cleanTarget.startsWith("/") ? [] : [...baseParts];
    for (const part of targetParts) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (stack.length) stack.pop();
      } else {
        stack.push(part);
      }
    }
    return stack.join("/");
  }

  function isImagePath(p) {
    return /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(p);
  }

  /* ---------- Markdown Parser ---------- */
  function parseMarkdown(mdText) {
    const lines = mdText.replace(/\r\n/g, "\n").split("\n");

    // 1. Extract reference link definitions: [id]: url "optional title"
    const refs = {};
    const bodyLines = [];
    const refDefRegex = /^\[([^\]]+)\]:\s*(\S+)(?:\s+(?:"([^"]*)"|'([^']*)'|\(([^)]*)\)))?\s*$/;

    let inFence = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^```/.test(line.trim())) {
        inFence = !inFence;
        bodyLines.push(line);
        continue;
      }
      if (!inFence) {
        const m = line.match(refDefRegex);
        if (m) {
          refs[m[1].toLowerCase()] = {
            url: m[2],
            title: m[3] || m[4] || m[5] || "",
          };
          continue;
        }
      }
      bodyLines.push(line);
    }

    const mermaidBlocks = [];
    const htmlParts = [];
    let i = 0;

    function renderInline(raw) {
      let s = escapeHtml(raw);

      // Protect inline code spans
      const codeSpans = [];
      s = s.replace(/`([^`]+)`/g, (_, code) => {
        const idx = codeSpans.length;
        codeSpans.push(`<code>${code}</code>`);
        return `\u0000CODE${idx}\u0000`;
      });

      // Images: ![alt](url)
      s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt, url, title) => {
        const resolved = resolveRelativePath(state.currentPath || "", url);
        const src = /^(https?:|\/)/.test(url) ? url : "/" + resolved;
        const t = title ? ` title="${title}"` : "";
        return `<img src="${src}" alt="${alt}"${t} style="max-width:100%;border-radius:8px;border:1px solid var(--border);margin:8px 0;" />`;
      });

      // Inline links: [text](url "title")
      s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, text, url, title) => {
        const t = title ? ` title="${title}"` : "";
        return `<a href="${url}" data-md-link="${url}"${t}>${text}</a>`;
      });

      // Reference links: [text][ref] or [text][]
      s = s.replace(/\[([^\]]+)\]\[([^\]]*)\]/g, (full, text, refId) => {
        const key = (refId || text).toLowerCase();
        const def = refs[key];
        if (!def) return full;
        const t = def.title ? ` title="${escapeHtml(def.title)}"` : "";
        return `<a href="${escapeHtml(def.url)}" data-md-link="${escapeHtml(def.url)}"${t}>${text}</a>`;
      });

      // Bold & Italic
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>");
      s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>");

      // Evidence status badges
      s = s.replace(
        /\bOBSERVED(?:\s*·\s*(High|Medium|Low))?\b/g,
        (m) => `<span class="ev-badge ev-observed">${m}</span>`
      );
      s = s.replace(
        /\bINFERRED(?:\s*·\s*(High|Medium|Low))?\b/g,
        (m) => `<span class="ev-badge ev-inferred">${m}</span>`
      );
      s = s.replace(
        /\bNEEDS VALIDATION(?:\s*·\s*(High|Medium|Low))?\b/g,
        (m) => `<span class="ev-badge ev-validation">${m}</span>`
      );

      // Restore inline code
      s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)]);
      return s;
    }

    function isTableSeparator(line) {
      return /^\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?$/.test(line.trim());
    }

    function splitTableRow(line) {
      let row = line.trim();
      if (row.startsWith("|")) row = row.slice(1);
      if (row.endsWith("|")) row = row.slice(0, -1);
      return row.split("|").map((c) => c.trim());
    }

    while (i < bodyLines.length) {
      const line = bodyLines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Fenced code block
      const fenceMatch = trimmed.match(/^```(\w*)/);
      if (fenceMatch) {
        const lang = (fenceMatch[1] || "").toLowerCase();
        const codeLines = [];
        i++;
        while (i < bodyLines.length && !/^```/.test(bodyLines[i].trim())) {
          codeLines.push(bodyLines[i]);
          i++;
        }
        i++; // skip closing ```
        const codeText = codeLines.join("\n");
        if (lang === "mermaid") {
          const mIdx = mermaidBlocks.length;
          mermaidBlocks.push(codeText);
          htmlParts.push(`<div class="mermaid-slot" data-mermaid-idx="${mIdx}"></div>`);
        } else {
          htmlParts.push(
            `<pre><code class="language-${escapeHtml(lang)}">${escapeHtml(codeText)}</code></pre>`
          );
        }
        continue;
      }

      // Horizontal rule
      if (/^(\*{3,}|-{3,}|_{3,})$/.test(trimmed)) {
        htmlParts.push("<hr />");
        i++;
        continue;
      }

      // Headings
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const text = hMatch[2].replace(/\s+#*$/, "");
        const id = slugify(text);
        htmlParts.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
        i++;
        continue;
      }

      // Table
      if (
        trimmed.includes("|") &&
        i + 1 < bodyLines.length &&
        isTableSeparator(bodyLines[i + 1])
      ) {
        const headers = splitTableRow(trimmed);
        i += 2; // skip header & separator
        const rows = [];
        while (i < bodyLines.length && bodyLines[i].trim().includes("|") && bodyLines[i].trim() !== "") {
          rows.push(splitTableRow(bodyLines[i]));
          i++;
        }
        let tbl = '<div class="table-wrap"><table><thead><tr>';
        for (const h of headers) tbl += `<th>${renderInline(h)}</th>`;
        tbl += "</tr></thead><tbody>";
        for (const r of rows) {
          tbl += "<tr>";
          for (let c = 0; c < headers.length; c++) {
            tbl += `<td>${renderInline(r[c] || "")}</td>`;
          }
          tbl += "</tr>";
        }
        tbl += "</tbody></table></div>";
        htmlParts.push(tbl);
        continue;
      }

      // Blockquote
      if (trimmed.startsWith(">")) {
        const bqLines = [];
        while (i < bodyLines.length && bodyLines[i].trim().startsWith(">")) {
          bqLines.push(bodyLines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        htmlParts.push(`<blockquote><p>${renderInline(bqLines.join(" "))}</p></blockquote>`);
        continue;
      }

      // Unordered or Ordered list
      const ulMatch = line.match(/^(\s*)[-*+]\s+(.+)$/);
      const olMatch = line.match(/^(\s*)\d+\.\s+(.+)$/);
      if (ulMatch || olMatch) {
        const isOrdered = Boolean(olMatch);
        const tag = isOrdered ? "ol" : "ul";
        const items = [];
        while (i < bodyLines.length) {
          const cur = bodyLines[i];
          const m = isOrdered
            ? cur.match(/^(\s*)\d+\.\s+(.+)$/)
            : cur.match(/^(\s*)[-*+]\s+(.+)$/);
          if (m) {
            let itemText = m[2];
            // Task list checkbox
            itemText = itemText.replace(/^\[ \]\s+/, "☐ ").replace(/^\[x\]\s+/i, "☑ ");
            items.push(itemText);
            i++;
          } else if (cur.trim() && /^\s{2,}/.test(cur) && items.length) {
            items[items.length - 1] += " " + cur.trim();
            i++;
          } else {
            break;
          }
        }
        htmlParts.push(
          `<${tag}>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</${tag}>`
        );
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (i < bodyLines.length) {
        const cur = bodyLines[i];
        const t = cur.trim();
        if (
          !t ||
          /^```/.test(t) ||
          /^(#{1,4})\s+/.test(t) ||
          t.startsWith(">") ||
          /^(\*{3,}|-{3,}|_{3,})$/.test(t) ||
          /^(\s*)[-*+]\s+/.test(cur) ||
          /^(\s*)\d+\.\s+/.test(cur) ||
          (t.includes("|") && i + 1 < bodyLines.length && isTableSeparator(bodyLines[i + 1]))
        ) {
          break;
        }
        paraLines.push(t);
        i++;
      }
      htmlParts.push(`<p>${renderInline(paraLines.join(" "))}</p>`);
    }

    return { html: htmlParts.join("\n"), mermaidBlocks };
  }

  /* ---------- Mermaid Rendering ---------- */
  async function renderMermaidSlots(mermaidBlocks) {
    const slots = el.docContent.querySelectorAll(".mermaid-slot");
    if (!slots.length) return;

    const hasMermaid = typeof window.mermaid !== "undefined";
    if (hasMermaid) {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      window.mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? "dark" : "default",
        securityLevel: "loose",
      });
    }

    for (let idx = 0; idx < slots.length; idx++) {
      const slot = slots[idx];
      const code = mermaidBlocks[Number(slot.dataset.mermaidIdx)] || "";
      const card = document.createElement("div");
      card.className = "mermaid-card";

      const toolbar = document.createElement("div");
      toolbar.className = "mermaid-toolbar";
      toolbar.innerHTML = `
        <span>Diagram Mermaid #${idx + 1}</span>
        <div class="mermaid-toolbar-actions">
          <button class="btn" data-action="zoom-out" title="Perkecil">−</button>
          <button class="btn" data-action="zoom-reset" title="Reset ukuran">100%</button>
          <button class="btn" data-action="zoom-in" title="Perbesar">+</button>
          <button class="btn" data-action="toggle-src">Sumber</button>
          <button class="btn" data-action="copy-src">Salin</button>
        </div>
      `;

      const viewport = document.createElement("div");
      viewport.className = "mermaid-viewport";

      const srcPre = document.createElement("pre");
      srcPre.className = "mermaid-source";
      srcPre.innerHTML = `<code>${escapeHtml(code)}</code>`;

      card.appendChild(toolbar);
      card.appendChild(viewport);
      card.appendChild(srcPre);
      slot.replaceWith(card);

      let scale = 1;
      if (hasMermaid) {
        try {
          const uid = "mmd-" + Date.now() + "-" + idx;
          const { svg } = await window.mermaid.render(uid, code);
          viewport.innerHTML = svg;
        } catch (err) {
          viewport.innerHTML = `<div style="color:var(--val-text);font-size:13px;padding:8px;">Gagal merender diagram Mermaid: ${escapeHtml(String(err.message || err))}</div>`;
          srcPre.classList.add("visible");
        }
      } else {
        viewport.innerHTML = `<div style="color:var(--text-subtle);font-size:12.5px;padding:8px;">Mode offline / Mermaid CDN tidak tersedia. Menampilkan kode sumber diagram:</div>`;
        srcPre.classList.add("visible");
      }

      toolbar.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const action = btn.dataset.action;
        const svgEl = viewport.querySelector("svg");
        if (action === "zoom-in" && svgEl) {
          scale = Math.min(2.5, scale + 0.2);
          svgEl.style.transform = `scale(${scale})`;
        } else if (action === "zoom-out" && svgEl) {
          scale = Math.max(0.5, scale - 0.2);
          svgEl.style.transform = `scale(${scale})`;
        } else if (action === "zoom-reset" && svgEl) {
          scale = 1;
          svgEl.style.transform = "scale(1)";
        } else if (action === "toggle-src") {
          srcPre.classList.toggle("visible");
          btn.classList.toggle("active");
        } else if (action === "copy-src") {
          navigator.clipboard?.writeText(code).then(() => {
            const orig = btn.textContent;
            btn.textContent = "Tersalin!";
            setTimeout(() => (btn.textContent = orig), 1200);
          });
        }
      });
    }
  }

  /* ---------- Sidebar & Navigation ---------- */
  function renderSidebar(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const groups = {};
    for (const cat of CATEGORY_ORDER) groups[cat] = [];

    for (const doc of state.docs) {
      if (
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.path.toLowerCase().includes(q)
      ) {
        (groups[doc.category] || (groups[doc.category] = [])).push(doc);
      }
    }

    let html = "";
    for (const cat of CATEGORY_ORDER) {
      const list = groups[cat];
      if (!list || !list.length) continue;
      html += `<div class="nav-group">
        <div class="nav-group-title">
          <span>${CATEGORY_LABELS[cat] || cat}</span>
          <span class="nav-count">${list.length}</span>
        </div>`;
      for (const doc of list) {
        const active = state.viewMode === "doc" && state.currentPath === doc.path ? "active" : "";
        html += `<button class="nav-item ${active}" data-doc-path="${escapeHtml(doc.path)}">
          <span class="nav-item-title">${escapeHtml(doc.title)}</span>
          <span class="nav-item-sub">${escapeHtml(doc.name)}</span>
        </button>`;
      }
      html += `</div>`;
    }

    // Gallery button
    if (state.images.length) {
      const galActive = state.viewMode === "gallery" ? "active" : "";
      html += `<div class="nav-group">
        <div class="nav-group-title">
          <span>Referensi Visual</span>
          <span class="nav-count">${state.images.length}</span>
        </div>
        <button class="nav-item ${galActive}" data-gallery="eka">
          <span class="nav-item-title">Galeri Screenshot EKA</span>
          <span class="nav-item-sub">${state.images.length} gambar referensi</span>
        </button>
      </div>`;
    }

    if (!html) {
      html = `<div style="padding:12px;font-size:13px;color:var(--text-subtle);">Tidak ada file cocok.</div>`;
    }
    el.sidebarNav.innerHTML = html;
  }

  async function handleContentSearch(query) {
    const q = query.trim();
    if (!q) {
      renderSidebar("");
      return;
    }
    // Filter filenames immediately
    renderSidebar(q);
    if (q.length < 2) return;

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (el.searchInput.value.trim() !== q) return;

      let html = `<div class="nav-group">
        <div class="nav-group-title">
          <span>Hasil Pencarian Isi</span>
          <span class="nav-count">${data.results.length}</span>
        </div>`;

      if (!data.results.length) {
        html += `<div style="padding:8px 10px;font-size:12.5px;color:var(--text-subtle);">Tidak ditemukan kecocokan isi untuk "${escapeHtml(q)}".</div>`;
      } else {
        for (const r of data.results) {
          const snippet = r.matches[0] ? `Baris ${r.matches[0].line}: ${r.matches[0].text}` : r.path;
          html += `<button class="nav-item" data-doc-path="${escapeHtml(r.path)}">
            <span class="nav-item-title">${escapeHtml(r.title)}</span>
            <span class="nav-item-sub">${escapeHtml(r.path)}</span>
            <span class="search-match">${escapeHtml(snippet)}</span>
          </button>`;
        }
      }
      html += `</div>`;
      el.sidebarNav.innerHTML = html;
    } catch {
      // Fallback to filename filter already rendered
    }
  }

  /* ---------- Document & Gallery Views ---------- */
  async function openDocument(docPath, pushHash = true) {
    state.viewMode = "doc";
    state.currentPath = docPath;
    if (pushHash) {
      window.location.hash = `doc=${encodeURIComponent(docPath)}`;
    }
    el.sidebar.classList.remove("open");
    renderSidebar(el.searchInput.value);

    const docMeta = state.docs.find((d) => d.path === docPath);
    el.breadcrumb.textContent = docMeta ? `${CATEGORY_LABELS[docMeta.category] || "Dokumen"} / ${docMeta.name}` : docPath;
    el.docPathPill.textContent = docPath;
    el.docSizeInfo.textContent = docMeta ? formatBytes(docMeta.size) : "";
    el.toggleRawBtn.style.display = "inline-flex";

    try {
      const res = await fetch("/" + docPath.split("/").map(encodeURIComponent).join("/"));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      state.currentRaw = text;
      renderCurrentDocument();
    } catch (err) {
      el.docContent.innerHTML = `<p style="color:#dc2626;">Gagal memuat dokumen <code>${escapeHtml(docPath)}</code>: ${escapeHtml(err.message)}</p>`;
      el.tocList.innerHTML = "";
    }
  }

  async function renderCurrentDocument() {
    if (state.rawMode) {
      el.docContent.innerHTML = `<pre class="raw-pre"><code>${escapeHtml(state.currentRaw)}</code></pre>`;
      el.tocList.innerHTML = "";
      return;
    }

    const { html, mermaidBlocks } = parseMarkdown(state.currentRaw);
    el.docContent.innerHTML = html;
    buildTOC();
    await renderMermaidSlots(mermaidBlocks);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function buildTOC() {
    const headings = el.docContent.querySelectorAll("h2, h3");
    if (!headings.length) {
      el.tocList.innerHTML = `<li style="font-size:12px;color:var(--text-subtle);">Tidak ada sub-judul</li>`;
      return;
    }
    el.tocList.innerHTML = Array.from(headings)
      .map((h) => {
        const cls = h.tagName === "H3" ? "toc-item toc-h3" : "toc-item";
        return `<li class="${cls}"><a href="#${escapeHtml(h.id)}" data-toc-id="${escapeHtml(h.id)}">${escapeHtml(h.textContent)}</a></li>`;
      })
      .join("");
  }

  function openGallery(pushHash = true) {
    state.viewMode = "gallery";
    state.currentPath = null;
    if (pushHash) window.location.hash = "gallery=eka";
    el.sidebar.classList.remove("open");
    renderSidebar(el.searchInput.value);

    el.breadcrumb.textContent = "Referensi Visual / Galeri Screenshot EKA";
    el.docPathPill.textContent = "references/eka/";
    el.docSizeInfo.textContent = `${state.images.length} file gambar`;
    el.toggleRawBtn.style.display = "none";
    el.tocList.innerHTML = "";

    let html = `<h1>Galeri Screenshot EKA Hospital</h1>
      <p>Klik gambar mana saja untuk memperbesar dan menavigasi antar screenshot.</p>
      <div class="gallery-grid">`;

    state.images.forEach((img, idx) => {
      const src = "/" + img.path.split("/").map(encodeURIComponent).join("/");
      const num = String(idx + 1).padStart(3, "0");
      html += `<div class="gallery-card" data-img-index="${idx}">
        <img class="gallery-thumb" src="${src}" alt="${escapeHtml(img.name)}" loading="lazy" />
        <div class="gallery-caption">
          <span class="gallery-index">EKA-SCR-${num}</span>
          <div>${escapeHtml(img.name)}</div>
        </div>
      </div>`;
    });
    html += `</div>`;
    el.docContent.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ---------- Lightbox ---------- */
  function openLightboxByPath(relPath, title) {
    const idx = state.images.findIndex((im) => im.path === relPath);
    if (idx !== -1) {
      openLightboxByIndex(idx, title);
    } else {
      state.lightboxIndex = -1;
      const src = "/" + relPath.split("/").map(encodeURIComponent).join("/");
      el.lightboxTitle.textContent = title || relPath.split("/").pop();
      el.lightboxImg.src = src;
      el.lightboxPath.textContent = relPath;
      el.lightboxDownload.href = src;
      el.lbPrevBtn.style.display = "none";
      el.lbNextBtn.style.display = "none";
      el.lightbox.classList.add("open");
    }
  }

  function openLightboxByIndex(idx, customTitle) {
    if (idx < 0 || idx >= state.images.length) return;
    state.lightboxIndex = idx;
    const img = state.images[idx];
    const src = "/" + img.path.split("/").map(encodeURIComponent).join("/");
    const num = String(idx + 1).padStart(3, "0");
    el.lightboxTitle.textContent = customTitle || `EKA-SCR-${num} · ${img.name}`;
    el.lightboxImg.src = src;
    el.lightboxPath.textContent = `${img.path} (${formatBytes(img.size)})`;
    el.lightboxDownload.href = src;
    el.lbPrevBtn.style.display = "inline-flex";
    el.lbNextBtn.style.display = "inline-flex";
    el.lbPrevBtn.disabled = idx === 0;
    el.lbNextBtn.disabled = idx === state.images.length - 1;
    el.lightbox.classList.add("open");
  }

  function closeLightbox() {
    el.lightbox.classList.remove("open");
    el.lightboxImg.src = "";
  }

  /* ---------- Events ---------- */
  el.sidebarNav.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.docPath) {
      openDocument(btn.dataset.docPath);
    } else if (btn.dataset.gallery) {
      openGallery();
    }
  });

  el.docContent.addEventListener("click", (e) => {
    const galCard = e.target.closest(".gallery-card");
    if (galCard) {
      openLightboxByIndex(Number(galCard.dataset.imgIndex));
      return;
    }

    const link = e.target.closest("a[data-md-link]");
    if (!link) return;
    const rawHref = link.getAttribute("data-md-link");
    if (/^https?:\/\//i.test(rawHref)) {
      link.target = "_blank";
      link.rel = "noopener";
      return;
    }

    e.preventDefault();
    if (rawHref.startsWith("#")) {
      const targetEl = document.getElementById(rawHref.slice(1));
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const resolved = resolveRelativePath(state.currentPath || "", rawHref);
    if (isImagePath(resolved)) {
      openLightboxByPath(resolved, link.getAttribute("title") || link.textContent);
    } else if (/\.md$/i.test(resolved) || /\.txt$/i.test(resolved)) {
      openDocument(resolved);
    } else {
      window.open("/" + resolved, "_blank");
    }
  });

  el.tocList.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-toc-id]");
    if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.dataset.tocId);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });

  el.searchInput.addEventListener("input", () => {
    const val = el.searchInput.value;
    el.searchClearBtn.classList.toggle("visible", Boolean(val));
    clearTimeout(state.searchTimer);
    state.searchTimer = setTimeout(() => handleContentSearch(val), 200);
  });

  el.searchClearBtn.addEventListener("click", () => {
    el.searchInput.value = "";
    el.searchClearBtn.classList.remove("visible");
    renderSidebar("");
  });

  el.toggleRawBtn.addEventListener("click", () => {
    state.rawMode = !state.rawMode;
    el.toggleRawBtn.classList.toggle("active", state.rawMode);
    renderCurrentDocument();
  });

  el.printBtn.addEventListener("click", () => window.print());

  el.themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sph-viewer-theme", next);
    el.themeBtn.textContent = next === "dark" ? "Mode Terang" : "Mode Gelap";
    if (state.viewMode === "doc" && !state.rawMode) renderCurrentDocument();
  });

  el.menuToggleBtn.addEventListener("click", () => {
    el.sidebar.classList.toggle("open");
  });

  el.lbCloseBtn.addEventListener("click", closeLightbox);
  el.lightbox.addEventListener("click", (e) => {
    if (e.target === el.lightbox) closeLightbox();
  });
  el.lbPrevBtn.addEventListener("click", () => openLightboxByIndex(state.lightboxIndex - 1));
  el.lbNextBtn.addEventListener("click", () => openLightboxByIndex(state.lightboxIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!el.lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightboxByIndex(state.lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightboxByIndex(state.lightboxIndex + 1);
  });

  window.addEventListener("hashchange", () => {
    routeFromHash();
  });

  function routeFromHash() {
    const h = window.location.hash;
    if (h.startsWith("#doc=")) {
      const p = decodeURIComponent(h.slice(5));
      if (p !== state.currentPath || state.viewMode !== "doc") {
        openDocument(p, false);
      }
      return true;
    }
    if (h === "#gallery=eka") {
      openGallery(false);
      return true;
    }
    return false;
  }

  /* ---------- Init ---------- */
  async function init() {
    const savedTheme = localStorage.getItem("sph-viewer-theme") || "light";
    if (savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      el.themeBtn.textContent = "Mode Terang";
    }

    try {
      const res = await fetch("/api/files");
      if (!res.ok) throw new Error("Gagal mengambil daftar file");
      const data = await res.json();
      state.docs = data.docs || [];
      state.images = data.images || [];
      state.others = data.others || [];

      renderSidebar();

      if (!routeFromHash()) {
        const preferred =
          state.docs.find((d) => d.path === "presentation/EXECUTIVE_SUMMARY.md") ||
          state.docs.find((d) => d.path === "README.md") ||
          state.docs[0];
        if (preferred) {
          openDocument(preferred.path);
        } else if (state.images.length) {
          openGallery();
        }
      }
    } catch (err) {
      el.docContent.innerHTML = `<p style="color:#dc2626;">Gagal terhubung ke server viewer: ${escapeHtml(err.message)}. Pastikan Anda menjalankan <code>python viewer/server.py</code> atau <code>buka-viewer.bat</code>.</p>`;
    }
  }

  init();
})();
