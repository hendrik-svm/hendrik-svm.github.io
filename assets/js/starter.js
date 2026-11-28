const t = "https://hendrik-svm.pages.dev/ekinerja/assets/js",
  e = "hari_libur",
  a = "hari_libur_build",
  o = "jam_kerja",
  n = "jam_kerja_build";
function l(l) {
  null != localStorage.build && localStorage.build != l
    ? ((localStorage.hari_libur = ""),
      (localStorage[a] = ""),
      (localStorage[o] = ""),
      (localStorage[n] = ""),
      (localStorage.script = ""),
      (localStorage.build = l))
    : null == localStorage.build &&
      ((localStorage.build = l),
      (localStorage.sw2 = ""),
      (localStorage.hari_libur = ""),
      (localStorage[a] = ""),
      (localStorage[o] = ""),
      (localStorage[n] = ""),
      (localStorage.script = ""));
  const i = document.createElement("div");
  function s(e) {
    r(
      t + "/jam_kerja.js?t=" + e,
      (function (t) {
        return (
          null != localStorage[o] &&
          "" != localStorage[o] &&
          localStorage[n] == t
        );
      })(e)
        ? localStorage.jam_kerja
        : "",
      function (t) {
        ((localStorage[o] = t), (localStorage[n] = e), c(t), u(e));
      },
      function () {
        u(e);
      },
    );
  }
  function u(e) {
    r(t + "/script.js?t=" + e, localStorage.script, function (t) {
      ((localStorage.script = t), c(t));
    });
  }
  (i.setAttribute("id", "svm"),
    document.querySelector("body").appendChild(i),
    document.querySelector("#svm"),
    ("" != localStorage.sw2 &&
      "" != localStorage.hari_libur &&
      "" != localStorage.jam_kerja &&
      "" != localStorage.script) ||
      ((function () {
        const t = document.querySelector(
          "body > div.wrapper > div > section.content",
        );
        if (null == t) return;
        t.innerHTML = "";
        const e = document.createElement("div");
        (e.setAttribute("class", "loader"), t.appendChild(e));
        const a = document.createElement("h3");
        (a.setAttribute("style", "text-align: center; margin-top: 20px;"),
          (a.innerHTML =
            "TUNGGU SEBENTAR <br> mod ekin sedang mendownload script inti.<br> proses ini tidak akan lama."),
          t.appendChild(a));
        const o = document.createElement("style");
        ((o.innerHTML =
          "\n.loader {\n    border: 16px solid #f3f3f3;\n    border-radius: 50%;\n    border-top: 16px solid #3498db;\n    width: 100px;\n    height: 100px;\n    -webkit-animation: spin 2s linear infinite;\n    animation: spin 2s linear infinite;\n    margin-top: -50px;\n    margin-left: -50px;\n    margin: auto;\n}\n/* Safari */\n@-webkit-keyframes spin {\n0% { -webkit-transform: rotate(0deg); }\n100% { -webkit-transform: rotate(360deg); }\n}\n\n@keyframes spin {\n0% { transform: rotate(0deg); }\n100% { transform: rotate(360deg); }\n}\n"),
          document.querySelector("head").appendChild(o));
      })(),
      (function () {
        const t = setInterval(() => {
          "" != localStorage.sw2 &&
            "" != localStorage.hari_libur &&
            "" != localStorage.jam_kerja &&
            "" != localStorage.script &&
            (clearInterval(t), location.reload());
        }, 1e3);
      })()),
    r(
      "https://cdn.jsdelivr.net/npm/sweetalert2@10",
      localStorage.sw2,
      function (t) {
        ((localStorage.sw2 = t), c(t));
      },
    ),
    r(
      t + "/hari_libur.js?t=" + l,
      (function (t) {
        return (
          null != localStorage[e] &&
          "" != localStorage[e] &&
          localStorage[a] == t
        );
      })(l)
        ? localStorage.hari_libur
        : "",
      function (t) {
        ((localStorage[e] = t), (localStorage[a] = l), c(t), s(l));
      },
      function () {
        s(l);
      },
    ));
}
function r(t, e, a, o) {
  null == e || "" == e
    ? i(t, a).fail(function () {
        o && o();
      })
    : a(e);
}
function i(t, e) {
  return $.get(t, e, "text");
}
function c(t) {
  const e = document.createElement("script");
  ((e.innerHTML = t), document.querySelector("#svm").appendChild(e));
}
-1 != location.href.search("ekinerja.kotawaringinbaratkab.go.id") &&
  i(t + "/build.js?t=" + new Date().getTime(), function (t) {
    const e = String(t).match(/ekinBuild\s*=\s*["']([^"']+)["']/);
    l(e ? e[1] : localStorage.build || "0");
  }).fail(function () {
    l(localStorage.build || "0");
  });
