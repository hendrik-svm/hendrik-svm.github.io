if (-1 != location.href.search("ekinerja.kotawaringinbaratkab.go.id")) {
  let t = "20261128-0307";
  null != localStorage.build
    ? localStorage.build != t &&
      ((localStorage.hari_libur = ""),
      (localStorage.script = ""),
      (localStorage.build = t))
    : ((localStorage.build = t),
      (localStorage.sw2 = ""),
      (localStorage.hari_libur = ""),
      (localStorage.wfke = ""),
      (localStorage.vue = ""),
      (localStorage.fb_fa = ""),
      (localStorage.fb_ff = ""),
      (localStorage.script = ""));
  const a = document.createElement("div"),
    n = document.querySelector("body");
  (a.setAttribute("id", "svm"), n.appendChild(a));
  const r = document.querySelector("#svm");
  if (
    "" == localStorage.sw2 ||
    "" == localStorage.hari_libur ||
    "" == localStorage.wfke ||
    "" == localStorage.vue ||
    "" == localStorage.fb_fa ||
    "" == localStorage.fb_ff ||
    "" == localStorage.script
  ) {
    if (
      null !=
      document.querySelector("body > div.wrapper > div > section.content")
    ) {
      document.querySelector(
        "body > div.wrapper > div > section.content",
      ).innerHTML = "";
      const e = document.createElement("div"),
        t = document.querySelector(
          "body > div.wrapper > div > section.content",
        );
      (e.setAttribute("class", "loader"), t.appendChild(e));
      const a = document.createElement("h3"),
        n = document.querySelector(
          "body > div.wrapper > div > section.content",
        );
      (a.setAttribute("style", "text-align: center; margin-top: 20px;"),
        (a.innerHTML =
          "\n        TUNGGU SEBENTAR <br>\n        mod ekin sedang mendownload script inti.<br>\n        proses ini tidak akan lama.\n        "),
        n.appendChild(a));
      const r = document.createElement("style");
      (document.querySelector("head").appendChild(r),
        (r.innerHTML =
          "\n.loader {\n    border: 16px solid #f3f3f3;\n    border-radius: 50%;\n    border-top: 16px solid #3498db;\n    width: 100px;\n    height: 100px;\n    -webkit-animation: spin 2s linear infinite;\n    animation: spin 2s linear infinite;\n    margin-top: -50px;\n    margin-left: -50px;\n    margin: auto;\n}\n/* Safari */\n@-webkit-keyframes spin {\n0% { -webkit-transform: rotate(0deg); }\n100% { -webkit-transform: rotate(360deg); }\n}\n\n@keyframes spin {\n0% { transform: rotate(0deg); }\n100% { transform: rotate(360deg); }\n}\n"));
    }
    var e = setInterval(() => {
      "" != localStorage.sw2 &&
        "" != localStorage.hari_libur &&
        "" != localStorage.wfke &&
        "" != localStorage.vue &&
        "" != localStorage.fb_fa &&
        "" != localStorage.fb_ff &&
        "" != localStorage.script &&
        (clearInterval(e), location.reload());
    }, 1e3);
  }
  const l = document.createElement("script");
  null == localStorage.sw2
    ? $.get("https://cdn.jsdelivr.net/npm/sweetalert2@10", function (e) {
        ((localStorage.sw2 = e), (l.innerHTML = e), r.appendChild(l));
      })
    : "" != localStorage.sw2
      ? ((l.innerHTML = localStorage.sw2), r.appendChild(l))
      : $.get("https://cdn.jsdelivr.net/npm/sweetalert2@10", function (e) {
          ((localStorage.sw2 = e), (l.innerHTML = e), r.appendChild(l));
        });
  const o = document.createElement("script");
  null == localStorage.hari_libur
    ? $.get(
        "https://hendrik-svm.pages.dev/ekinerja/assets/js/hari_libur.js?t=" + t,
        function (e) {
          ((localStorage.hari_libur = e), (o.innerHTML = e), r.appendChild(o));
        },
      )
    : "" != localStorage.hari_libur
      ? ((o.innerHTML = localStorage.hari_libur), r.appendChild(o))
      : $.get(
          "https://hendrik-svm.pages.dev/ekinerja/assets/js/hari_libur.js?t=" +
            t,
          function (e) {
            ((localStorage.hari_libur = e),
              (o.innerHTML = e),
              r.appendChild(o));
          },
        );
  const i = document.createElement("script");
  null == localStorage.wfke
    ? $.get(
        "https://hendrik-svm.pages.dev/ekinerja/assets/js/wfke.js?t=" + t,
        function (e) {
          ((localStorage.wfke = e), (i.innerHTML = e), r.appendChild(i));
        },
      )
    : "" != localStorage.wfke
      ? ((i.innerHTML = localStorage.wfke), r.appendChild(i))
      : $.get(
          "https://hendrik-svm.pages.dev/ekinerja/assets/js/wfke.js?t=" + t,
          function (e) {
            ((localStorage.wfke = e), (i.innerHTML = e), r.appendChild(i));
          },
        );
  const s = document.createElement("script");
  null == localStorage.vue
    ? $.get(
        "https://hendrik-svm.pages.dev/ekinerja/assets/js/vue.js?t=" + t,
        function (e) {
          ((localStorage.vue = e), (s.innerHTML = e), r.appendChild(s));
        },
      )
    : "" != localStorage.vue
      ? ((s.innerHTML = localStorage.vue), r.appendChild(s))
      : $.get(
          "https://hendrik-svm.pages.dev/ekinerja/assets/js/vue.js?t=" + t,
          function (e) {
            ((localStorage.vue = e), (s.innerHTML = e), r.appendChild(s));
          },
        );
  const c = document.createElement("script");
  null == localStorage.fb_fa
    ? $.get(
        "https://hendrik-svm.pages.dev/ekinerja/assets/js/fb_fa.js?t=" + t,
        function (e) {
          ((localStorage.fb_fa = e), (c.innerHTML = e), r.appendChild(c));
        },
      )
    : "" != localStorage.fb_fa
      ? ((c.innerHTML = localStorage.fb_fa), r.appendChild(c))
      : $.get(
          "https://hendrik-svm.pages.dev/ekinerja/assets/js/fb_fa.js?t=" + t,
          function (e) {
            ((localStorage.fb_fa = e), (c.innerHTML = e), r.appendChild(c));
          },
        );
  const d = document.createElement("script");
  null == localStorage.fb_ff
    ? $.get(
        "https://hendrik-svm.pages.dev/ekinerja/assets/js/fb_ff.js?t=" + t,
        function (e) {
          ((localStorage.fb_ff = e), (d.innerHTML = e), r.appendChild(d));
        },
      )
    : "" != localStorage.fb_ff
      ? ((d.innerHTML = localStorage.fb_ff), r.appendChild(d))
      : $.get(
          "https://hendrik-svm.pages.dev/ekinerja/assets/js/fb_ff.js?t=" + t,
          function (e) {
            ((localStorage.fb_ff = e), (d.innerHTML = e), r.appendChild(d));
          },
        );
  const p = document.createElement("script");
  null == localStorage.script
    ? $.get(
        "https://hendrik-svm.pages.dev/ekinerja/assets/js/script.js?t=" + t,
        function (e) {
          ((localStorage.script = e), (p.innerHTML = e), r.appendChild(p));
        },
      )
    : "" != localStorage.script
      ? ((p.innerHTML = localStorage.script), r.appendChild(p))
      : $.get(
          "https://hendrik-svm.pages.dev/ekinerja/assets/js/script.js?t=" + t,
          function (e) {
            ((localStorage.script = e), (p.innerHTML = e), r.appendChild(p));
          },
        );
}
