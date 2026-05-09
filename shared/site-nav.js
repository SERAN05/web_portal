(function () {
  var ROUTES = {
    "/": "home_seralathan_archive/code.html",
    "/about": "about_experience_seralathan_archive/code.html",
    "/archive": "archive_wall_seralathan_archive/code.html",
    "/projects": "projects_seralathan_archive/code.html",
    "/projects/archive": "projects_archive_seralathan_archive/code.html",
    "/projects/neon-void": "neon_void_case_study/code.html",
    "/skills": "skills_capabilities_seralathan_archive/code.html",
    "/experience": "experience_timeline_seralathan_archive/code.html",
    "/devlog": "dev_log_seralathan_archive/code.html",
    "/contact": "contact_terminal_seralathan_archive/code.html",
    "/testimonials": "verified_transmissions_testimonials/code.html",
    "/403": "access_denied_restricted_area/code.html",
    "/404": "404_lost_in_the_void/code.html",
    "/admin/login": "sign_in_seralathan_admin_panel/code.html",
    "/admin/dashboard": "admin_dashboard_seralathan_archive/code.html",
    "/admin/editor": "content_editor_seralathan_archive/code.html",
    "/admin/media": "media_library_seralathan_archive/code.html",
    "/admin/tags": "tags_manager_seralathan_archive/code.html",
    "/admin/settings": "settings_seralathan_admin_panel/code.html",
    "/admin/feedback": "system_feedback_admin_panel/code.html"
  };

  var PAGES = [
    { route: "/", label: "Home" },
    { route: "/about", label: "About" },
    { route: "/archive", label: "Archive" },
    { route: "/projects", label: "Projects" },
    { route: "/projects/archive", label: "Projects Archive" },
    { route: "/projects/neon-void", label: "Neon Void Case Study" },
    { route: "/skills", label: "Skills" },
    { route: "/experience", label: "Experience" },
    { route: "/devlog", label: "Dev Log" },
    { route: "/contact", label: "Contact" },
    { route: "/testimonials", label: "Testimonials" },
    { route: "/admin/login", label: "Admin Login" },
    { route: "/admin/dashboard", label: "Admin Dashboard" },
    { route: "/admin/editor", label: "Admin Editor" },
    { route: "/admin/media", label: "Admin Media" },
    { route: "/admin/tags", label: "Admin Tags" },
    { route: "/admin/settings", label: "Admin Settings" },
    { route: "/admin/feedback", label: "Admin Feedback" },
    { route: "/403", label: "403 Access Denied" },
    { route: "/404", label: "404 Lost In The Void" },
    { route: "/design-system", label: "Design Notes", directPath: "neo_brutalist_zine_system/DESIGN.md" }
  ];

  var LINK_LABEL_ROUTES = {
    archive: "/archive",
    experience: "/experience",
    projects: "/projects",
    admin: "/admin/login",
    home: "/",
    dashboard: "/admin/dashboard",
    editor: "/admin/editor",
    "all posts": "/admin/editor",
    media: "/admin/media",
    "media library": "/admin/media",
    tags: "/admin/tags",
    settings: "/admin/settings",
    feedback: "/admin/feedback",
    "sign in": "/admin/login",
    "sign out": "/admin/login",
    testimonials: "/testimonials",
    skills: "/skills",
    "case studies": "/projects/neon-void",
    contact: "/contact",
    "hire me": "/contact",
    "view archive": "/projects/archive",
    "source code": "/projects",
    status: "/devlog",
    privacy: "/403",
    colophon: "/devlog",
    github: "/projects",
    linkedin: "/about",
    "live demo": "/projects/neon-void",
    explore: "/projects/neon-void"
  };

  var path = window.location.pathname;
  var currentRoute = detectCurrentRoute(path);
  var isAdminPage = currentRoute.indexOf("/admin/") === 0;

  function detectCurrentRoute(pathname) {
    var normalized = pathname.replace(/\\/g, "/");
    var keys = Object.keys(ROUTES);
    for (var i = 0; i < keys.length; i++) {
      if (normalized.indexOf(ROUTES[keys[i]]) !== -1) {
        return keys[i];
      }
    }
    if (normalized === "/" || normalized === "/index.html") {
      return "/";
    }
    return "/404";
  }

  function normalizeLabel(value) {
    return value
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[^a-z0-9 ]/g, "")
      .trim();
  }

  function routeToHref(route, directPath) {
    if (directPath) {
      return "../" + directPath;
    }
    return route;
  }

  function resolveAsset(pathFromShared) {
    var scriptUrl = (document.currentScript && document.currentScript.src) || "";
    if (!scriptUrl) {
      return "../shared/" + pathFromShared;
    }
    return new URL(pathFromShared, scriptUrl).href;
  }

  function addStyles() {
    var files = ["site-nav.css", "../styles/tokens.css", "../styles/utilities.css"];
    for (var i = 0; i < files.length; i++) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = resolveAsset(files[i]);
      document.head.appendChild(link);
    }
  }

  function buildPanelNavigation() {
    var toggle = document.createElement("button");
    toggle.className = "webport-nav-toggle";
    toggle.type = "button";
    toggle.textContent = "Navigate";

    var panel = document.createElement("aside");
    panel.className = "webport-nav-panel";

    var title = document.createElement("h2");
    title.className = "webport-nav-title";
    title.textContent = "WEB_PORT Routes";
    panel.appendChild(title);

    var list = document.createElement("ul");
    list.className = "webport-nav-list";

    for (var i = 0; i < PAGES.length; i++) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = routeToHref(PAGES[i].route, PAGES[i].directPath);
      link.textContent = PAGES[i].label;
      if (PAGES[i].route === currentRoute) {
        link.setAttribute("aria-current", "page");
      }
      item.appendChild(link);
      list.appendChild(item);
    }

    panel.appendChild(list);

    toggle.addEventListener("click", function () {
      panel.classList.toggle("is-open");
    });

    document.body.appendChild(toggle);
    document.body.appendChild(panel);
  }

  function buildRouteRibbon() {
    var ribbon = document.createElement("nav");
    ribbon.className = "webport-route-ribbon";

    var links = isAdminPage
      ? [
          { label: "Dashboard", route: "/admin/dashboard" },
          { label: "Editor", route: "/admin/editor" },
          { label: "Media", route: "/admin/media" },
          { label: "Tags", route: "/admin/tags" },
          { label: "Settings", route: "/admin/settings" },
          { label: "Feedback", route: "/admin/feedback" },
          { label: "Public Home", route: "/" }
        ]
      : [
          { label: "Home", route: "/" },
          { label: "About", route: "/about" },
          { label: "Archive", route: "/archive" },
          { label: "Projects", route: "/projects" },
          { label: "Skills", route: "/skills" },
          { label: "Experience", route: "/experience" },
          { label: "Contact", route: "/contact" },
          { label: "Admin", route: "/admin/login" }
        ];

    for (var i = 0; i < links.length; i++) {
      var link = document.createElement("a");
      link.className = "webport-route-link";
      link.href = links[i].route;
      link.textContent = links[i].label;
      if (links[i].route === currentRoute) {
        link.setAttribute("aria-current", "page");
      }
      ribbon.appendChild(link);
    }

    document.body.appendChild(ribbon);
  }

  function guessRouteByLabel(textValue) {
    var normalized = normalizeLabel(textValue);
    if (!normalized) {
      return null;
    }
    if (LINK_LABEL_ROUTES[normalized]) {
      return LINK_LABEL_ROUTES[normalized];
    }

    var keys = Object.keys(LINK_LABEL_ROUTES);
    for (var i = 0; i < keys.length; i++) {
      if (normalized.indexOf(keys[i]) !== -1) {
        return LINK_LABEL_ROUTES[keys[i]];
      }
    }
    return null;
  }

  function fixBrokenLinks() {
    var anchors = document.querySelectorAll("a[href='#'], a[href=''], a[href='#/']");
    for (var i = 0; i < anchors.length; i++) {
      var anchor = anchors[i];
      var label = anchor.textContent || anchor.getAttribute("aria-label") || "";
      var route = guessRouteByLabel(label);
      anchor.href = route || currentRoute;
      if (anchor.href && anchor.href.indexOf(window.location.origin) === 0 && route === currentRoute) {
        anchor.setAttribute("data-webport-self-link", "true");
      }
    }

    var buttonLike = document.querySelectorAll("button");
    for (var j = 0; j < buttonLike.length; j++) {
      var btn = buttonLike[j];
      var text = normalizeLabel(btn.textContent || "");
      var buttonRoute = guessRouteByLabel(text);
      if (!buttonRoute || btn.closest("a")) {
        continue;
      }
      btn.style.cursor = "pointer";
      btn.addEventListener("click", (function (route) {
        return function () {
          window.location.href = route;
        };
      })(buttonRoute));
    }

    var allAnchors = document.querySelectorAll("a");
    for (var k = 0; k < allAnchors.length; k++) {
      var node = allAnchors[k];
      var href = node.getAttribute("href");
      if (!href) {
        continue;
      }
      if (href.indexOf("http") === 0 || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) {
        continue;
      }
      var routeForActive = detectCurrentRoute(href);
      if (routeForActive === currentRoute) {
        node.setAttribute("aria-current", "page");
      }
    }
  }

  function init() {
    addStyles();
    buildPanelNavigation();
    buildRouteRibbon();
    fixBrokenLinks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
