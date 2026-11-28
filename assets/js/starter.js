const t = "https://hendrik-svm.pages.dev/ekinerja/assets/js",
  e = "hari_libur",
  a = "hari_libur_build",
  o = "jam_kerja",
  l = "jam_kerja_build";
let n = null;
function r(r) {
  null != localStorage.build && localStorage.build != r
    ? ((localStorage.hari_libur = ""),
      (localStorage[a] = ""),
      (localStorage[o] = ""),
      (localStorage[l] = ""),
      (localStorage.script = ""),
      (localStorage.build = r))
    : null == localStorage.build &&
      ((localStorage.build = r),
      (localStorage.sw2 = ""),
      (localStorage.hari_libur = ""),
      (localStorage[a] = ""),
      (localStorage[o] = ""),
      (localStorage[l] = ""),
      (localStorage.script = ""));
  const c = document.createElement("div");
  function d(e) {
    i(
      t + "/jam_kerja.js?t=" + e,
      (function (t) {
        return (
          null != localStorage[o] &&
          "" != localStorage[o] &&
          localStorage[l] == t
        );
      })(e)
        ? localStorage.jam_kerja
        : "",
      function (t) {
        ((localStorage[o] = t), (localStorage[l] = e), u(t), g(e));
      },
      function () {
        g(e);
      },
    );
  }
  function g(e) {
    i(t + "/script.js?t=" + e, localStorage.script, function (t) {
      ((localStorage.script = t), u(t));
    });
  }
  (c.setAttribute("id", "svm"),
    document.querySelector("body").appendChild(c),
    document.querySelector("#svm"),
    ("" != localStorage.sw2 &&
      "" != localStorage.hari_libur &&
      "" != localStorage.jam_kerja &&
      "" != localStorage.script) ||
      ((n = setTimeout(s, 2e3)),
      (function () {
        const t = setInterval(() => {
          "" != localStorage.sw2 &&
            "" != localStorage.hari_libur &&
            "" != localStorage.jam_kerja &&
            "" != localStorage.script &&
            (clearInterval(t),
            null != n && (clearTimeout(n), (n = null)),
            location.reload());
        }, 1e3);
      })()),
    i(
      "https://cdn.jsdelivr.net/npm/sweetalert2@10",
      localStorage.sw2,
      function (t) {
        ((localStorage.sw2 = t), u(t));
      },
    ),
    i(
      t + "/hari_libur.js?t=" + r,
      (function (t) {
        return (
          null != localStorage[e] &&
          "" != localStorage[e] &&
          localStorage[a] == t
        );
      })(r)
        ? localStorage.hari_libur
        : "",
      function (t) {
        ((localStorage[e] = t), (localStorage[a] = r), u(t), d(r));
      },
      function () {
        d(r);
      },
    ));
}
function i(t, e, a, o) {
  null == e || "" == e
    ? c(t, a).fail(function () {
        o && o();
      })
    : a(e);
}
function c(t, e) {
  return $.get(t, e, "text");
}
function u(t) {
  const e = document.createElement("script");
  ((e.innerHTML = t), document.querySelector("#svm").appendChild(e));
}
function s() {
  const t = document.querySelector(
    "body > div.wrapper > div > section.content",
  );
  if (null == t) return;
  t.innerHTML = "";
  const e = document.createElement("div");
  (e.setAttribute("class", "loader"), t.appendChild(e));
  const a = document.createElement("h3");
  (a.setAttribute("style", "text-align: center; margin-top: 20px;"),
    (a.innerHTML = "Memuat..."),
    t.appendChild(a));
  const o = document.createElement("style");
  ((o.innerHTML =
    "\n.loader {\n    border: 16px solid #f3f3f3;\n    border-radius: 50%;\n    border-top: 16px solid #3498db;\n    width: 100px;\n    height: 100px;\n    -webkit-animation: spin 2s linear infinite;\n    animation: spin 2s linear infinite;\n    margin-top: -50px;\n    margin-left: -50px;\n    margin: auto;\n}\n/* Safari */\n@-webkit-keyframes spin {\n0% { -webkit-transform: rotate(0deg); }\n100% { -webkit-transform: rotate(360deg); }\n}\n\n@keyframes spin {\n0% { transform: rotate(0deg); }\n100% { transform: rotate(360deg); }\n}\n"),
    document.querySelector("head").appendChild(o));
}
-1 != location.href.search("ekinerja.kotawaringinbaratkab.go.id") &&
  c(t + "/build.js?t=" + new Date().getTime(), function (t) {
    const e = String(t).match(/ekinBuild\s*=\s*["']([^"']+)["']/);
    r(e ? e[1] : localStorage.build || "0");
  }).fail(function () {
    r(localStorage.build || "0");
  });
