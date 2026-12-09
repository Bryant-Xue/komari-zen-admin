const server = require("server");

const ZEN_ADMIN_SKIN_HEAD = `
<style id="komari-zen-admin-skin">
/* ==========================================================================
   Komari-Zen-Verge Full Admin Skin (v1.1.0)
   Scoped strictly to html.zen-admin-active (/admin/*) so public themes are untouched.
   ========================================================================== */
html.zen-admin-active {
  --zen-bg: #dad8ca;
  --zen-surface: #e7e5da;
  --zen-surface-2: #dfddd1;
  --zen-elevate: rgba(255, 255, 255, 0.34);
  --zen-fg: #383733;
  --zen-fg-strong: #252420;
  --zen-fg-muted: #54534d;
  --zen-fg-subtle: #7c7b72;
  --zen-line: rgba(20, 20, 19, 0.10);
  --zen-line-strong: rgba(20, 20, 19, 0.20);
  --zen-accent: #d97706;
  --zen-accent-muted: #b45309;
  --zen-accent-soft: rgba(217, 119, 6, 0.12);
  --zen-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

html.zen-admin-active.dark,
html.zen-admin-active [data-theme="dark"] {
  --zen-bg: #1c1b19;
  --zen-surface: #252321;
  --zen-surface-2: #2c2a27;
  --zen-elevate: rgba(255, 255, 255, 0.04);
  --zen-fg: #cac9c2;
  --zen-fg-strong: #efefed;
  --zen-fg-muted: #a5a49c;
  --zen-fg-subtle: #7c7b72;
  --zen-line: rgba(255, 255, 255, 0.08);
  --zen-line-strong: rgba(255, 255, 255, 0.17);
  --zen-accent: #fbbf24;
  --zen-accent-muted: #f59e0b;
  --zen-accent-soft: rgba(251, 191, 36, 0.14);
}

/* Complete Radix Themes & Tailwind surface token remapping */
html.zen-admin-active body,
html.zen-admin-active #root,
html.zen-admin-active .radix-themes {
  background-color: var(--zen-bg) !important;
  color: var(--zen-fg) !important;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  --color-background: var(--zen-bg) !important;
  --color-panel-solid: var(--zen-surface) !important;
  --color-panel-translucent: var(--zen-surface) !important;
  --color-surface: var(--zen-surface) !important;
  --color-overlay: rgba(20, 20, 19, 0.42) !important;

  /* Warm neutral gray scale */
  --gray-1: var(--zen-bg) !important;
  --gray-2: var(--zen-surface) !important;
  --gray-3: var(--zen-surface-2) !important;
  --gray-4: var(--zen-surface-2) !important;
  --gray-5: var(--zen-line) !important;
  --gray-6: var(--zen-line-strong) !important;
  --gray-7: var(--zen-line-strong) !important;
  --gray-8: var(--zen-fg-subtle) !important;
  --gray-9: var(--zen-fg-subtle) !important;
  --gray-10: var(--zen-fg-muted) !important;
  --gray-11: var(--zen-fg-muted) !important;
  --gray-12: var(--zen-fg-strong) !important;
  --gray-a2: var(--zen-elevate) !important;
  --gray-a3: var(--zen-line) !important;
  --gray-a4: var(--zen-line) !important;
  --gray-a5: var(--zen-line-strong) !important;
  --gray-a6: var(--zen-line-strong) !important;
  --gray-a7: var(--zen-line-strong) !important;

  /* Warm Zen amber accent */
  --accent-2: var(--zen-accent-soft) !important;
  --accent-3: var(--zen-accent-soft) !important;
  --accent-4: var(--zen-accent-soft) !important;
  --accent-a3: var(--zen-accent-soft) !important;
  --accent-a4: var(--zen-accent-soft) !important;
  --accent-9: var(--zen-accent) !important;
  --accent-10: var(--zen-accent-muted) !important;
  --accent-11: var(--zen-accent-muted) !important;
  --accent-12: var(--zen-fg-strong) !important;
  --accent-surface: var(--zen-accent-soft) !important;
  --accent-indicator: var(--zen-accent) !important;
  --accent-track: var(--zen-accent) !important;
}

/* Structural chrome: header, sidebar, main canvas */
html.zen-admin-active header,
html.zen-admin-active aside,
html.zen-admin-active nav {
  background-color: var(--zen-surface) !important;
  border-color: var(--zen-line) !important;
  box-shadow: none !important;
}

html.zen-admin-active main {
  background-color: var(--zen-bg) !important;
}

/* Eliminate default white/slate Tailwind surfaces inside admin */
html.zen-admin-active [class*="bg-white"],
html.zen-admin-active [class*="bg-slate-"],
html.zen-admin-active [class*="bg-zinc-"],
html.zen-admin-active [class*="bg-gray-"] {
  background-color: var(--zen-surface) !important;
}

html.zen-admin-active [class*="border-slate-"],
html.zen-admin-active [class*="border-zinc-"],
html.zen-admin-active [class*="border-gray-"] {
  border-color: var(--zen-line) !important;
}

/* Cards, tables, dialogs, popovers, dropdowns */
html.zen-admin-active .rt-Card,
html.zen-admin-active .rt-TableRoot,
html.zen-admin-active .rt-DialogContent,
html.zen-admin-active .rt-AlertDialogContent,
html.zen-admin-active .rt-PopoverContent,
html.zen-admin-active .rt-DropdownMenuContent,
html.zen-admin-active .rt-SelectContent,
html.zen-admin-active .rt-CalloutRoot {
  background-color: var(--zen-surface) !important;
  border: 1px solid var(--zen-line) !important;
  box-shadow: none !important;
  color: var(--zen-fg) !important;
}

html.zen-admin-active .rt-Card::after,
html.zen-admin-active .rt-TableRoot::after {
  box-shadow: none !important;
}

/* Table rows & headers */
html.zen-admin-active .rt-TableHeader,
html.zen-admin-active thead th {
  background-color: var(--zen-surface) !important;
  color: var(--zen-fg-subtle) !important;
  border-bottom: 1px solid var(--zen-line) !important;
  font-weight: 500 !important;
}

html.zen-admin-active .rt-TableRow:hover,
html.zen-admin-active tbody tr:hover {
  background-color: var(--zen-elevate) !important;
}

html.zen-admin-active .rt-TableCell,
html.zen-admin-active td {
  border-color: var(--zen-line) !important;
}

/* Form inputs & triggers */
html.zen-admin-active .rt-TextFieldRoot,
html.zen-admin-active .rt-TextAreaRoot,
html.zen-admin-active .rt-SelectTrigger,
html.zen-admin-active input:not([type="checkbox"]):not([type="radio"]),
html.zen-admin-active textarea,
html.zen-admin-active select {
  background-color: var(--zen-bg) !important;
  color: var(--zen-fg-strong) !important;
  border-color: var(--zen-line-strong) !important;
  box-shadow: none !important;
}

/* Buttons & badges */
html.zen-admin-active .rt-Button,
html.zen-admin-active .rt-IconButton {
  transition: all 180ms var(--zen-ease) !important;
}

html.zen-admin-active .rt-Badge {
  border: 1px solid var(--zen-line) !important;
}

/* Monospace numbers & code */
html.zen-admin-active code,
html.zen-admin-active pre,
html.zen-admin-active .font-mono {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace !important;
  font-variant-numeric: tabular-nums;
}

/* Subtle Zen scrollbars */
html.zen-admin-active ::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}
html.zen-admin-active ::-webkit-scrollbar-track {
  background: transparent;
}
html.zen-admin-active ::-webkit-scrollbar-thumb {
  background: var(--zen-line-strong);
  border-radius: 999px;
}
</style>
<script id="komari-zen-admin-skin-boot">
(function () {
  function syncZenAdminScope() {
    var isAdmin = location.pathname.indexOf("/admin") === 0;
    document.documentElement.classList.toggle("zen-admin-active", isAdmin);
  }
  syncZenAdminScope();
  var _push = history.pushState;
  history.pushState = function () {
    var r = _push.apply(this, arguments);
    syncZenAdminScope();
    return r;
  };
  var _replace = history.replaceState;
  history.replaceState = function () {
    var r = _replace.apply(this, arguments);
    syncZenAdminScope();
    return r;
  };
  window.addEventListener("popstate", syncZenAdminScope);
})();
</script>
`;

(async function init() {
  let enableAdminSkin = true;
  try {
    const cfg = await server.getConfig();
    if (cfg && typeof cfg.enableAdminSkin === "boolean") {
      enableAdminSkin = cfg.enableAdminSkin;
    }
  } catch (_) {}

  if (enableAdminSkin) {
    server.injectHTML(ZEN_ADMIN_SKIN_HEAD, "");
  }
})();
