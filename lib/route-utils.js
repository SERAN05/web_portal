/* Route utility reference for maintainers. Runtime routing is injected by shared/site-nav.js. */
const WEBPORT_ROUTES = {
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
  "/404": "404_lost_in_the_void/code.html",
  "/403": "access_denied_restricted_area/code.html",
  "/admin/login": "sign_in_seralathan_admin_panel/code.html",
  "/admin/dashboard": "admin_dashboard_seralathan_archive/code.html",
  "/admin/editor": "content_editor_seralathan_archive/code.html",
  "/admin/media": "media_library_seralathan_archive/code.html",
  "/admin/tags": "tags_manager_seralathan_archive/code.html",
  "/admin/settings": "settings_seralathan_admin_panel/code.html",
  "/admin/feedback": "system_feedback_admin_panel/code.html"
};

function resolveWebPortRoute(route) {
  return WEBPORT_ROUTES[route] || WEBPORT_ROUTES["/404"];
}

if (typeof module !== "undefined") {
  module.exports = { WEBPORT_ROUTES, resolveWebPortRoute };
}
