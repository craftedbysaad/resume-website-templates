/* Renders data.js into one of three designs. You normally do not need to edit this file. */
(function () {
  var R = window.RESUME || {};
  var TEMPLATES = ["studio", "classic", "minimal", "code", "bold", "timeline", "elegant", "sidebar"];
  var NAMES = { studio: "Studio", classic: "Classic", minimal: "Minimal", code: "Code", bold: "Bold", timeline: "Timeline", elegant: "Elegant", sidebar: "Sidebar" };

  var param = new URLSearchParams(location.search).get("template");
  var t = TEMPLATES.indexOf(param) > -1 ? param : (TEMPLATES.indexOf(R.template) > -1 ? R.template : "studio");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function host(url) {
    return String(url || "").replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  }
  function list(a) { return Array.isArray(a) ? a : []; }
  function initials(n) {
    return esc(String(n || "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase());
  }
  function photo(cls) {
    if (R.photo) {
      return '<img class="' + cls + '" src="' + esc(R.photo) + '" alt="Photo of ' + esc(R.name) + '" width="800" height="1000">';
    }
    return '<div class="' + cls + ' is-initials" aria-hidden="true"><span>' + initials(R.name) + "</span></div>";
  }
  function contactItems() {
    var out = [];
    if (R.email) out.push('<li><a href="mailto:' + esc(R.email) + '">' + esc(R.email) + "</a></li>");
    if (R.phone) out.push('<li><a href="tel:' + esc(String(R.phone).replace(/[^+\d]/g, "")) + '">' + esc(R.phone) + "</a></li>");
    list(R.links).forEach(function (l) {
      out.push('<li><a href="' + esc(l.url) + '" rel="me noopener" target="_blank">' + esc(l.label) + '<span class="sr-print"> (' + esc(host(l.url)) + ")</span></a></li>");
    });
    return out.join("");
  }
  function pdfButton() {
    return R.pdfButton === false ? "" : '<button type="button" class="pdf-btn" data-print>Save as PDF</button>';
  }
  function experience() {
    return list(R.experience).map(function (e) {
      return '<article class="job"><div class="job-head"><h3>' + esc(e.role) + '</h3><p class="job-meta">' +
        esc(e.org) + (e.period ? '<span class="job-period">' + esc(e.period) + "</span>" : "") +
        "</p></div><ul>" + list(e.points).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  }
  function projects() {
    return list(R.projects).map(function (p) {
      return '<li class="project"><a href="' + esc(p.url) + '" target="_blank" rel="noopener"><span class="project-name">' +
        esc(p.name) + '</span><span class="project-host">' + esc(host(p.url)) + "</span></a><p>" + esc(p.description) + "</p></li>";
    }).join("");
  }
  function education() {
    return list(R.education).map(function (e) {
      return '<li><strong>' + esc(e.degree) + "</strong><span>" + esc(e.school) + (e.period ? ", " + esc(e.period) : "") + "</span></li>";
    }).join("");
  }
  function simpleList(a, cls) {
    return '<ul class="' + cls + '">' + list(a).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
  }
  function languages() {
    return '<ul class="langs">' + list(R.languages).map(function (l) {
      return "<li><span>" + esc(l.name) + "</span><span>" + esc(l.level) + "</span></li>";
    }).join("") + "</ul>";
  }
  function section(id, title, body) {
    if (!body) return "";
    return '<section class="block block-' + id + '" aria-labelledby="h-' + id + '"><h2 id="h-' + id + '">' + esc(title) + "</h2>" + body + "</section>";
  }
  function has(a) { return list(a).length > 0; }

  function footer() {
    var links = TEMPLATES.map(function (x) {
      return x === t ? '<span aria-current="true">' + NAMES[x] + "</span>"
        : '<a href="?template=' + x + '">' + NAMES[x] + "</a>";
    }).join("");
    return '<footer class="foot"><p class="foot-switch">Design: ' + links + '<em class="foot-soon">More designs coming soon</em></p>' +
      '<p class="foot-credit">Built with the free <a href="https://github.com/craftedbysaad/resume-website-templates">resume website templates</a> by <a href="https://webbysaad.com">Web by Saad</a>. No GitHub account? Make yours with the <a href="https://webbysaad.com/free-resume-builder/">free online resume builder</a>.</p></footer>';
  }

  var about = R.summary ? "<p>" + esc(R.summary) + "</p>" : "";
  var html = "";

  if (t === "studio") {
    var words = String(R.name || "").split(/\s+/).filter(Boolean);
    html =
      '<main class="studio">' +
        '<div class="s-photo">' + photo("s-img") + "</div>" +
        '<div class="s-body">' +
          '<header class="s-head">' +
            '<h1 class="s-name">' + words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join(" ") + "</h1>" +
            '<p class="s-title">' + esc(R.title) + (R.location ? '<span class="s-loc">' + esc(R.location) + "</span>" : "") + "</p>" +
            '<ul class="s-contact">' + contactItems() + "</ul>" + pdfButton() +
          "</header>" +
          section("about", "About", about) +
          section("work", "Experience", experience()) +
          section("projects", "Selected projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
          section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "tags") : "") +
          section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
          '<div class="s-pair">' +
            section("languages", "Languages", has(R.languages) ? languages() : "") +
            section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "plain") : "") +
          "</div>" +
          footer() +
        "</div>" +
      "</main>";
  } else if (t === "classic") {
    html =
      '<main class="classic"><div class="sheet">' +
        '<header class="c-head">' + photo("c-img") +
          '<div class="c-id"><h1>' + esc(R.name) + '</h1><p class="c-title">' + esc(R.title) + "</p>" +
          (R.location ? '<p class="c-loc">' + esc(R.location) + "</p>" : "") + "</div>" + pdfButton() +
        "</header>" +
        '<div class="c-cols">' +
          '<aside class="c-side">' +
            section("contact", "Contact", '<ul class="c-contact">' + contactItems() + "</ul>") +
            section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "plain") : "") +
            section("languages", "Languages", has(R.languages) ? languages() : "") +
            section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "plain") : "") +
          "</aside>" +
          '<div class="c-main">' +
            section("about", "Profile", about) +
            section("work", "Experience", experience()) +
            section("projects", "Projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
            section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
          "</div>" +
        "</div>" +
      "</div>" + footer() + "</main>";
  } else if (t === "code") {
    html =
      '<main class="code">' +
        '<header class="k-head">' + photo("k-img") +
          '<div class="k-id"><h1><span class="k-mark" aria-hidden="true"># </span>' + esc(R.name) + '</h1>' +
          '<p class="k-quote">' + esc(R.title) + (R.location ? ", " + esc(R.location) : "") + "</p>" +
          '<ul class="k-contact">' + contactItems() + "</ul>" + pdfButton() + "</div>" +
        "</header>" +
        section("about", "About", about) +
        section("work", "Experience", experience()) +
        section("projects", "Projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
        section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "chips") : "") +
        section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
        '<div class="k-pair">' +
          section("languages", "Languages", has(R.languages) ? languages() : "") +
          section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "chips") : "") +
        "</div>" +
        footer() +
      "</main>";
  } else if (t === "bold") {
    html =
      '<main class="bold">' +
        '<header class="b-band"><div class="b-inner">' + photo("b-img") +
          '<div class="b-id"><h1>' + esc(R.name) + '</h1><p class="b-title">' + esc(R.title) + "</p>" +
          (R.location ? '<p class="b-loc">' + esc(R.location) + "</p>" : "") + "</div>" +
        "</div></header>" +
        '<div class="b-body">' +
          '<div class="b-bar"><ul class="b-contact">' + contactItems() + "</ul>" + pdfButton() + "</div>" +
          '<div class="b-cols"><div class="b-main">' +
            section("about", "About me", about) +
            section("work", "Experience", experience()) +
            section("projects", "Projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
            section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
          '</div><aside class="b-side">' +
            section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "plain") : "") +
            section("languages", "Languages", has(R.languages) ? languages() : "") +
            section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "plain") : "") +
          "</aside></div>" +
          footer() +
        "</div>" +
      "</main>";
  } else if (t === "timeline") {
    var jobs = list(R.experience).map(function (e) {
      return '<li class="tl-item"><p class="tl-when">' + esc(e.period) + '</p><div class="tl-body"><h3>' + esc(e.role) + '</h3><p class="job-meta">' + esc(e.org) + "</p><ul>" +
        list(e.points).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></li>";
    }).join("");
    var edus = list(R.education).map(function (e) {
      return '<li class="tl-item"><p class="tl-when">' + esc(e.period) + '</p><div class="tl-body"><h3>' + esc(e.degree) + '</h3><p class="job-meta">' + esc(e.school) + "</p></div></li>";
    }).join("");
    html =
      '<main class="timeline">' +
        '<header class="t-head">' + photo("t-img") +
          '<div><h1>' + esc(R.name) + '</h1><p class="t-title">' + esc(R.title) + (R.location ? '<span>' + esc(R.location) + "</span>" : "") + "</p>" +
          '<ul class="t-contact">' + contactItems() + "</ul>" + pdfButton() + "</div>" +
        "</header>" +
        section("about", "About", about) +
        section("work", "Experience", jobs ? '<ol class="tl">' + jobs + "</ol>" : "") +
        section("education", "Education", edus ? '<ol class="tl">' + edus + "</ol>" : "") +
        section("projects", "Projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
        '<div class="t-trio">' +
          section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "plain") : "") +
          section("languages", "Languages", has(R.languages) ? languages() : "") +
          section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "plain") : "") +
        "</div>" +
        footer() +
      "</main>";
  } else if (t === "elegant") {
    html =
      '<main class="elegant">' +
        '<header class="e-head">' + photo("e-img") +
          '<h1>' + esc(R.name) + '</h1><p class="e-title">' + esc(R.title) + "</p>" +
          (R.location ? '<p class="e-loc">' + esc(R.location) + "</p>" : "") +
          '<ul class="e-contact">' + contactItems() + "</ul>" + pdfButton() +
        "</header>" +
        section("about", "Profile", about) +
        section("work", "Experience", experience()) +
        section("projects", "Selected work", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
        section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
        section("skills", "Expertise", has(R.skills) ? simpleList(R.skills, "e-skills") : "") +
        '<div class="e-pair">' +
          section("languages", "Languages", has(R.languages) ? languages() : "") +
          section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "plain") : "") +
        "</div>" +
        footer() +
      "</main>";
  } else if (t === "sidebar") {
    html =
      '<main class="sidebar">' +
        '<aside class="d-side">' + photo("d-img") +
          section("contact", "Contact", '<ul class="d-contact">' + contactItems() + "</ul>") +
          section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "plain") : "") +
          section("languages", "Languages", has(R.languages) ? languages() : "") +
          section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "plain") : "") +
        "</aside>" +
        '<div class="d-main">' +
          '<header class="d-head"><h1>' + esc(R.name) + '</h1><p class="d-title">' + esc(R.title) + "</p>" +
            (R.location ? '<p class="d-loc">' + esc(R.location) + "</p>" : "") + pdfButton() + "</header>" +
          section("about", "About me", about) +
          section("work", "Experience", experience()) +
          section("projects", "Projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
          section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
          footer() +
        "</div>" +
      "</main>";
  } else {
    html =
      '<main class="minimal">' +
        '<header class="m-head">' + photo("m-img") +
          '<h1>' + esc(R.name) + '</h1><p class="m-title">' + esc(R.title) + (R.location ? ", " + esc(R.location) : "") + "</p>" +
          '<ul class="m-contact">' + contactItems() + "</ul>" + pdfButton() +
        "</header>" +
        section("about", "About", about) +
        section("work", "Experience", experience()) +
        section("projects", "Projects", has(R.projects) ? '<ul class="projects">' + projects() + "</ul>" : "") +
        section("skills", "Skills", has(R.skills) ? simpleList(R.skills, "inline") : "") +
        section("education", "Education", has(R.education) ? '<ul class="edu">' + education() + "</ul>" : "") +
        section("languages", "Languages", has(R.languages) ? languages() : "") +
        section("interests", "Interests", has(R.interests) ? simpleList(R.interests, "inline") : "") +
        footer() +
      "</main>";
  }

  document.body.className = "t-" + t;
  document.title = (R.name || "Resume") + (R.title ? " | " + R.title : "");
  var md = document.querySelector('meta[name="description"]');
  if (md && R.summary) md.setAttribute("content", String(R.summary).slice(0, 155));
  document.getElementById("app").innerHTML = html;

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-print]")) window.print();
  });
})();
