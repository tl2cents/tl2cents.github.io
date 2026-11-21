/* Right-click desktop context menu, built-in Blogs notepad folder, interactive user folders, and personal photo widget. */
(() => {
  "use strict";
  const desktop = document.getElementById("desktop");
  const menu = document.getElementById("desktop-context-menu");
  if (!desktop || !menu) return;

  const folderGrid = document.getElementById("desktop-folder-grid");
  const folderWindow = document.getElementById("window-user-folder");
  const folderTitleEl = document.getElementById("user-folder-window-title");
  const folderPathEl = document.getElementById("user-folder-path");
  const folderNotesEl = document.getElementById("user-folder-notes");
  const folderRenameBtn = document.getElementById("user-folder-rename-btn");
  const folderDeleteBtn = document.getElementById("user-folder-delete-btn");

  const BUILTIN_BLOGS_ID = "blogs";
  const BUILTIN_FOLDER_DEFS = [
    { id: "blogs", windowId: "blogs", en: "Blogs", zh: "博客", iconHref: "#app-blogs-folder" },
    { id: "projects", windowId: "projects", en: "Projects", zh: "项目", iconHref: "#app-projects-folder" },
    { id: "photography", windowId: "photography", en: "Photography", zh: "摄影", iconHref: "#app-photography-folder" },
    { id: "ai-gallery", windowId: "ai-gallery", en: "AI Gallery", zh: "AI 相册", iconHref: "#app-ai-gallery-folder" }
  ];
  try {
    const rawLabels = document.getElementById("desktop-app-labels")?.textContent?.trim();
    if (rawLabels) {
      const parsed = JSON.parse(rawLabels);
      if (parsed && typeof parsed === "object") {
        for (const def of BUILTIN_FOLDER_DEFS) {
          const entry = parsed[def.id];
          if (entry && typeof entry === "object") {
            if (entry.en) def.en = String(entry.en);
            if (entry.zh) def.zh = String(entry.zh);
          }
        }
      }
    }
  } catch (_) {}
  const BUILTIN_FOLDER_IDS = new Set(BUILTIN_FOLDER_DEFS.map(item => item.id));
  const STORAGE_KEY = "tang-desktop-user-folders-v1";
  const FILES_STORAGE_KEY = "tang-desktop-user-files-v1";
  const WALLPAPER_ORDER = ["clouds", "present", "republic", "tang", "mingqing", "ice", "chaos", "future"];
  const blocked = '.os-window,.scene-dock,.desktop-context-menu,.desktop-widgets,button,a,input,select,textarea,summary,[role="button"],[contenteditable],[data-drag]';

  const fileWindow = document.getElementById("window-user-file");
  const fileTitleEl = document.getElementById("user-file-window-title");
  const filePathEl = document.getElementById("user-file-path");
  const fileEditorEl = document.getElementById("user-file-editor");
  const filePreviewEl = document.getElementById("user-file-preview");
  const filePanesEl = document.getElementById("user-file-panes");
  const fileViewSegEl = document.getElementById("user-file-view-seg");
  const fileRenameBtn = document.getElementById("user-file-rename-btn");
  const fileDeleteBtn = document.getElementById("user-file-delete-btn");
  const fileStatsEl = document.getElementById("user-file-stats");
  const fileSavedEl = document.getElementById("user-file-saved");

  const locked = () => document.documentElement.dataset.desktopLocked === "true";
  const hasSelection = () => Boolean(window.getSelection?.()?.toString());
  const currentLang = () => window.TangDesktop?.getLanguage?.() === "zh" ? "zh" : "en";
  const local = (en, zh) => currentLang() === "zh" ? zh : en;

  let folders = [];
  let userFiles = [];
  let selectedFolderId = null;
  let contextFolderId = null;
  let activeOpenFolderId = null;
  let activeOpenFileId = null;
  let activeFileView = "edit";

  function inferFileFormat(name, explicit) {
    if (/\.md$/i.test(name || "")) return "md";
    if (/\.txt$/i.test(name || "")) return "txt";
    return explicit === "md" ? "md" : "txt";
  }

  function normalizeFileName(rawName, format) {
    const clean = (rawName || "").trim().slice(0, 48);
    if (!clean) return format === "md" ? "untitled.md" : "untitled.txt";
    if (/\.(md|txt)$/i.test(clean)) return clean;
    return `${clean}.${format === "md" ? "md" : "txt"}`;
  }

  function loadFolders() {
    folders = [];
    userFiles = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          folders = parsed
            .filter(item =>
              item &&
              typeof item.id === "string" &&
              item.id !== "field-notes" &&
              !BUILTIN_FOLDER_IDS.has(item.id) &&
              typeof item.name === "string"
            )
            .slice(0, 24)
            .map(item => ({
              id: item.id,
              name: item.name.slice(0, 40) || "Untitled Folder",
              notes: typeof item.notes === "string" ? item.notes.slice(0, 8000) : ""
            }));
        }
      }
      const rawFiles = localStorage.getItem(FILES_STORAGE_KEY);
      if (rawFiles) {
        const parsedFiles = JSON.parse(rawFiles);
        if (Array.isArray(parsedFiles)) {
          userFiles = parsedFiles
            .filter(item =>
              item &&
              typeof item.id === "string" &&
              !BUILTIN_FOLDER_IDS.has(item.id) &&
              typeof item.name === "string"
            )
            .slice(0, 32)
            .map(item => {
              const format = inferFileFormat(item.name, item.format);
              return {
                id: item.id,
                name: normalizeFileName(item.name, format),
                format,
                content: typeof item.content === "string" ? item.content.slice(0, 64000) : ""
              };
            });
        }
      }
    } catch (_) {}
  }

  function saveFolders() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(folders));
    } catch (_) {}
  }

  function saveFiles() {
    try {
      localStorage.setItem(FILES_STORAGE_KEY, JSON.stringify(userFiles));
    } catch (_) {}
  }

  function setSelectedFolder(id) {
    selectedFolderId = id;
    if (!folderGrid) return;
    folderGrid.querySelectorAll(".desktop-folder-item").forEach(el => {
      el.classList.toggle("is-selected", el.dataset.folderId === id);
    });
  }

  function openBlogsNotebook(triggerEl, focusPostId = null) {
    if (locked()) return;
    window.TangDesktop?.openWindow?.(BUILTIN_BLOGS_ID, triggerEl);
    if (focusPostId) selectBlogPost(focusPostId, true);
  }

  const INLINE_MD_TRIGGER = /[*`\[~]/;
  const INLINE_MD_TOKEN = /`([^`]+)`|\*\*(?!\s)(.+?)(?<!\s)\*\*|~~(?!\s)(.+?)(?<!\s)~~|\[([^\]]+)\]\(([^)\s]+)\)|(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g;

  function isSafeMarkdownHref(rawHref) {
    return /^(?:https?:\/\/|mailto:|\/(?!\/)|#)/i.test(rawHref);
  }

  function stripInlineMarkdown(rawText) {
    return String(rawText ?? "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1")
      .replace(/\*\*(?!\s)(.+?)(?<!\s)\*\*/g, "$1")
      .replace(/~~(?!\s)(.+?)(?<!\s)~~/g, "$1")
      .replace(/(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g, "$1");
  }

  function appendInlineMarkdown(parent, source, depth = 0, insideAnchor = false) {
    const text = String(source ?? "");
    if (!text) return;
    if (depth > 6 || !INLINE_MD_TRIGGER.test(text) || typeof document.createElement !== "function") {
      parent.append(text);
      return;
    }
    let lastIndex = 0;
    for (const match of text.matchAll(INLINE_MD_TOKEN)) {
      if (match.index > lastIndex) {
        parent.append(text.slice(lastIndex, match.index));
      }
      const [tok, codeText, boldText, strikeText, linkLabel, linkHref, italicText] = match;
      if (codeText !== undefined) {
        const el = document.createElement("code");
        el.textContent = codeText;
        parent.append(el);
      } else if (boldText !== undefined) {
        const el = document.createElement("strong");
        appendInlineMarkdown(el, boldText, depth + 1, insideAnchor);
        parent.append(el);
      } else if (strikeText !== undefined) {
        const el = document.createElement("del");
        appendInlineMarkdown(el, strikeText, depth + 1, insideAnchor);
        parent.append(el);
      } else if (linkLabel !== undefined && linkHref !== undefined) {
        const href = linkHref.trim();
        if (isSafeMarkdownHref(href)) {
          if (insideAnchor) {
            const span = document.createElement("span");
            span.className = "md-inline-link";
            appendInlineMarkdown(span, linkLabel, depth + 1, true);
            span.addEventListener?.("click", event => {
              event.preventDefault();
              event.stopPropagation();
              window.open?.(href, "_blank", "noopener,noreferrer");
            });
            parent.append(span);
          } else {
            const a = document.createElement("a");
            a.href = href;
            if (/^https?:\/\//i.test(href) || /\.pdf(?:$|[?#])/i.test(href)) {
              a.target = "_blank";
              a.rel = "noopener noreferrer";
            }
            appendInlineMarkdown(a, linkLabel, depth + 1, true);
            parent.append(a);
          }
        } else {
          parent.append(tok);
        }
      } else if (italicText !== undefined) {
        const el = document.createElement("em");
        appendInlineMarkdown(el, italicText, depth + 1, insideAnchor);
        parent.append(el);
      }
      lastIndex = match.index + tok.length;
    }
    if (lastIndex < text.length) parent.append(text.slice(lastIndex));
  }

  function renderInlineMarkdown(element, rawText) {
    if (!element) return;
    const text = String(rawText ?? "");
    if (!INLINE_MD_TRIGGER.test(text) || typeof element.append !== "function" || typeof document.createElement !== "function") {
      element.textContent = text;
      return;
    }
    const insideAnchor = Boolean(element.closest?.("a"));
    element.textContent = "";
    appendInlineMarkdown(element, text, 0, insideAnchor);
  }

  function renderMarkdownInto(container, source) {
    if (!container || typeof document.createElement !== "function") return;
    container.textContent = "";
    const text = String(source || "");
    if (!text.trim()) {
      const empty = document.createElement("p");
      empty.className = "md-empty";
      empty.textContent = local("Nothing to preview yet.", "暂无可预览的 Markdown 内容。");
      container.append(empty);
      return;
    }

    const lines = text.replace(/\r\n?/g, "\n").split("\n");
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (/^```/.test(line.trim())) {
        const codeLines = [];
        i += 1;
        while (i < lines.length && !/^```/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        const pre = document.createElement("pre");
        const code = document.createElement("code");
        code.textContent = codeLines.join("\n");
        pre.append(code);
        container.append(pre);
        continue;
      }
      const hMatch = /^(#{1,4})\s+(.+)$/.exec(line);
      if (hMatch) {
        const h = document.createElement(`h${hMatch[1].length}`);
        appendInlineMarkdown(h, hMatch[2]);
        container.append(h);
        i += 1;
        continue;
      }
      if (/^(\*\*\*+|---+|___+)\s*$/.test(line.trim())) {
        container.append(document.createElement("hr"));
        i += 1;
        continue;
      }
      if (/^>\s?/.test(line)) {
        const bq = document.createElement("blockquote");
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i += 1;
        }
        const p = document.createElement("p");
        appendInlineMarkdown(p, quoteLines.join(" "));
        bq.append(p);
        container.append(bq);
        continue;
      }
      if (/^[-*+]\s+/.test(line)) {
        const ul = document.createElement("ul");
        while (i < lines.length && /^[-*+]\s+/.test(lines[i])) {
          const li = document.createElement("li");
          appendInlineMarkdown(li, lines[i].replace(/^[-*+]\s+/, ""));
          ul.append(li);
          i += 1;
        }
        container.append(ul);
        continue;
      }
      if (/^\d+\.\s+/.test(line)) {
        const ol = document.createElement("ol");
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          const li = document.createElement("li");
          appendInlineMarkdown(li, lines[i].replace(/^\d+\.\s+/, ""));
          ol.append(li);
          i += 1;
        }
        container.append(ol);
        continue;
      }
      if (!line.trim()) {
        i += 1;
        continue;
      }
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4}\s+|```|>\s?|[-*+]\s+|\d+\.\s+|(\*\*\*+|---+|___+)\s*$)/.test(lines[i])
      ) {
        paraLines.push(lines[i]);
        i += 1;
      }
      const p = document.createElement("p");
      appendInlineMarkdown(p, paraLines.join(" "));
      container.append(p);
    }
  }

  function syncUserFileUi() {
    const file = activeOpenFileId ? userFiles.find(f => f.id === activeOpenFileId) : null;
    if (!file || !fileWindow) return;
    if (fileTitleEl) fileTitleEl.textContent = file.name;
    if (filePathEl) filePathEl.textContent = `desktop / ${file.name}`;
    window.TangDesktop?.setWindowTitle?.("user-file", { en: file.name, zh: file.name });

    const isMd = file.format === "md";
    fileWindow.querySelectorAll("[data-file-format]").forEach(btn => {
      const active = btn.dataset.fileFormat === file.format;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (fileViewSegEl) fileViewSegEl.hidden = !isMd;
    const effectiveView = isMd ? activeFileView : "edit";
    if (filePanesEl) filePanesEl.dataset.view = effectiveView;
    fileWindow.querySelectorAll("[data-file-view]").forEach(btn => {
      const active = btn.dataset.fileView === effectiveView;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (fileEditorEl) {
      fileEditorEl.hidden = effectiveView === "preview";
      fileEditorEl.placeholder = isMd
        ? local("Write Markdown (# headings, **bold**, lists, code)...", "输入 Markdown（支持 # 标题、**加粗**、列表、代码块）...")
        : local("Write plain text here...", "在这里写纯文本内容...");
    }
    if (filePreviewEl) {
      filePreviewEl.hidden = !isMd || effectiveView === "edit";
      if (!filePreviewEl.hidden) renderMarkdownInto(filePreviewEl, file.content);
    }
    if (fileStatsEl) {
      const lineCount = file.content ? file.content.split("\n").length : 1;
      const charCount = file.content.length;
      fileStatsEl.textContent = currentLang() === "zh"
        ? `${lineCount} 行 · ${charCount} 字`
        : `${lineCount} ${lineCount === 1 ? "line" : "lines"} · ${charCount} chars`;
    }
    if (fileSavedEl) {
      fileSavedEl.textContent = isMd
        ? local("Markdown · Saved locally", "Markdown · 已保存本地")
        : local("Plain Text · Saved locally", "纯文本 · 已保存本地");
    }
  }

  function openUserFile(entry, triggerEl) {
    if (!entry || !fileWindow) return;
    activeOpenFileId = entry.id;
    activeFileView = entry.format === "md" && activeFileView === "preview" ? "split" : activeFileView;
    if (fileEditorEl) fileEditorEl.value = entry.content || "";
    syncUserFileUi();
    window.TangDesktop?.openWindow?.("user-file", triggerEl);
    if (fileEditorEl && !fileEditorEl.hidden) fileEditorEl.focus?.({ preventScroll: true });
  }

  function openFolderById(id, triggerEl) {
    if (locked()) return;
    if (id === BUILTIN_BLOGS_ID) {
      openBlogsNotebook(triggerEl);
      return;
    }
    const builtinDef = BUILTIN_FOLDER_DEFS.find(item => item.id === id);
    if (builtinDef) {
      window.TangDesktop?.openWindow?.(builtinDef.windowId, triggerEl);
      return;
    }
    const fileEntry = userFiles.find(f => f.id === id);
    if (fileEntry) {
      openUserFile(fileEntry, triggerEl);
      return;
    }
    const entry = folders.find(f => f.id === id);
    if (!entry || !folderWindow) return;
    activeOpenFolderId = entry.id;
    if (folderTitleEl) folderTitleEl.textContent = entry.name;
    if (folderPathEl) folderPathEl.textContent = `desktop / ${entry.name}`;
    if (folderNotesEl) folderNotesEl.value = entry.notes || "";
    window.TangDesktop?.setWindowTitle?.("user-folder", { en: entry.name, zh: entry.name });
    window.TangDesktop?.openWindow?.("user-folder", triggerEl);
  }

  function startInlineRename(id) {
    if (!folderGrid || locked() || BUILTIN_FOLDER_IDS.has(id)) return;
    const itemEl = folderGrid.querySelector(`[data-folder-id="${id}"]`);
    const folderEntry = folders.find(f => f.id === id);
    const fileEntry = !folderEntry ? userFiles.find(f => f.id === id) : null;
    const entry = folderEntry || fileEntry;
    if (!itemEl || !entry) return;
    const labelSpan = itemEl.querySelector(".desktop-folder-label");
    if (!labelSpan) return;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "desktop-folder-rename-input";
    input.value = entry.name;
    input.maxLength = 42;
    labelSpan.replaceWith(input);
    input.focus?.();
    input.select?.();

    let committed = false;
    const commit = (cancel = false) => {
      if (committed) return;
      committed = true;
      if (!cancel) {
        const nextName = input.value.trim();
        if (nextName && nextName.toLowerCase() !== "blogs") {
          if (fileEntry) {
            fileEntry.format = inferFileFormat(nextName, fileEntry.format);
            fileEntry.name = normalizeFileName(nextName, fileEntry.format);
          } else {
            entry.name = nextName;
          }
        }
        if (fileEntry) {
          saveFiles();
          if (activeOpenFileId === fileEntry.id) syncUserFileUi();
        } else {
          saveFolders();
          if (activeOpenFolderId === entry.id) {
            if (folderTitleEl) folderTitleEl.textContent = entry.name;
            if (folderPathEl) folderPathEl.textContent = `desktop / ${entry.name}`;
            window.TangDesktop?.setWindowTitle?.("user-folder", { en: entry.name, zh: entry.name });
          }
        }
      }
      renderFolders();
      setSelectedFolder(entry.id);
    };

    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        commit(false);
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        commit(true);
      }
    });
    input.addEventListener("blur", () => commit(false));
  }

  function createNewFolder() {
    if (locked() || folders.length >= 24) return;
    const base = local("Untitled Folder", "新建文件夹");
    let name = base;
    let suffix = 2;
    while (folders.some(f => f.name === name)) {
      name = `${base} ${suffix++}`;
    }
    const id = `folder-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    folders.push({ id, name, notes: "" });
    saveFolders();
    renderFolders();
    setSelectedFolder(id);
    startInlineRename(id);
  }

  function createNewFile(format = "md") {
    if (locked() || userFiles.length >= 32) return;
    const cleanFmt = format === "txt" ? "txt" : "md";
    const ext = `.${cleanFmt}`;
    const stem = local("untitled", "未命名笔记");
    let name = `${stem}${ext}`;
    let suffix = 2;
    while (userFiles.some(f => f.name === name)) {
      name = `${stem}-${suffix++}${ext}`;
    }
    const id = `file-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const entry = { id, name, format: cleanFmt, content: "" };
    userFiles.push(entry);
    saveFiles();
    renderFolders();
    setSelectedFolder(id);
    activeFileView = cleanFmt === "md" && (typeof innerWidth === "number" ? innerWidth : 800) > 760 ? "split" : "edit";
    const btn = folderGrid?.querySelector(`[data-folder-id="${id}"]`);
    openUserFile(entry, btn);
  }

  function deleteFolder(id) {
    if (BUILTIN_FOLDER_IDS.has(id)) return;
    const fIdx = folders.findIndex(f => f.id === id);
    if (fIdx >= 0) {
      folders.splice(fIdx, 1);
      saveFolders();
      if (activeOpenFolderId === id) {
        activeOpenFolderId = null;
        window.TangDesktop?.closeWindow?.("user-folder");
      }
      if (selectedFolderId === id) selectedFolderId = null;
      renderFolders();
      return;
    }
    const fileIdx = userFiles.findIndex(f => f.id === id);
    if (fileIdx >= 0) {
      userFiles.splice(fileIdx, 1);
      saveFiles();
      if (activeOpenFileId === id) {
        activeOpenFileId = null;
        window.TangDesktop?.closeWindow?.("user-file");
      }
      if (selectedFolderId === id) selectedFolderId = null;
      renderFolders();
    }
  }

  function createDesktopFolderNode({ id, name, iconHref, builtin = false }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "desktop-folder-item" + (id === selectedFolderId ? " is-selected" : "");
    btn.dataset.folderId = id;
    if (builtin) btn.dataset.builtinFolder = "true";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", iconHref);
    svg.append(use);

    const label = document.createElement("span");
    label.className = "desktop-folder-label";
    label.textContent = name;

    btn.append(svg, label);

    btn.addEventListener("click", event => {
      event.stopPropagation();
      setSelectedFolder(id);
      if (builtin) openFolderById(id, btn);
    });
    btn.addEventListener("dblclick", event => {
      event.stopPropagation();
      openFolderById(id, btn);
    });
    btn.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        openFolderById(id, btn);
      }
    });
    return btn;
  }

  function renderFolders() {
    if (!folderGrid || typeof document.createElementNS !== "function") return;
    const isZh = currentLang() === "zh";
    folderGrid.textContent = "";
    for (const def of BUILTIN_FOLDER_DEFS) {
      folderGrid.append(
        createDesktopFolderNode({
          id: def.id,
          name: isZh ? def.zh : def.en,
          iconHref: def.iconHref,
          builtin: true
        })
      );
    }
    for (const entry of folders) {
      folderGrid.append(
        createDesktopFolderNode({
          id: entry.id,
          name: entry.name,
          iconHref: "#app-desktop-folder",
          builtin: false
        })
      );
    }
    for (const file of userFiles) {
      folderGrid.append(
        createDesktopFolderNode({
          id: file.id,
          name: file.name,
          iconHref: file.format === "md" ? "#app-desktop-file-md" : "#app-desktop-file-txt",
          builtin: false
        })
      );
    }
  }

  if (folderNotesEl) {
    folderNotesEl.addEventListener("input", () => {
      if (!activeOpenFolderId) return;
      const entry = folders.find(f => f.id === activeOpenFolderId);
      if (entry) {
        entry.notes = folderNotesEl.value;
        saveFolders();
      }
    });
  }
  folderRenameBtn?.addEventListener("click", () => {
    if (activeOpenFolderId) startInlineRename(activeOpenFolderId);
  });
  folderDeleteBtn?.addEventListener("click", () => {
    if (activeOpenFolderId) deleteFolder(activeOpenFolderId);
  });

  if (fileEditorEl) {
    fileEditorEl.addEventListener("input", () => {
      if (!activeOpenFileId) return;
      const file = userFiles.find(f => f.id === activeOpenFileId);
      if (!file) return;
      file.content = fileEditorEl.value.slice(0, 64000);
      saveFiles();
      syncUserFileUi();
    });
    fileEditorEl.addEventListener("keydown", event => {
      if (event.key === "Tab" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        const start = fileEditorEl.selectionStart ?? 0;
        const end = fileEditorEl.selectionEnd ?? start;
        const val = fileEditorEl.value;
        fileEditorEl.value = val.slice(0, start) + "  " + val.slice(end);
        fileEditorEl.selectionStart = fileEditorEl.selectionEnd = start + 2;
        fileEditorEl.dispatchEvent(new Event("input"));
      }
    });
  }
  fileWindow?.addEventListener("click", event => {
    const fmtBtn = event.target.closest?.("[data-file-format]");
    if (fmtBtn && activeOpenFileId) {
      const file = userFiles.find(f => f.id === activeOpenFileId);
      if (!file) return;
      const nextFmt = fmtBtn.dataset.fileFormat === "md" ? "md" : "txt";
      if (file.format !== nextFmt) {
        file.format = nextFmt;
        file.name = file.name.replace(/\.(md|txt)$/i, `.${nextFmt}`);
        if (!/\.(md|txt)$/i.test(file.name)) file.name = `${file.name}.${nextFmt}`;
        saveFiles();
        renderFolders();
        syncUserFileUi();
      }
      return;
    }
    const viewBtn = event.target.closest?.("[data-file-view]");
    if (viewBtn) {
      activeFileView = viewBtn.dataset.fileView || "edit";
      syncUserFileUi();
    }
  });
  fileRenameBtn?.addEventListener("click", () => {
    if (activeOpenFileId) startInlineRename(activeOpenFileId);
  });
  fileDeleteBtn?.addEventListener("click", () => {
    if (activeOpenFileId) deleteFolder(activeOpenFileId);
  });

  // ── Blogs Notepad Window ──
  const blogsWindow = document.getElementById("window-blogs");
  const blogsSearchInput = document.getElementById("blogs-search-input");
  const blogsSearchClear = document.getElementById("blogs-search-clear");
  const blogsTagPicker = document.getElementById("blogs-tag-picker");
  const blogsFilterInput = document.getElementById("blogs-filter-input");
  const blogsFilterClear = document.getElementById("blogs-filter-clear");
  const blogsFilterPopup = document.getElementById("blogs-filter-popup");
  const blogsFilterList = document.getElementById("blogs-filter-list");
  const blogsFilterEmpty = document.getElementById("blogs-filter-empty");
  const blogsTagOptions = document.getElementById("blogs-tag-options");
  const blogsTopicOptions = document.getElementById("blogs-topic-options");
  const blogsNoteList = document.getElementById("blogs-note-list");
  const blogsEmptyState = document.getElementById("blogs-empty-state");
  const blogsReader = document.getElementById("blogs-reader");
  const detailDateEl = document.getElementById("blogs-detail-date");
  const detailCatEl = document.getElementById("blogs-detail-cat");
  const detailReadingEl = document.getElementById("blogs-detail-reading");
  const detailBilingualEl = document.getElementById("blogs-detail-bilingual");
  const detailTitleEl = document.getElementById("blogs-detail-title");
  const detailSummaryEl = document.getElementById("blogs-detail-summary");
  const detailOpenEl = document.getElementById("blogs-detail-open");
  const detailAltLangEl = document.getElementById("blogs-detail-alt-lang");
  const detailAltLabelEl = document.getElementById("blogs-detail-alt-label");

  let activeBlogId = null;
  let selectedBlogFilter = "";
  let activeBlogOption = null;

  function blogNoteItems() {
    return blogsNoteList ? [...blogsNoteList.querySelectorAll(".blogs-note-item")] : [];
  }

  function visibleBlogItems() {
    return blogNoteItems().filter(item => !item.hidden);
  }

  function blogTags(item) {
    return (item.dataset.tags || "").split(",").map(tag => tag.trim()).filter(Boolean);
  }

  function populateBlogTags() {
    if (!blogsTagOptions) return;
    const tags = new Map();
    for (const item of blogNoteItems()) {
      for (const tag of blogTags(item)) {
        const key = tag.toLowerCase();
        if (!tags.has(key)) tags.set(key, tag);
      }
    }
    const sorted = [...tags].sort((a, b) => a[1].localeCompare(b[1], "en"));
    sorted.forEach(([key, tag], index) => {
      const option = document.createElement("div");
      option.className = "blogs-filter-option";
      option.setAttribute("id", `blogs-tag-option-${index}`);
      option.setAttribute("role", "option");
      option.dataset.blogFilter = `tag:${key}`;
      option.textContent = tag;
      blogsTagOptions.append(option);
    });
  }

  function blogFilterOptions() {
    return [...(blogsFilterList?.querySelectorAll("[data-blog-filter]") || [])];
  }

  function setActiveBlogOption(option) {
    activeBlogOption?.classList.remove("is-active");
    activeBlogOption = option;
    if (!option) {
      blogsFilterInput.removeAttribute("aria-activedescendant");
      return;
    }
    option.classList.add("is-active");
    blogsFilterInput.setAttribute("aria-activedescendant", option.getAttribute("id"));
    const bounds = option.getBoundingClientRect();
    const popup = blogsFilterPopup.getBoundingClientRect();
    if (bounds.top < popup.top) blogsFilterPopup.scrollTop -= popup.top - bounds.top;
    else if (bounds.bottom > popup.bottom) blogsFilterPopup.scrollTop += bounds.bottom - popup.bottom;
  }

  function syncBlogFilterOptions() {
    if (!blogsFilterInput || !blogsFilterPopup) return;
    const open = !blogsFilterPopup.hidden;
    const query = open ? blogsFilterInput.value.trim().toLowerCase() : "";
    const options = blogFilterOptions();
    for (const option of options) {
      const { worldEn, worldZh } = option.dataset;
      if (worldEn) option.textContent = local(worldEn, worldZh);
      option.hidden = ![option.textContent, worldEn, worldZh].some(label => label?.toLowerCase().includes(query));
      option.setAttribute("aria-selected", String(option.dataset.blogFilter === selectedBlogFilter));
    }
    for (const group of [blogsTagOptions, blogsTopicOptions]) {
      if (group) group.hidden = !options.some(option => group.contains(option) && !option.hidden);
    }
    if (blogsFilterEmpty) blogsFilterEmpty.hidden = options.some(option => !option.hidden);
    if (activeBlogOption?.hidden) setActiveBlogOption(null);
    if (blogsFilterClear) blogsFilterClear.hidden = !selectedBlogFilter;
    blogsFilterInput.placeholder = open ? local("Find tags…", "查找标签…") : local("All tags", "全部标签");
    if (!open) {
      blogsFilterInput.value = selectedBlogFilter ? options.find(option => option.dataset.blogFilter === selectedBlogFilter)?.textContent || "" : "";
    }
  }

  function setBlogFilterOpen(open) {
    if (!blogsFilterInput || !blogsFilterPopup || open !== blogsFilterPopup.hidden) return;
    blogsFilterPopup.hidden = !open;
    blogsFilterInput.setAttribute("aria-expanded", String(open));
    if (open) {
      blogsFilterInput.value = "";
      blogsFilterPopup.scrollTop = 0;
    }
    setActiveBlogOption(null);
    syncBlogFilterOptions();
    if (!open && document.activeElement === blogsFilterInput) blogsFilterInput.select();
  }

  function selectBlogFilter(value) {
    selectedBlogFilter = value;
    if (blogsFilterInput) {
      blogsFilterInput.focus({ preventScroll: true });
      if (blogsFilterPopup?.hidden) syncBlogFilterOptions();
      else setBlogFilterOpen(false);
    }
    syncBlogFilters();
  }

  function renderBlogDetail(itemEl) {
    if (!itemEl) return;
    const isZh = currentLang() === "zh";
    const d = itemEl.dataset;
    const title = (isZh ? d.titleZh : d.titleEn) || d.titleEn || "";
    const summary = (isZh ? d.summaryZh : d.summaryEn) || d.summaryEn || "";
    const catLabel = (isZh ? d.catZh : d.catEn) || d.catEn || "";
    const mins = d.reading || "10";
    const isBilingual = d.bilingual === "true";
    const primaryUrl = isZh ? (d.url || d.urlEn) : (d.urlEn || d.url);
    const altUrl = isZh ? d.urlEn : d.url;

    if (detailDateEl) detailDateEl.textContent = d.date || "";
    if (detailCatEl) detailCatEl.textContent = catLabel;
    if (detailReadingEl) detailReadingEl.textContent = isZh ? `约 ${mins} 分钟` : `${mins} min read`;
    if (detailBilingualEl) detailBilingualEl.hidden = !isBilingual;
    if (detailTitleEl) detailTitleEl.textContent = title;
    if (detailSummaryEl) renderInlineMarkdown(detailSummaryEl, summary);
    if (detailOpenEl && primaryUrl) detailOpenEl.setAttribute("href", primaryUrl);

    if (detailAltLangEl) {
      const showAlt = isBilingual && altUrl && altUrl !== primaryUrl;
      detailAltLangEl.hidden = !showAlt;
      if (showAlt) {
        detailAltLangEl.setAttribute("href", altUrl);
        if (detailAltLabelEl) {
          detailAltLabelEl.textContent = isZh ? "English Edition ↗" : "中文原版 ↗";
        }
      }
    }
  }

  function selectBlogPost(blogId, resetFiltersIfHidden = false) {
    const items = blogNoteItems();
    if (!items.length) return;
    let target = items.find(el => el.dataset.blogId === blogId);
    if (!target) return;
    if (target.hidden && resetFiltersIfHidden) {
      if (blogsSearchInput) blogsSearchInput.value = "";
      selectedBlogFilter = "";
      setBlogFilterOpen(false);
      syncBlogFilterOptions();
      syncBlogFilters();
    }
    activeBlogId = target.dataset.blogId;
    items.forEach(el => {
      const active = el === target;
      el.classList.toggle("is-selected", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderBlogDetail(target);
  }

  function syncBlogFilters() {
    const items = blogNoteItems();
    const isZh = currentLang() === "zh";
    const tokens = (blogsSearchInput?.value || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filter = selectedBlogFilter;
    const tag = filter.startsWith("tag:") ? filter.slice(4) : "";
    const topic = filter.startsWith("topic:") ? filter.slice(6) : "";
    if (blogsSearchClear) blogsSearchClear.hidden = !tokens.length;

    for (const el of items) {
      const d = el.dataset;
      const titleNode = el.querySelector(".blogs-note-title");
      const snippetNode = el.querySelector(".blogs-note-snippet");
      if (titleNode) titleNode.textContent = (isZh ? d.titleZh : d.titleEn) || d.titleEn || "";
      if (snippetNode) snippetNode.textContent = stripInlineMarkdown((isZh ? d.summaryZh : d.summaryEn) || d.summaryEn || "");

      const topicMatch = !topic || d.blogCat === topic;
      const tagMatch = !tag || blogTags(el).some(value => value.toLowerCase() === tag);
      const haystack = `${d.titleEn || ""} ${d.titleZh || ""} ${d.summaryEn || ""} ${d.summaryZh || ""} ${d.tags || ""} ${d.catEn || ""} ${d.catZh || ""} ${d.date || ""}`.toLowerCase();
      el.hidden = !topicMatch || !tagMatch || !tokens.every(token => haystack.includes(token));
    }

    const visible = items.filter(el => !el.hidden);
    if (blogsEmptyState) blogsEmptyState.hidden = visible.length > 0;
    if (blogsReader) blogsReader.hidden = !visible.length;
    const currentSelected = visible.find(el => el.dataset.blogId === activeBlogId);
    if (currentSelected) {
      renderBlogDetail(currentSelected);
    } else if (visible.length) {
      selectBlogPost(visible[0].dataset.blogId);
    }
  }

  if (blogsWindow && blogsNoteList) {
    const compactBlogs = window.matchMedia("(max-width: 760px)");
    populateBlogTags();
    const initialSelected = blogsNoteList.querySelector(".blogs-note-item.is-selected") || blogsNoteList.querySelector(".blogs-note-item");
    if (initialSelected) activeBlogId = initialSelected.dataset.blogId;

    blogsSearchInput?.addEventListener("input", () => syncBlogFilters());
    blogsSearchClear?.addEventListener("click", () => {
      if (!blogsSearchInput) return;
      blogsSearchInput.value = "";
      syncBlogFilters();
      blogsSearchInput.focus?.({ preventScroll: true });
    });

    blogsFilterInput?.addEventListener("focus", () => setBlogFilterOpen(true));
    blogsFilterInput?.addEventListener("click", () => setBlogFilterOpen(true));
    blogsFilterInput?.addEventListener("input", () => {
      const query = blogsFilterInput.value;
      setBlogFilterOpen(true);
      blogsFilterInput.value = query;
      blogsFilterPopup.scrollTop = 0;
      setActiveBlogOption(null);
      syncBlogFilterOptions();
    });
    blogsFilterInput?.addEventListener("keydown", event => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setBlogFilterOpen(true);
        const visible = blogFilterOptions().filter(option => !option.hidden);
        const current = visible.indexOf(activeBlogOption);
        const delta = event.key === "ArrowDown" ? 1 : -1;
        const start = delta === 1 ? 0 : visible.length - 1;
        const next = current < 0 ? start : Math.max(0, Math.min(current + delta, visible.length - 1));
        setActiveBlogOption(visible[next] || null);
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (blogsFilterPopup.hidden) setBlogFilterOpen(true);
        else {
          const option = activeBlogOption || blogFilterOptions().find(option => !option.hidden);
          if (option) selectBlogFilter(option.dataset.blogFilter);
        }
      } else if (event.key === "Escape" && !blogsFilterPopup.hidden) {
        event.preventDefault();
        setBlogFilterOpen(false);
      } else if (event.key === "Tab") setBlogFilterOpen(false);
    });
    blogsFilterList?.addEventListener("click", event => {
      const option = event.target.closest?.("[data-blog-filter]");
      if (option) selectBlogFilter(option.dataset.blogFilter);
    });
    blogsFilterList?.addEventListener("mousedown", event => {
      if (event.target.closest?.("[data-blog-filter]")) event.preventDefault();
    });
    blogsFilterClear?.addEventListener("click", () => selectBlogFilter(""));
    for (const type of ["pointerdown", "focusin"]) {
      document.addEventListener(type, event => {
        if (!blogsTagPicker?.contains(event.target)) setBlogFilterOpen(false);
      });
    }
    window.addEventListener("tang:active-window-changed", event => {
      if (event.detail?.id !== "blogs") setBlogFilterOpen(false);
    });

    function openBlogPost(row) {
      const { url, urlEn } = row.dataset;
      const articleUrl = currentLang() === "zh" ? (url || urlEn) : (urlEn || url);
      if (articleUrl && typeof window.open === "function") {
        window.open(articleUrl, "_blank", "noopener,noreferrer");
      }
    }

    blogsNoteList.addEventListener("click", event => {
      const row = event.target.closest?.(".blogs-note-item");
      if (!row) return;
      if (compactBlogs.matches) {
        if (event.detail <= 1) openBlogPost(row);
      } else {
        selectBlogPost(row.dataset.blogId);
      }
    });

    blogsNoteList.addEventListener("dblclick", event => {
      const row = event.target.closest?.(".blogs-note-item");
      if (row && !compactBlogs.matches) openBlogPost(row);
    });

    blogsWindow.addEventListener("keydown", event => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      if (event.target !== blogsSearchInput && !blogsNoteList.contains(event.target)) return;
      const visible = visibleBlogItems();
      if (!visible.length) return;
      event.preventDefault();
      const idx = visible.findIndex(el => el.dataset.blogId === activeBlogId);
      const nextIdx = idx < 0 ? 0 : (idx + (event.key === "ArrowDown" ? 1 : -1) + visible.length) % visible.length;
      const nextItem = visible[nextIdx];
      selectBlogPost(nextItem.dataset.blogId);
      nextItem.scrollIntoView?.({ block: "nearest" });
      if (event.target !== blogsSearchInput) nextItem.focus?.({ preventScroll: true });
    });

    syncBlogFilters();
  }

  document.querySelectorAll("[data-blog-jump]").forEach(chip => {
    chip.addEventListener("click", () => {
      openBlogsNotebook(chip, chip.dataset.blogJump || null);
    });
  });

  // ── Desktop Context Menu ──
  function isDesktopContextTarget(target) {
    if (!target?.closest || !desktop.contains(target)) return false;
    if (target.closest(".desktop-folder-item")) return true;
    if (target.closest(blocked)) return false;
    return target === desktop || Boolean(target.closest("#desktop-world,#world-mobile-stage,#desktop-surface-layer,#desktop-folder-grid"));
  }

  function visibleMenuItems() {
    return [...menu.querySelectorAll('[role="menuitem"]')].filter(item => !item.hidden);
  }

  function closeMenu(restoreFocus = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    contextFolderId = null;
    desktop.setAttribute("aria-expanded", "false");
    if (restoreFocus) desktop.focus({ preventScroll: true });
  }

  function openMenu(x, y, folderId = null) {
    if (locked()) return;
    contextFolderId = folderId;
    const isBuiltin = Boolean(folderId && BUILTIN_FOLDER_IDS.has(folderId));
    const isUserFile = Boolean(folderId && userFiles.some(f => f.id === folderId));
    const isZh = currentLang() === "zh";
    const labelMap = isUserFile
      ? {
          "open-folder": { en: "Open File", zh: "打开文件", icon: "#icon-file-text" },
          "rename-folder": { en: "Rename File", zh: "重命名文件" },
          "delete-folder": { en: "Delete File", zh: "删除文件" },
        }
      : {
          "open-folder": { en: "Open Folder", zh: "打开文件夹", icon: "#icon-folder" },
          "rename-folder": { en: "Rename Folder", zh: "重命名" },
          "delete-folder": { en: "Delete Folder", zh: "删除文件夹" },
        };
    menu.querySelectorAll("[data-folder-only]").forEach(el => {
      const action = el.dataset?.desktopAction;
      if (!folderId) {
        el.hidden = true;
      } else if (isBuiltin && (action === "rename-folder" || action === "delete-folder")) {
        el.hidden = true;
      } else {
        el.hidden = false;
        const meta = action ? labelMap[action] : null;
        if (meta) {
          const span = el.querySelector("[data-world-en]") || el.querySelector("span");
          if (span) {
            span.dataset.worldEn = meta.en;
            span.dataset.worldZh = meta.zh;
            span.textContent = isZh ? meta.zh : meta.en;
          }
          if (meta.icon) {
            el.querySelector("use")?.setAttribute("href", meta.icon);
          }
        }
      }
    });

    const settings = document.getElementById("start-menu");
    if (settings) settings.hidden = true;
    document.getElementById("start-button")?.setAttribute("aria-expanded", "false");
    const portalMenu = document.getElementById("dock-portal-menu");
    if (portalMenu) portalMenu.hidden = true;
    const portalButton = document.getElementById("dock-portal-button");
    portalButton?.setAttribute("aria-expanded", "false");
    portalButton?.classList.remove("is-open");

    menu.hidden = false;
    const viewport = window.visualViewport;
    const left = (viewport?.offsetLeft || 0) + 8;
    const top = (viewport?.offsetTop || 0) + 8;
    const right = left + (viewport?.width || innerWidth) - 16;
    const bottom = top + (viewport?.height || innerHeight) - 16;
    const bounds = menu.getBoundingClientRect();
    menu.style.left = `${Math.max(left, Math.min(x, right - (bounds.width || 214)))}px`;
    menu.style.top = `${Math.max(top, Math.min(y, bottom - (bounds.height || 280)))}px`;
    desktop.setAttribute("aria-expanded", "true");
    visibleMenuItems()[0]?.focus({ preventScroll: true });
  }

  // A blank desktop toggles the Studio view. Folders and apps keep their own gestures.
  desktop.addEventListener("dblclick", event => {
    const parent = window.parent;
    const state = document.documentElement.dataset;
    if (event.defaultPrevented || event.button !== 0 || locked() || !parent || parent === window) return;
    if (state.embeddedPhone === "true" || (state.hostView !== "screen" && state.hostView !== "desktop")) return;
    if (!isDesktopContextTarget(event.target) || event.target.closest(".desktop-folder-item")) return;
    event.preventDefault();
    parent.postMessage({ type: "tang:toggle-desktop-fullscreen" }, window.location.origin);
  });

  // Right-click (contextmenu) opens the desktop shortcut menu.
  document.addEventListener("contextmenu", event => {
    if (event.defaultPrevented || locked() || hasSelection()) return;
    if (!isDesktopContextTarget(event.target)) return;
    const folderBtn = event.target.closest?.(".desktop-folder-item");
    if (!folderBtn) {
      const surface = document.elementFromPoint?.(event.clientX, event.clientY);
      if (surface && !isDesktopContextTarget(surface)) return;
    }
    event.preventDefault();
    const folderId = folderBtn?.dataset?.folderId || null;
    if (folderId) setSelectedFolder(folderId);
    openMenu(event.clientX, event.clientY, folderId);
  });

  // Left-clicking outside closes the context menu and clears folder selection on blank desktop.
  document.addEventListener("pointerdown", event => {
    if (!menu.contains(event.target)) closeMenu();
    if (event.button === 0 && !event.target?.closest?.(".desktop-folder-item,.desktop-context-menu")) {
      setSelectedFolder(null);
    }
  });

  document.addEventListener("dragstart", () => closeMenu());

  document.addEventListener("keydown", event => {
    if (locked() || event.defaultPrevented) return;
    if (!menu.hidden && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeMenu(true);
      return;
    }
    if (!menu.hidden && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const items = visibleMenuItems();
      if (!items.length) return;
      const cur = items.indexOf(document.activeElement);
      const next = event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : cur < 0
            ? 0
            : (cur + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items[next]?.focus({ preventScroll: true });
      return;
    }
    if (!menu.hidden && event.key === "Tab") closeMenu(true);
    if (event.target === desktop && (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))) {
      event.preventDefault();
      const bounds = desktop.getBoundingClientRect();
      openMenu(bounds.left + 24, bounds.top + 24, selectedFolderId);
    }
  }, true);

  menu.addEventListener("click", event => {
    const item = event.target.closest?.('[role="menuitem"]');
    if (!item) return;
    const action = item.dataset?.desktopAction;
    const targetFolderId = contextFolderId || selectedFolderId;
    closeMenu();

    if (action === "new-folder") {
      createNewFolder();
    } else if (action === "new-file-md") {
      createNewFile("md");
    } else if (action === "new-file-txt") {
      createNewFile("txt");
    } else if (action === "open-folder" && targetFolderId) {
      const btn = folderGrid?.querySelector(`[data-folder-id="${targetFolderId}"]`);
      openFolderById(targetFolderId, btn);
    } else if (action === "rename-folder" && targetFolderId && !BUILTIN_FOLDER_IDS.has(targetFolderId)) {
      startInlineRename(targetFolderId);
    } else if (action === "delete-folder" && targetFolderId && !BUILTIN_FOLDER_IDS.has(targetFolderId)) {
      deleteFolder(targetFolderId);
    } else if (action === "cycle-wallpaper") {
      const cur = window.TangWorld?.getState?.()?.era || "clouds";
      const next = WALLPAPER_ORDER[(WALLPAPER_ORDER.indexOf(cur) + 1) % WALLPAPER_ORDER.length];
      window.TangWorld?.select?.(next);
    } else if (action === "lock-screen") {
      const relockBtn = document.querySelector("[data-desktop-relock]");
      if (relockBtn) relockBtn.click();
      else window.TangDesktopLock?.lock?.();
    }
  });

  document.addEventListener("focusin", event => {
    if (!menu.hidden && !menu.contains(event.target)) closeMenu();
  });
  window.addEventListener("resize", () => closeMenu());
  window.visualViewport?.addEventListener("resize", () => closeMenu());
  window.addEventListener("tang:desktop-lock-changed", () => closeMenu());

  // ── Projects Window & Click-to-Inspect Quick-Look Card ──
  const projectsWindow = document.getElementById("window-projects");
  const projectsGrid = document.getElementById("projects-grid");
  const quicklookBackdrop = document.getElementById("project-quicklook-backdrop");
  const quicklookCard = document.getElementById("project-quicklook-card");
  const quicklookClose = document.getElementById("project-quicklook-close");
  const qlCategoryEl = document.getElementById("ql-project-category");
  const qlStatusEl = document.getElementById("ql-project-status");
  const qlTitleEl = document.getElementById("ql-project-title");
  const qlSubtitleEl = document.getElementById("ql-project-subtitle");
  const qlSummaryEl = document.getElementById("ql-project-summary");
  const qlMetricsEl = document.getElementById("ql-project-metrics");
  const qlHighlightsEl = document.getElementById("ql-project-highlights");
  const qlStackEl = document.getElementById("ql-project-stack");
  const qlLiveLink = document.getElementById("ql-project-live");
  const qlRepoLink = document.getElementById("ql-project-repo");
  const qlRepoLabel = document.getElementById("ql-project-repo-label");
  const qlGameLinks = document.getElementById("ql-project-game-links");
  let activeProjectCardEl = null;

  function setOptionalProjectText(element, text) {
    if (!element) return;
    element.textContent = text || "";
    element.hidden = !text;
  }

  function renderProjectCardLocale() {
    if (!projectsGrid) return;
    const isZh = currentLang() === "zh";
    projectsGrid.querySelectorAll(".project-item-card").forEach(card => {
      const d = card.dataset;
      const catNode = card.querySelector(".project-card-cat");
      const titleNode = card.querySelector(".project-card-title");
      const subNode = card.querySelector(".project-card-subtitle");
      const sumNode = card.querySelector(".project-card-summary");
      if (catNode) catNode.textContent = (isZh ? d.catZh : d.catEn) || "";
      if (titleNode) titleNode.textContent = (isZh ? d.titleZh : d.titleEn) || "";
      setOptionalProjectText(subNode, isZh ? d.subtitleZh : d.subtitleEn);
      if (sumNode) renderInlineMarkdown(sumNode, (isZh ? d.summaryZh : d.summaryEn) || "");
      card.querySelector(".project-game-links")?.setAttribute("aria-label", local("Game modes", "游戏模式"));
    });
    if (activeProjectCardEl && quicklookCard && !quicklookCard.hidden) {
      populateProjectQuickLook(activeProjectCardEl);
    }
  }

  function populateProjectQuickLook(cardEl) {
    if (!cardEl || !quicklookCard) return;
    activeProjectCardEl = cardEl;
    const isZh = currentLang() === "zh";
    const d = cardEl.dataset;
    setOptionalProjectText(qlCategoryEl, isZh ? d.catZh : d.catEn);
    setOptionalProjectText(qlStatusEl, isZh ? d.statusZh : d.statusEn);
    if (qlTitleEl) qlTitleEl.textContent = (isZh ? d.titleZh : d.titleEn) || "";
    setOptionalProjectText(qlSubtitleEl, isZh ? d.subtitleZh : d.subtitleEn);
    if (qlSummaryEl) renderInlineMarkdown(qlSummaryEl, (isZh ? d.summaryZh : d.summaryEn) || "");
    if (qlLiveLink) {
      qlLiveLink.hidden = !d.url;
      if (d.url) qlLiveLink.setAttribute("href", d.url);
      else qlLiveLink.removeAttribute("href");
    }
    if (qlRepoLink && d.repoUrl) qlRepoLink.setAttribute("href", d.repoUrl);
    if (qlRepoLabel) qlRepoLabel.textContent = d.repoLabel || "GitHub";
    if (qlGameLinks) {
      const links = [...cardEl.querySelectorAll(".project-game-links a")];
      qlGameLinks.replaceChildren(...links.map(link => link.cloneNode(true)));
      qlGameLinks.hidden = links.length === 0;
      qlGameLinks.setAttribute("aria-label", local("Game modes", "游戏模式"));
    }

    if (qlMetricsEl) {
      qlMetricsEl.textContent = "";
      try {
        const metrics = JSON.parse(d.metrics || "[]");
        for (const m of metrics) {
          const box = document.createElement("div");
          box.className = "ql-metric-pill";
          const small = document.createElement("small");
          small.textContent = isZh ? m.label_zh : m.label_en;
          const strong = document.createElement("strong");
          strong.textContent = isZh ? (m.value_zh || m.value) : m.value;
          box.append(small, strong);
          qlMetricsEl.append(box);
        }
      } catch (_) {}
      qlMetricsEl.hidden = qlMetricsEl.children.length === 0;
    }

    if (qlHighlightsEl) {
      qlHighlightsEl.textContent = "";
      try {
        const items = JSON.parse((isZh ? d.highlightsZh : d.highlightsEn) || "[]");
        for (const text of items) {
          const li = document.createElement("li");
          renderInlineMarkdown(li, text);
          qlHighlightsEl.append(li);
        }
      } catch (_) {}
      qlHighlightsEl.hidden = qlHighlightsEl.children.length === 0;
    }

    if (qlStackEl) {
      qlStackEl.textContent = "";
      const stack = (d.stack || "").split(",").map(s => s.trim()).filter(Boolean);
      for (const s of stack) {
        const tag = document.createElement("span");
        tag.className = "ql-stack-chip";
        tag.textContent = s;
        qlStackEl.append(tag);
      }
      qlStackEl.hidden = stack.length === 0;
    }
  }

  function openProjectQuickLook(cardEl) {
    if (!cardEl || !quicklookCard) return;
    populateProjectQuickLook(cardEl);
    if (quicklookBackdrop) quicklookBackdrop.hidden = false;
    quicklookCard.hidden = false;
    projectsGrid?.querySelectorAll(".project-item-card").forEach(el => {
      el.classList.toggle("is-selected", el === cardEl);
    });
    quicklookClose?.focus?.({ preventScroll: true });
  }

  function closeProjectQuickLook() {
    if (!quicklookCard || quicklookCard.hidden) return;
    quicklookCard.hidden = true;
    if (quicklookBackdrop) quicklookBackdrop.hidden = true;
    activeProjectCardEl?.focus?.({ preventScroll: true });
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("click", event => {
      const directLink = event.target.closest?.("a[href]");
      if (directLink) return;
      const card = event.target.closest?.(".project-item-card");
      if (card) openProjectQuickLook(card);
    });
    quicklookClose?.addEventListener("click", () => closeProjectQuickLook());
    quicklookBackdrop?.addEventListener("click", event => {
      if (event.target === quicklookBackdrop) closeProjectQuickLook();
    });
    projectsWindow?.addEventListener("keydown", event => {
      if (event.key === "Escape" && quicklookCard && !quicklookCard.hidden) {
        event.preventDefault();
        event.stopPropagation();
        closeProjectQuickLook();
      }
    }, true);
  }

  // ── AI Gallery Window ──
  const aiGalleryWindow = document.getElementById("window-ai-gallery");
  const aiFilterBar = document.getElementById("ai-gallery-filter-bar");
  const aiThumbList = document.getElementById("ai-gallery-thumb-list");
  const aiStageImg = document.getElementById("ai-stage-img");
  const aiStageVideo = document.getElementById("ai-stage-video");
  const aiVideoOverlayBadge = document.getElementById("ai-video-model-pill");
  const aiTypePill = document.getElementById("ai-detail-type-pill");
  const aiTitleEl = document.getElementById("ai-detail-title");
  const aiModelEl = document.getElementById("ai-detail-model");
  const aiSpecEl = document.getElementById("ai-detail-spec");
  const aiPromptEl = document.getElementById("ai-detail-prompt");
  const aiNoteEl = document.getElementById("ai-detail-note");
  const aiCopyPromptBtn = document.getElementById("ai-copy-prompt-btn");
  const aiCopyPromptLabel = document.getElementById("ai-copy-prompt-label");
  const aiApplyWallpaperBtn = document.getElementById("ai-apply-wallpaper-btn");
  let activeAiFilter = "all";
  let activeAiId = null;

  function aiThumbItems() {
    return aiThumbList ? [...aiThumbList.querySelectorAll(".ai-thumb-item")] : [];
  }

  function selectAiItem(itemId) {
    const items = aiThumbItems();
    const target = items.find(el => el.dataset.aiId === itemId && !el.hidden) || items.find(el => !el.hidden);
    if (!target) return;
    activeAiId = target.dataset.aiId;
    const isZh = currentLang() === "zh";

    items.forEach(el => {
      const selected = el === target;
      el.classList.toggle("is-selected", selected);
      el.setAttribute("aria-selected", String(selected));
    });

    const d = target.dataset;
    const isVideo = d.mediaType === "video" && Boolean(d.videoSrc);

    if (isVideo) {
      if (aiStageImg) aiStageImg.hidden = true;
      if (aiStageVideo) {
        aiStageVideo.hidden = false;
        if (aiStageVideo.getAttribute("src") !== d.videoSrc) {
          aiStageVideo.setAttribute("src", d.videoSrc || "");
          if (d.poster) aiStageVideo.setAttribute("poster", d.poster);
          aiStageVideo.load?.();
        }
        if (aiGalleryWindow && !aiGalleryWindow.hidden) {
          const p = aiStageVideo.play?.();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      }
      if (aiVideoOverlayBadge) {
        aiVideoOverlayBadge.hidden = false;
        aiVideoOverlayBadge.textContent = `${isZh ? "模型" : "Model"}: ${d.model || ""}`;
      }
    } else {
      if (aiStageVideo) {
        aiStageVideo.pause?.();
        aiStageVideo.hidden = true;
      }
      if (aiVideoOverlayBadge) aiVideoOverlayBadge.hidden = true;
      if (aiStageImg && d.src) {
        aiStageImg.hidden = false;
        aiStageImg.src = d.src;
        aiStageImg.alt = (isZh ? d.titleZh : d.titleEn) || "AI generated artwork";
      }
    }

    if (aiTypePill) {
      aiTypePill.textContent = isVideo
        ? (isZh ? "短片" : "Short video")
        : (isZh ? "壁纸" : "Wallpaper");
      aiTypePill.dataset.mediaKind = isVideo ? "video" : "image";
    }
    if (aiTitleEl) aiTitleEl.textContent = (isZh ? d.titleZh : d.titleEn) || "";
    if (aiModelEl) aiModelEl.textContent = d.model || "GPT Image 2.5";
    if (aiSpecEl) aiSpecEl.textContent = isVideo ? `${d.duration || "0:05"} · ${d.resolution || ""}` : (d.resolution || "");
    if (aiPromptEl) aiPromptEl.textContent = d.prompt || "";
    if (aiNoteEl) aiNoteEl.textContent = (isZh ? d.noteZh : d.noteEn) || "";
    if (aiApplyWallpaperBtn) {
      aiApplyWallpaperBtn.hidden = !d.eraId;
      aiApplyWallpaperBtn.dataset.eraId = d.eraId || "";
    }
  }

  function syncAiGallery() {
    const items = aiThumbItems();
    if (!items.length) return;
    const isZh = currentLang() === "zh";
    const hasVideos = items.some(el => el.dataset.mediaType === "video" && el.dataset.videoSrc);
    if (aiFilterBar) aiFilterBar.hidden = !hasVideos;
    if (!hasVideos) activeAiFilter = "all";
    aiFilterBar?.querySelectorAll("[data-ai-filter]").forEach(btn => {
      const active = btn.dataset.aiFilter === activeAiFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    for (const el of items) {
      const d = el.dataset;
      const titleSpan = el.querySelector(".ai-thumb-title");
      if (titleSpan) titleSpan.textContent = (isZh ? d.titleZh : d.titleEn) || "";
      const show = activeAiFilter === "all" || d.mediaType === activeAiFilter;
      el.hidden = !show;
    }
    selectAiItem(activeAiId);
  }

  if (aiThumbList) {
    aiFilterBar?.addEventListener("click", event => {
      const chip = event.target.closest?.("[data-ai-filter]");
      if (!chip) return;
      activeAiFilter = chip.dataset.aiFilter || "all";
      syncAiGallery();
    });
    aiThumbList.addEventListener("click", event => {
      const item = event.target.closest?.(".ai-thumb-item");
      if (!item) return;
      selectAiItem(item.dataset.aiId);
    });
    aiCopyPromptBtn?.addEventListener("click", async () => {
      const text = aiPromptEl?.textContent || "";
      if (!text) return;
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.append(ta);
          ta.select?.();
          document.execCommand?.("copy");
          ta.remove();
        }
        if (aiCopyPromptLabel) {
          aiCopyPromptLabel.textContent = local("Copied!", "已复制 Prompt");
          setTimeout(() => {
            if (aiCopyPromptLabel) aiCopyPromptLabel.textContent = local("Copy Prompt", "复制 Prompt");
          }, 1600);
        }
      } catch (_) {}
    });
    aiApplyWallpaperBtn?.addEventListener("click", () => {
      const eraId = aiApplyWallpaperBtn.dataset.eraId;
      if (eraId) window.TangWorld?.select?.(eraId);
    });
    window.addEventListener("tang:active-window-changed", () => {
      if (!aiGalleryWindow || !aiStageVideo) return;
      if (aiGalleryWindow.hidden) aiStageVideo.pause?.();
      else if (!aiStageVideo.hidden) {
        const p = aiStageVideo.play?.();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    });
    syncAiGallery();
  }

  function localize() {
    menu.setAttribute("aria-label", local("Desktop", "桌面"));
    renderFolders();
    syncUserFileUi();
    if (blogsSearchInput) {
      const ph = currentLang() === "zh" ? blogsSearchInput.dataset.placeholderZh : blogsSearchInput.dataset.placeholderEn;
      if (ph) blogsSearchInput.setAttribute("placeholder", ph);
      blogsSearchInput.setAttribute("aria-label", local("Search posts", "搜索文章"));
    }
    blogsWindow?.querySelector(".blogs-search-controls")?.setAttribute("aria-label", local("Blog search", "博客搜索"));
    blogsSearchClear?.setAttribute("aria-label", local("Clear search", "清除搜索"));
    blogsFilterInput?.setAttribute("aria-label", local("Filter posts by tag or topic", "按标签或主题筛选文章"));
    blogsFilterClear?.setAttribute("aria-label", local("Clear tag filter", "清除标签筛选"));
    blogsFilterList?.setAttribute("aria-label", local("Tags and topics", "标签和主题"));
    blogsTagOptions?.setAttribute("aria-label", local("Tags", "标签"));
    blogsTopicOptions?.setAttribute("aria-label", local("Topics", "主题"));
    syncBlogFilterOptions();
    if (blogsNoteList) syncBlogFilters();
    renderProjectCardLocale();
    if (aiThumbList) syncAiGallery();
    if (aiCopyPromptLabel) aiCopyPromptLabel.textContent = local("Copy Prompt", "复制 Prompt");
  }
  window.addEventListener("tang:world-language-changed", localize);

  loadFolders();
  renderFolders();
  localize();
})();
