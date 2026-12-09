const server = require("server");

const ZEN_ADMIN_SKIN_HEAD = `
<style id="komari-zen-admin-skin">
/* ==========================================================================
   Komari Zen Minimalist Admin Skin (v1.2.0)
   Clean paper-white (light) & deep charcoal (dark) — seamless with native UI.
   Scoped strictly to html.zen-admin-active (/admin/*).
   ========================================================================== */
html.zen-admin-active {
  --zen-bg: #f9f9f8;
  --zen-surface: #ffffff;
  --zen-elevate: rgba(17, 17, 17, 0.03);
  --zen-fg: #1f1f1d;
  --zen-fg-strong: #111110;
  --zen-fg-muted: #575752;
  --zen-fg-subtle: #86867f;
  --zen-line: rgba(17, 17, 17, 0.08);
  --zen-line-strong: rgba(17, 17, 17, 0.15);
  --zen-accent: #d97706;
  --zen-accent-muted: #b45309;
  --zen-accent-soft: rgba(217, 119, 6, 0.09);
  --zen-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

html.zen-admin-active.dark,
html.zen-admin-active [data-theme="dark"] {
  --zen-bg: #141413;
  --zen-surface: #1c1c1a;
  --zen-elevate: rgba(255, 255, 255, 0.04);
  --zen-fg: #d6d6d2;
  --zen-fg-strong: #f4f4f2;
  --zen-fg-muted: #9a9a94;
  --zen-fg-subtle: #6e6e68;
  --zen-line: rgba(255, 255, 255, 0.08);
  --zen-line-strong: rgba(255, 255, 255, 0.16);
  --zen-accent: #fbbf24;
  --zen-accent-muted: #f59e0b;
  --zen-accent-soft: rgba(251, 191, 36, 0.12);
}

html.zen-admin-active body,
html.zen-admin-active #root,
html.zen-admin-active .radix-themes {
  background-color: var(--zen-bg) !important;
  color: var(--zen-fg) !important;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  --color-background: var(--zen-bg) !important;
  --color-panel-solid: var(--zen-surface) !important;
  --color-surface: var(--zen-surface) !important;
  --accent-9: var(--zen-accent) !important;
  --accent-10: var(--zen-accent-muted) !important;
  --accent-a3: var(--zen-accent-soft) !important;
  --accent-surface: var(--zen-accent-soft) !important;
}

/* Hairline structure, zero heavy shadows */
html.zen-admin-active header,
html.zen-admin-active aside,
html.zen-admin-active nav {
  background-color: var(--zen-surface) !important;
  border-color: var(--zen-line) !important;
  box-shadow: none !important;
}

html.zen-admin-active .rt-Card,
html.zen-admin-active .rt-TableRoot,
html.zen-admin-active .rt-DialogContent,
html.zen-admin-active .rt-PopoverContent,
html.zen-admin-active .rt-DropdownMenuContent,
html.zen-admin-active .rt-SelectContent {
  background-color: var(--zen-surface) !important;
  border: 1px solid var(--zen-line) !important;
  box-shadow: none !important;
}

html.zen-admin-active .rt-Card::after,
html.zen-admin-active .rt-TableRoot::after {
  box-shadow: none !important;
}

html.zen-admin-active thead th,
html.zen-admin-active .rt-TableHeader {
  color: var(--zen-fg-subtle) !important;
  border-bottom: 1px solid var(--zen-line) !important;
  font-weight: 500 !important;
}

html.zen-admin-active tbody tr:hover,
html.zen-admin-active .rt-TableRow:hover {
  background-color: var(--zen-elevate) !important;
}

html.zen-admin-active code,
html.zen-admin-active pre,
html.zen-admin-active .font-mono {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace !important;
  font-variant-numeric: tabular-nums;
}

html.zen-admin-active ::-webkit-scrollbar {
  width: 6px;
  height: 6px;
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
