if (-1 != location.href.search("ekinerja.kotawaringinbaratkab.go.id")) {
  const BASE_URL = "https://hendrik-svm.pages.dev/ekinerja/assets/js";
  const URL_SW2 = "https://cdn.jsdelivr.net/npm/sweetalert2@10";
  const KEY_HARI_LIBUR = "hari_libur";
  const KEY_HARI_LIBUR_BUILD = "hari_libur_build";
  const KEY_JAM_KERJA = "jam_kerja";
  const KEY_JAM_KERJA_BUILD = "jam_kerja_build";
  $.get(BASE_URL + "/build.js?t=" + new Date().getTime(), function (e) {
    let a = String(e).match(/ekinBuild\s*=\s*["']([^"']+)["']/);
    mulai(a ? a[1] : localStorage.build || "0");
  }, "text").fail(function () {
    mulai(localStorage.build || "0");
  });
}
function mulai(build) {
  if (null != localStorage.build && localStorage.build != build) {
    ((localStorage.hari_libur = ""),
      (localStorage[KEY_HARI_LIBUR_BUILD] = ""),
      (localStorage[KEY_JAM_KERJA] = ""),
      (localStorage[KEY_JAM_KERJA_BUILD] = ""),
      (localStorage.script = ""),
      (localStorage.build = build));
  } else if (null == localStorage.build) {
    ((localStorage.build = build),
      (localStorage.sw2 = ""),
      (localStorage.hari_libur = ""),
      (localStorage[KEY_HARI_LIBUR_BUILD] = ""),
      (localStorage[KEY_JAM_KERJA] = ""),
      (localStorage[KEY_JAM_KERJA_BUILD] = ""),
      (localStorage.script = ""));
  }
  const wadah = document.createElement("div");
  (wadah.setAttribute("id", "svm"),
    document.querySelector("body").appendChild(wadah));
  const r = document.querySelector("#svm");
  if (
    "" == localStorage.sw2 ||
    "" == localStorage.hari_libur ||
    "" == localStorage.jam_kerja ||
    "" == localStorage.script
  ) {
    (tampilkanLoader(), pasangReloadSaatSiap());
  }
  muatCache(URL_SW2, localStorage.sw2, function (e) {
    ((localStorage.sw2 = e), pasangScript(e));
  });
  muatCache(
    BASE_URL + "/hari_libur.js?t=" + build,
    cacheHariLiburValid(build) ? localStorage.hari_libur : "",
    function (e) {
      ((localStorage[KEY_HARI_LIBUR] = e),
        (localStorage[KEY_HARI_LIBUR_BUILD] = build),
        pasangScript(e),
        muatJamKerja(build));
    },
    function () {
      muatJamKerja(build);
    }
  );
  function muatJamKerja(build) {
    muatCache(
      BASE_URL + "/jam_kerja.js?t=" + build,
      cacheJamKerjaValid(build) ? localStorage.jam_kerja : "",
      function (e) {
        ((localStorage[KEY_JAM_KERJA] = e),
          (localStorage[KEY_JAM_KERJA_BUILD] = build),
          pasangScript(e),
          muatScriptInti(build));
      },
      function () {
        muatScriptInti(build);
      }
    );
  }
  function muatScriptInti(build) {
    muatCache(
      BASE_URL + "/script.js?t=" + build,
      localStorage.script,
      function (e) {
        ((localStorage.script = e), pasangScript(e));
      }
    );
  }
}
function cacheHariLiburValid(build) {
  return (
    null != localStorage[KEY_HARI_LIBUR] &&
    "" != localStorage[KEY_HARI_LIBUR] &&
    localStorage[KEY_HARI_LIBUR_BUILD] == build
  );
}
function cacheJamKerjaValid(build) {
  return (
    null != localStorage[KEY_JAM_KERJA] &&
    "" != localStorage[KEY_JAM_KERJA] &&
    localStorage[KEY_JAM_KERJA_BUILD] == build
  );
}
function muatCache(url, cache, onSiap, onGagal) {
  if (null != cache && "" != cache) {
    onSiap(cache);
    return;
  }
  ambilTeks(url, onSiap).fail(function () {
    if (onGagal) onGagal();
  });
}
function ambilTeks(url, onSiap) {
  return $.get(url, onSiap, "text");
}
function pasangScript(isi) {
  const script = document.createElement("script");
  ((script.innerHTML = isi), document.querySelector("#svm").appendChild(script));
}
function pasangReloadSaatSiap() {
  const cek = setInterval(() => {
    ("" != localStorage.sw2 &&
      "" != localStorage.hari_libur &&
      "" != localStorage.jam_kerja &&
      "" != localStorage.script &&
      (clearInterval(cek), location.reload()));
  }, 1e3);
}
function tampilkanLoader() {
  const wadah = document.querySelector(
    "body > div.wrapper > div > section.content"
  );
  if (null == wadah) return;
  wadah.innerHTML = "";
  const loader = document.createElement("div");
  (loader.setAttribute("class", "loader"), wadah.appendChild(loader));
  const teks = document.createElement("h3");
  ((teks.setAttribute("style", "text-align: center; margin-top: 20px;")),
    (teks.innerHTML =
      "TUNGGU SEBENTAR <br> mod ekin sedang mendownload script inti.<br> proses ini tidak akan lama."),
    wadah.appendChild(teks));
  const gaya = document.createElement("style");
  ((gaya.innerHTML =
    "\n.loader {\n    border: 16px solid #f3f3f3;\n    border-radius: 50%;\n    border-top: 16px solid #3498db;\n    width: 100px;\n    height: 100px;\n    -webkit-animation: spin 2s linear infinite;\n    animation: spin 2s linear infinite;\n    margin-top: -50px;\n    margin-left: -50px;\n    margin: auto;\n}\n/* Safari */\n@-webkit-keyframes spin {\n0% { -webkit-transform: rotate(0deg); }\n100% { -webkit-transform: rotate(360deg); }\n}\n\n@keyframes spin {\n0% { transform: rotate(0deg); }\n100% { transform: rotate(360deg); }\n}\n"),
    document.querySelector("head").appendChild(gaya));
}
