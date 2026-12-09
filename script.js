const server = require("server");

const ZEN_ADMIN_SKIN_HEAD = `
<style id="komari-zen-admin-skin">
/* Komari-Zen-Verge Admin Skin — scoped to html.zen-admin-active (/admin/* only) */
html.zen-admin-active {
  --zen-bg: #dad8ca;
  --zen-surface: #e7e5da;
  --zen-fg: #383733;
  --zen-fg-strong: #3b3a36;
  --zen-fg-muted: #54534d;
  --zen-fg-subtle: #7c7b72;
  --zen-line: rgba(20, 20, 19, 0.10);
  --zen-line-strong: rgba(20, 20, 19, 0.20);
  --zen-accent: #d97706;
  --zen-accent-muted: #b45309;
}

html.zen-admin-active.dark,
html.zen-admin-active [data-theme="dark"] {
  --zen-bg: #1c1b19;
  --zen-surface: #252321;
  --zen-fg: #cac9c2;
  --zen-fg-strong: #e2e1da;
  --zen-fg-muted: #a5a49c;
  --zen-fg-subtle: #7c7b72;
  --zen-line: rgba(255, 255, 255, 0.08);
  --zen-line-strong: rgba(255, 255, 255, 0.17);
  --zen-accent: #fbbf24;
  --zen-accent-muted: #f59e0b;
}

html.zen-admin-active body,
html.zen-admin-active .radix-themes {
  background-color: var(--zen-bg) !important;
  color: var(--zen-fg) !important;
  --color-background: var(--zen-bg) !important;
  --color-panel-solid: var(--zen-surface) !important;
  --color-surface: var(--zen-surface) !important;
  --gray-1: var(--zen-bg) !important;
  --gray-2: var(--zen-surface) !important;
  --gray-a3: var(--zen-line) !important;
  --gray-a5: var(--zen-line-strong) !important;
  --accent-9: var(--zen-accent) !important;
  --accent-10: var(--zen-accent-muted) !important;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

html.zen-admin-active header,
html.zen-admin-active nav,
html.zen-admin-active aside {
  background-color: var(--zen-surface) !important;
  border-color: var(--zen-line) !important;
}

html.zen-admin-active .rt-Card,
html.zen-admin-active .rt-TableRoot,
html.zen-admin-active .rt-DialogContent {
  background-color: var(--zen-surface) !important;
  border: 1px solid var(--zen-line) !important;
  box-shadow: none !important;
}

html.zen-admin-active code,
html.zen-admin-active pre,
html.zen-admin-active .font-mono {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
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
  } catch (_) {
    // Fallback to default true if config is not yet initialized
  }

  if (enableAdminSkin) {
    server.injectHTML(ZEN_ADMIN_SKIN_HEAD, "");
  }
})();
