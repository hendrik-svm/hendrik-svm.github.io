!(function () {
  const l = "https://hendrik-svm.pages.dev/ekinerja/assets/js",
    a = "hari_libur",
    o = "hari_libur_build",
    t = "jam_kerja",
    e = "jam_kerja_build";
  function r(r) {
    null != localStorage.build && localStorage.build != r
      ? ((localStorage.hari_libur = ""),
        (localStorage[o] = ""),
        (localStorage[t] = ""),
        (localStorage[e] = ""),
        (localStorage.script = ""),
        (localStorage.build = r))
      : null == localStorage.build &&
        ((localStorage.build = r),
        (localStorage.sw2 = ""),
        (localStorage.hari_libur = ""),
        (localStorage[o] = ""),
        (localStorage[t] = ""),
        (localStorage[e] = ""),
        (localStorage.script = ""));
    const n = document.createElement("div");
    function u(a) {
      c(
        l + "/jam_kerja.js?t=" + a,
        (function (l) {
          return (
            null != localStorage[t] &&
            "" != localStorage[t] &&
            localStorage[e] == l
          );
        })(a)
          ? localStorage.jam_kerja
          : "",
        function (l) {
          ((localStorage[t] = l), (localStorage[e] = a), i(l), g(a));
        },
        function () {
          g(a);
        },
      );
    }
    function g(a) {
      c(l + "/script.js?t=" + a, localStorage.script, function (l) {
        ((localStorage.script = l), i(l));
      });
    }
    (n.setAttribute("id", "svm"),
      document.querySelector("body").appendChild(n),
      document.querySelector("#svm"),
      ("" != localStorage.sw2 &&
        "" != localStorage.hari_libur &&
        "" != localStorage.jam_kerja &&
        "" != localStorage.script) ||
        (function () {
          const l = setInterval(() => {
            "" != localStorage.sw2 &&
              "" != localStorage.hari_libur &&
              "" != localStorage.jam_kerja &&
              "" != localStorage.script &&
              (clearInterval(l), location.reload());
          }, 1e3);
        })(),
      c(
        "https://cdn.jsdelivr.net/npm/sweetalert2@10",
        localStorage.sw2,
        function (l) {
          ((localStorage.sw2 = l), i(l));
        },
      ),
      c(
        l + "/hari_libur.js?t=" + r,
        (function (l) {
          return (
            null != localStorage[a] &&
            "" != localStorage[a] &&
            localStorage[o] == l
          );
        })(r)
          ? localStorage.hari_libur
          : "",
        function (l) {
          ((localStorage[a] = l), (localStorage[o] = r), i(l), u(r));
        },
        function () {
          u(r);
        },
      ));
  }
  function c(l, a, o, t) {
    null == a || "" == a
      ? n(l, o).fail(function () {
          t && t();
        })
      : o(a);
  }
  function n(l, a) {
    return $.get(l, a, "text");
  }
  function i(l) {
    const a = document.createElement("script");
    ((a.innerHTML = l), document.querySelector("#svm").appendChild(a));
  }
  "ekinerja.kotawaringinbaratkab.go.id" === location.hostname &&
    n(l + "/build.js?t=" + new Date().getTime(), function (l) {
      const a = String(l).match(/ekinBuild\s*=\s*["']([^"']+)["']/);
      r(a ? a[1] : localStorage.build || "0");
    }).fail(function () {
      r(localStorage.build || "0");
    });
})();
