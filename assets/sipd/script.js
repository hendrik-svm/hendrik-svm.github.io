!(function () {
  var e = "sipd_data_tgl1",
    t = "sipd_data_tgl2",
    n = "sipd_tgl1_date",
    i = "sipd_tgl2_date",
    a = 500,
    o = !1,
    r = null,
    s = !1,
    d = 12e4,
    l = 1e3,
    p = new Set(),
    c = [],
    u = {},
    g = 0,
    f = [],
    m = { fromHeader: !1, requestedMs: 0, waitMs: 0 },
    h = null,
    x = [],
    b = {
      offline: !1,
      errors: 0,
      lastErrorAt: 0,
      samples: [],
      offlineDetected: !1,
    },
    v = [];
  function y() {
    (window._sipdOrigXhrOpen &&
      ((XMLHttpRequest.prototype.open = window._sipdOrigXhrOpen),
      delete window._sipdOrigXhrOpen),
      window._sipdOrigXhrSend &&
        ((XMLHttpRequest.prototype.send = window._sipdOrigXhrSend),
        delete window._sipdOrigXhrSend),
      window._sipdOrigFetch &&
        ((window.fetch = window._sipdOrigFetch), delete window._sipdOrigFetch));
  }
  function w(e) {
    try {
      return e ? ("string" == typeof e ? e : e.url ? e.url : "") : "";
    } catch (e) {
      return "";
    }
  }
  function k(e, t, n) {
    if (h && o) {
      var i = Date.now();
      (h.networkErrors++,
        b.errors++,
        (b.lastErrorAt = i),
        b.samples.length < 5 && b.samples.push(n + (e ? " @ " + e : "")));
      var a = Math.max(g, i),
        r = i + 3e3;
      if (r > a) {
        var s = r - a,
          l = d - h.pauseTotalMs;
        (s > l && ((s = l > 0 ? l : 0), (h.budgetExhausted = !0)),
          s > 0 && ((h.pauseTotalMs += s), h.pauseCount++, (g = a + s)));
      }
      for (var p = null, m = c.length - 1; m >= 0; m--)
        if (i - c[m].time <= 15e3) {
          p = c[m];
          break;
        }
      var x = p
        ? "L" + p.level + " " + (p.kode || "-") + " — " + (p.uraian || "-")
        : "posisi tidak diketahui";
      if (
        (console.warn(
          "[SIPD] Network error (" +
            t +
            ") @ " +
            x +
            " — " +
            n +
            " — jeda " +
            Math.ceil(3) +
            "s" +
            (e ? " | " + e : ""),
        ),
        p)
      ) {
        var v = u[p.sig],
          y = v || {
            sig: p.sig,
            level: p.level,
            kode: p.kode,
            uraian: p.uraian,
            attempts: 0,
            reason: "network",
          };
        ((y.failedAt = i), (u[p.sig] = y), null == v && f.push(y));
      }
      T();
    }
  }
  function E(e) {
    var t = document.getElementById("sipd-loading-status");
    t && (t.textContent = e || "");
  }
  function S() {
    return !(!b || !b.offline) || !1 === navigator.onLine;
  }
  function T() {
    if (b && b.offline) {
      var e = "Koneksi terputus — menunggu koneksi pulih...";
      return (ae(e), void E(e));
    }
    var t = g - Date.now();
    if (!(t <= 0)) {
      var n = m.fromHeader
        ? "Tertahan 429 — menunggu " + Math.ceil(t / 1e3) + "s (Retry-After)"
        : "Tertahan — menunggu " + Math.ceil(t / 1e3) + "s";
      (ae(n), E(n));
    }
  }
  function I(e, t, n) {
    if (h && o) {
      var i = Date.now();
      (h.http429++,
        h.consecutive429++,
        (h.clicksSince429 = 0),
        h.consecutive429 > h.maxConsecutive429 &&
          (h.maxConsecutive429 = h.consecutive429));
      var a = (function (e) {
          if (!e) return 0;
          var t = String(e).trim();
          if (!t) return 0;
          if (/^\d+$/.test(t)) return 1e3 * parseInt(t, 10);
          var n = Date.parse(t);
          if (!isNaN(n)) {
            var i = n - Date.now();
            return i > 0 ? i : 0;
          }
          return 0;
        })(n),
        r = a > 0 ? a + 250 : 1e4;
      (r > 3e4 && (r = 3e4),
        (m = { fromHeader: a > 0, requestedMs: a, waitMs: r }));
      var s = Math.max(g, i),
        l = i + r;
      if (l > s) {
        var p = l - s,
          x = d - h.pauseTotalMs;
        (p > x && ((p = x > 0 ? x : 0), (h.budgetExhausted = !0)),
          p > 0 && ((h.pauseTotalMs += p), h.pauseCount++, (g = s + p)));
      }
      h.pauseTotalMs >= d && (h.budgetExhausted = !0);
      for (var b = null, v = c.length - 1; v >= 0; v--)
        if (i - c[v].time <= 1e4) {
          b = c[v];
          break;
        }
      var y = b
        ? "L" + b.level + " " + (b.kode || "-") + " — " + (b.uraian || "-")
        : "posisi tidak diketahui";
      if (
        (console.warn(
          "[SIPD] 429 (" +
            t +
            ") @ " +
            y +
            " — jeda " +
            Math.ceil(r / 1e3) +
            "s (" +
            (a > 0 ? "Retry-After" : "fallback") +
            ")" +
            (e ? " | " + e : ""),
        ),
        b)
      ) {
        var w = u[b.sig],
          k = w || {
            sig: b.sig,
            level: b.level,
            kode: b.kode,
            uraian: b.uraian,
            attempts: 0,
            reason: "429",
          };
        ((k.failedAt = i), (u[b.sig] = k), null == w && f.push(k));
      }
      T();
    }
  }
  function _(e) {
    (c.push({
      sig: e.sig,
      level: e.level,
      kode: e.kode,
      uraian: e.uraian,
      time: Date.now(),
    }),
      c.length > 6 && c.shift());
  }
  function L(e) {
    for (
      var t = document.querySelectorAll(
          ".cursor-pointer.grid.grid-cols-12.items-center",
        ),
        n = 0;
      n < t.length;
      n++
    )
      if (N(t[n]) === e) return t[n];
    return null;
  }
  function z(e) {
    if (!e || !e.children) return !1;
    for (var t = 0; t < e.children.length; t++) {
      var n = e.children[t];
      if (
        n.classList &&
        (n.classList.contains("css-n-af-anwa-mf2") ||
          n.classList.contains("animate-pulse"))
      )
        return !0;
    }
    return !1;
  }
  function D(e) {
    var t = e.parentElement;
    if (!t) return !1;
    for (var n = 0; n < t.children.length; n++) {
      var i = t.children[n];
      if (i !== e) {
        if (i.classList && i.classList.contains("css-n-af-anwa-mf2")) return !0;
        if (z(i)) return !0;
      }
    }
    return !1;
  }
  function A(e) {
    var t = N(e),
      n = e.querySelector(".txt-font-12"),
      i = e.querySelector(".text-sm.text-slate-800, .text-sm.text-slate-300"),
      a = n ? n.innerText.trim() : "";
    return {
      sig: t,
      level: q(e),
      kode: a.replace(/^[^\d]*/, ""),
      uraian: i ? i.innerText.trim() : "",
      attempts: 0,
      reason: "",
    };
  }
  function M() {
    var e = [],
      t = {};
    for (var n in u)
      if (u.hasOwnProperty(n)) {
        var i = L(n);
        i && D(i)
          ? (e.push(u[n]), (t[n] = !0))
          : i
            ? delete u[n]
            : (e.push(u[n]), (t[n] = !0));
      }
    for (
      var a = document.querySelectorAll(
          ".cursor-pointer.grid.grid-cols-12.items-center",
        ),
        o = 0;
      o < a.length;
      o++
    )
      if (D(a[o])) {
        var r = A(a[o]);
        t[r.sig] ||
          ((r.reason = "skeleton"), (u[r.sig] = r), e.push(r), (t[r.sig] = !0));
      }
    return e;
  }
  function C(e) {
    if (s) e();
    else if (S()) {
      (b && (b.offlineDetected = !0), T());
      var t = 0;
      !(function n() {
        if (s) e();
        else {
          if (!S() || t >= 6e4) return (b && (b.offline = !1), E(""), void e());
          ((t += l), T(), setTimeout(n, l));
        }
      })();
    } else {
      var n = g - Date.now();
      if (n > 0)
        return (
          T(),
          void setTimeout(
            function () {
              C(e);
            },
            Math.min(n + 20, 1e3),
          )
        );
      (E(""), e());
    }
  }
  function O(e) {
    return null == e ? "Rp0" : "Rp" + Math.round(e).toLocaleString("id-ID");
  }
  function R(e, t) {
    var n = String(e || "").trim();
    if (!t || !n) return n;
    if (-1 !== n.indexOf("|")) return n;
    var i = n.split("."),
      a = String(t).split(".");
    return i.length < 2 || a.length < 2 || (i[0] === a[0] && i[1] === a[1])
      ? n
      : ((i[0] = a[0]), (i[1] = a[1]), i.join("."));
  }
  function B(e) {
    var t = String(e);
    function n(e) {
      return ("000000000000000" + e).slice(-15);
    }
    function i(e) {
      return e.split(".").map(n).join(".");
    }
    var a = t.indexOf("|");
    if (-1 !== a)
      return i(t.substring(0, a)) + "!/" + i(t.substring(a + 1)) + "!";
    var o = t.split(".");
    return 8 === o.length ? o.slice(0, 2).map(n).join(".") : i(t) + "!";
  }
  function K() {
    return 0 === window.location.pathname.indexOf("/penatausahaan/dashboard");
  }
  function P(e) {
    if (!e) return null;
    var t = {
        januari: 0,
        februari: 1,
        maret: 2,
        april: 3,
        mei: 4,
        juni: 5,
        juli: 6,
        agustus: 7,
        september: 8,
        oktober: 9,
        november: 10,
        desember: 11,
      },
      n = e.match(/^\w+\s+\((\d{1,2})\s+(\w+)\s+(\d{4})\)$/);
    if (n && void 0 !== t[n[2].toLowerCase()])
      return new Date(parseInt(n[3]), t[n[2].toLowerCase()], parseInt(n[1]));
    var i = new Date(e + "T00:00:00");
    if (!isNaN(i.getTime())) return i;
    var a = e.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (a) return new Date(parseInt(a[3]), parseInt(a[2]) - 1, parseInt(a[1]));
    var o = e.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (o) return new Date(parseInt(o[3]), parseInt(o[2]) - 1, parseInt(o[1]));
    var r = e.match(/^(\d{1,2})\s+(\w+)\s+(\d{4})$/i);
    return r && void 0 !== t[r[2].toLowerCase()]
      ? new Date(parseInt(r[3]), t[r[2].toLowerCase()], parseInt(r[1]))
      : null;
  }
  function j(e) {
    var t = P(e);
    return t
      ? ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][
          t.getDay()
        ] +
          " (" +
          t.getDate() +
          " " +
          [
            "Januari",
            "Februari",
            "Maret",
            "April",
            "Mei",
            "Juni",
            "Juli",
            "Agustus",
            "September",
            "Oktober",
            "November",
            "Desember",
          ][t.getMonth()] +
          " " +
          t.getFullYear() +
          ")"
      : e;
  }
  function F(e) {
    var t = String(e).split(".");
    return 6 === t.length && "5" === t[0];
  }
  function H(e) {
    if (F(e)) return 5;
    var t = String(e).split(".").length;
    return 8 === t ? 0 : t <= 2 ? 1 : 3 === t ? 2 : 5 === t ? 3 : 4;
  }
  function X() {
    var e = Date.now();
    localStorage.setItem("lastActivity", e.toString());
    var t = new MouseEvent("mousemove", {
      view: window,
      bubbles: !0,
      cancelable: !0,
      clientX: Math.random() * window.innerWidth,
      clientY: Math.random() * window.innerHeight,
    });
    document.dispatchEvent(t);
  }
  function q(e) {
    if (e.querySelector(".dm-tree__root")) return 0;
    var t = e.querySelector(".col-span-5 > [class*='css-no-3jf-3-acge']");
    if (!t) return -1;
    var n = t.className.match(/css-no-3jf-3-acge(-ce\d*)?/);
    return n
      ? void 0 === n[1]
        ? 1
        : "-ce" === n[1]
          ? 2
          : parseInt(n[1].replace("-ce", ""), 10) + 1
      : -1;
  }
  function N(e) {
    var t = e.querySelector(".text-sm.text-slate-800, .text-sm.text-slate-300"),
      n = e.querySelector(".txt-font-12");
    return (
      "L" +
      q(e) +
      "||" +
      (t ? t.innerText.trim() : "NoName") +
      "||" +
      (n ? n.innerText.trim() : "NoCode")
    );
  }
  function U(e) {
    var t = e.parentElement;
    if (!t) return !1;
    for (var n = 0; n < t.children.length; n++) {
      var i = t.children[n];
      if (
        i !== e &&
        i.classList &&
        (i.classList.contains("mb-0") || i.classList.contains("mt-0"))
      )
        return !0;
    }
    return !1;
  }
  function J(e, t, n) {
    function i(e) {
      s
        ? n(!1)
        : C(function () {
            var i = L(t.sig) || e;
            n(!D(i));
          });
    }
    Date.now() < g
      ? C(function () {
          J(e, t, n);
        })
      : D(e)
        ? (_(t),
          e.click(),
          console.log("[SIPD] Retry: collapse " + t.kode + " — " + t.uraian),
          setTimeout(function () {
            if (s) n(!1);
            else {
              var e = 0;
              !(function a() {
                var o = L(t.sig);
                if (!o)
                  return (
                    console.warn(
                      "[SIPD] Retry: row hilang setelah collapse — " + t.sig,
                    ),
                    void n(!1)
                  );
                if (Date.now() < g) C(a);
                else {
                  if (!D(o) || e >= 1500)
                    return (
                      o.click(),
                      _(t),
                      console.log(
                        "[SIPD] Retry: expand " + t.kode + " — " + t.uraian,
                      ),
                      void setTimeout(function () {
                        i(o);
                      }, 3e3)
                    );
                  ((e += 200), setTimeout(a, 200));
                }
              })();
            }
          }, 300))
        : (_(t),
          e.click(),
          console.log("[SIPD] Retry: expand " + t.kode + " — " + t.uraian),
          setTimeout(function () {
            i(e);
          }, 3e3));
  }
  function Y(e, t) {
    if (s || e.attempts >= 2 || (h && h.budgetExhausted)) t();
    else {
      var n = e.attempts + 1,
        i = 0 === e.attempts ? 3e3 : 5e3;
      (ae("Retry " + (e.kode || e.sig) + " (" + n + "/2)"),
        console.log(
          "[SIPD] Retry attempt " + n + "/2 — " + e.kode + " — " + e.uraian,
        ),
        C(function () {
          setTimeout(function () {
            C(a);
          }, i);
        }));
    }
    function a() {
      if (s || (h && h.budgetExhausted)) t();
      else {
        ((e.attempts = n), h && h.retryAttempts++);
        var i = L(e.sig);
        if (!i)
          return (
            console.warn("[SIPD] Retry: row tidak ditemukan — " + e.sig),
            void t()
          );
        J(i, e, function (n) {
          n
            ? (h && h.retryOk++,
              console.log("[SIPD] Retry OK — " + e.kode + " — " + e.uraian),
              t())
            : e.attempts < 2
              ? (console.warn("[SIPD] Retry gagal, ulangi — " + e.kode),
                Y(e, t))
              : (h && h.retryFailed++,
                console.warn(
                  "[SIPD] Retry GAGAL (max 2) — " + e.kode + " — " + e.uraian,
                ),
                t());
        });
      }
    }
  }
  function $(e, t) {
    for (var n = [], i = 0; i < e.length; i++)
      e[i].attempts < 2 && n.push(e[i]);
    var a = 0;
    !(function e() {
      s || a >= n.length || (h && h.budgetExhausted)
        ? t()
        : Y(n[a++], function () {
            setTimeout(e, 200);
          });
    })();
  }
  function G(e, t) {
    !(function (e) {
      var t = !1;
      function n() {
        t || ((t = !0), e && e());
      }
      !(function e() {
        if (s) n();
        else {
          if (h && h.budgetExhausted)
            return (
              console.warn(
                "[SIPD] Anggaran jeda 429 habis — ekspansi dihentikan",
              ),
              void n()
            );
          if (Date.now() < g || S()) {
            T();
            var t = S() ? l : Math.min(g - Date.now() + 20, 1e3);
            setTimeout(e, t);
          } else if ((E(""), f.length > 0)) {
            var i = f.shift();
            if (!s && (!h || !h.budgetExhausted) && i.attempts < 2) {
              var o = L(i.sig);
              if (o && D(o))
                return void (function (e, t) {
                  var n = e.attempts + 1;
                  ((e.attempts = n),
                    h && h.retryAttempts++,
                    ae("Retry inline " + (e.kode || e.sig) + " (" + n + "/2)"),
                    console.log(
                      "[SIPD] Retry inline " +
                        n +
                        "/2 — " +
                        e.kode +
                        " — " +
                        e.uraian,
                    ),
                    C(function () {
                      var i = 1 === n ? 3e3 : 5e3,
                        a = Date.now() - (e.failedAt || 0),
                        o = Math.max(0, i - a);
                      setTimeout(function () {
                        if (s || (h && h.budgetExhausted)) t();
                        else {
                          var n = L(e.sig);
                          if (!n)
                            return (
                              console.warn(
                                "[SIPD] Retry inline: row hilang — " + e.sig,
                              ),
                              void t()
                            );
                          J(n, e, function (n) {
                            (n
                              ? (h && h.retryOk++,
                                delete u[e.sig],
                                console.log(
                                  "[SIPD] Retry inline OK — " + e.kode,
                                ))
                              : console.warn(
                                  "[SIPD] Retry inline gagal — " +
                                    e.kode +
                                    " (diserahkan ke audit)",
                                ),
                              t());
                          });
                        }
                      }, o);
                    }));
                })(i, e);
            }
            setTimeout(e, 0);
          } else {
            for (
              var r = document.querySelectorAll(
                  ".cursor-pointer.grid.grid-cols-12.items-center",
                ),
                d = null,
                c = "",
                m = 0;
              m < r.length;
              m++
            ) {
              var x = N(r[m]);
              if (!p.has(x)) {
                if (!U(r[m])) {
                  ((d = r[m]), (c = x));
                  break;
                }
                p.add(x);
              }
            }
            if (d) {
              var b = d.querySelector(".txt-font-12"),
                v = (b ? b.innerText.trim() : "").replace(/^[^\d]*/, ""),
                y = F(v),
                w = d.querySelector(
                  ".text-sm.text-slate-800, .text-sm.text-slate-300",
                );
              (y ||
                _({
                  sig: c,
                  level: q(d),
                  kode: v,
                  uraian: w ? w.innerText.trim() : "",
                }),
                h &&
                  (h.clicks++,
                  y
                    ? h.leafClicks++
                    : (h.apiClicks++,
                      h.clicksSince429++,
                      h.clicksSince429 >= 5 && (h.consecutive429 = 0))),
                p.add(c),
                d.scrollIntoView({ behavior: "instant", block: "center" }),
                d.click(),
                y
                  ? setTimeout(function () {
                      s ? n() : setTimeout(e, 10);
                    }, 10)
                  : setTimeout(e, a));
            } else
              setTimeout(function () {
                if (s) n();
                else {
                  for (
                    var t = document.querySelectorAll(
                        ".cursor-pointer.grid.grid-cols-12.items-center",
                      ),
                      i = !1,
                      o = 0;
                    o < t.length;
                    o++
                  )
                    if (!p.has(N(t[o]))) {
                      i = !0;
                      break;
                    }
                  if (i) setTimeout(e, a);
                  else if (S() || Date.now() < g) setTimeout(e, S() ? l : 500);
                  else {
                    ae("Final check...");
                    var r = 0;
                    function d() {
                      if (s) n();
                      else if (S() || Date.now() < g)
                        setTimeout(e, S() ? l : 500);
                      else {
                        for (
                          var t = document.querySelectorAll(
                              ".cursor-pointer.grid.grid-cols-12.items-center",
                            ),
                            i = 0;
                          i < t.length;
                          i++
                        )
                          if (!p.has(N(t[i]))) return void setTimeout(e, a);
                        ++r < 5 ? setTimeout(d, 300) : n();
                      }
                    }
                    setTimeout(d, 0);
                  }
                }
              }, 10);
          }
        }
      })();
    })(function () {
      s
        ? t()
        : setTimeout(function () {
            if (!s) {
              for (var n = M(), i = [], a = 0; a < n.length; a++)
                n[a].attempts < 2 && i.push(n[a]);
              return (
                console.log(
                  "[SIPD] Audit round " +
                    e +
                    ": " +
                    n.length +
                    " node gagal, " +
                    i.length +
                    " siap di-retry",
                ),
                h && h.budgetExhausted
                  ? (console.warn(
                      "[SIPD] Anggaran jeda 429 habis — retry dilewati",
                    ),
                    void t())
                  : S()
                    ? (console.warn(
                        "[SIPD] Koneksi terputus saat audit — retry dilewati",
                      ),
                      h && h.networkErrors++,
                      b && (b.offlineDetected = !0),
                      void t())
                    : void (0 === i.length || e >= 3
                        ? t()
                        : (h && (h.rounds = e + 1),
                          ae(
                            "Retry round " +
                              (e + 1) +
                              " (" +
                              i.length +
                              " node)...",
                          ),
                          $(i, function () {
                            s ? t() : G(e + 1, t);
                          })))
              );
            }
            t();
          }, 2e3);
    });
  }
  function V(e, t, n, i) {
    var a = e[t];
    a
      ? (
          void 0 !== a.id && void 0 !== n.id
            ? String(a.id) === String(n.id)
            : a.uraian === n.uraian
        )
        ? (e[t] = n)
        : (x.push({
            kode: t,
            rawKode: i || n.rawKode || "",
            lama: a.uraian || "",
            baru: n.uraian || "",
          }),
          console.warn(
            "[SIPD] Collision kode " +
              t +
              ': "' +
              (a.uraian || "") +
              '" vs "' +
              (n.uraian || "") +
              '" — data lama dipertahankan',
          ))
      : (e[t] = n);
  }
  function W(e, t) {
    var n = Date.now(),
      i = t || 15e3;
    !(function t() {
      var a = document.querySelectorAll(
          ".cursor-pointer.grid.grid-cols-12.items-center",
        ),
        o = document.querySelector(".dm-tree__head");
      if (!(a.length > 0 && o))
        return Date.now() - n > i
          ? (console.warn("waitForTableReady timeout setelah " + i + "ms"),
            void (e && e()))
          : void setTimeout(t, 300);
      setTimeout(function () {
        e && e();
      }, 500);
    })();
  }
  function Q(d) {
    if (o) ee("Info", "Sedang memproses, tunggu selesai.", "OK");
    else if (K())
      if (!1 !== navigator.onLine) {
        var l,
          E =
            ((l = document.querySelector("input.flatpickr-input")) &&
              l.value) ||
            null;
        if (E) {
          if (
            (function (e) {
              var t = P(e);
              if (!t) return !0;
              var n = t.getFullYear(),
                i = (function () {
                  for (
                    var e = document.querySelectorAll("span"), t = 0;
                    t < e.length;
                    t++
                  ) {
                    var n = e[t].textContent.trim().match(/^Tahun\s+(\d{4})$/);
                    if (n) return parseInt(n[1], 10);
                  }
                  return null;
                })();
              return (
                null === i ||
                n === i ||
                ((function (e) {
                  var t = document.getElementById("sipd-modal-w");
                  t && t.remove();
                  var n = document.createElement("div");
                  ((n.id = "sipd-modal-w"),
                    (n.style.cssText =
                      "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:flex-start;padding-top:80px;font-family:system-ui,sans-serif;"),
                    (n.innerHTML =
                      '<div style="background:white;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.3);width:440px;max-width:90vw;"><div style="padding:24px;text-align:center;"><div style="font-size:48px;margin-bottom:8px;">&#x26A0;&#xFE0F;</div><h3 style="margin:0 0 12px;font-size:16px;font-weight:700;color:#92400e;">Peringatan</h3><p style="margin:0 0 20px;font-size:14px;color:#374151;line-height:1.5;">' +
                      e +
                      '</p><button id="sipd-close-w-btn" style="padding:8px 24px;background:#ef4444;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">Exit</button></div></div>'),
                    document.body.appendChild(n),
                    document
                      .getElementById("sipd-close-w-btn")
                      .addEventListener("click", function () {
                        n.remove();
                      }),
                    n.addEventListener("click", function (e) {
                      e.target === n && n.remove();
                    }));
                })(
                  "Tanggal yang dipilih (" +
                    j(e) +
                    ") tidak sesuai dengan tahun login SIPD (" +
                    i +
                    ").<br><br>Silakan pilih tanggal yang sesuai dengan tahun " +
                    i +
                    ".",
                ),
                !1)
              );
            })(E) &&
            (function (e, t) {
              var a = P(t);
              if (!a) return !0;
              if ("A" === e) {
                var o = localStorage.getItem(i);
                if (o) {
                  var r = P(o);
                  if (r && a >= r)
                    return (
                      ee(
                        "Validasi Tanggal",
                        "Tanggal Awal " +
                          j(t) +
                          " harus lebih kecil dari Tanggal Akhir " +
                          j(o) +
                          ".",
                        "OK",
                      ),
                      !1
                    );
                }
              } else if ("B" === e) {
                var s = localStorage.getItem(n);
                if (s) {
                  var d = P(s);
                  if (d && d >= a)
                    return (
                      ee(
                        "Validasi Tanggal",
                        "Tanggal Akhir " +
                          j(t) +
                          " harus lebih besar dari Tanggal Awal " +
                          j(s) +
                          ".",
                        "OK",
                      ),
                      !1
                    );
                }
              }
              return !0;
            })(d, E)
          ) {
            var S = "A" === d ? "Awal" : "Akhir";
            te(
              "Yakin ingin ambil data Tanggal " + S + " " + j(E) + "?",
              function () {
                !(function (e) {
                  var t = document.querySelector(
                      'button[aria-label="Hari berikutnya"]',
                    ),
                    n = document.querySelector(
                      'button[aria-label="Hari sebelumnya"]',
                    );
                  if (t && n)
                    (t.click(),
                      setTimeout(function () {
                        (n.click(),
                          console.log(
                            "UI dipaksa refresh dengan simulasi navigasi bolak-balik.",
                          ),
                          W(e));
                      }, 800));
                  else {
                    var i = document.querySelector(".dm-seg__btn.is-on");
                    (i && i.click(),
                      console.log(
                        "UI dipaksa refresh dengan klik ulang tab aktif.",
                      ),
                      W(e));
                  }
                })(function () {
                  ((o = !0),
                    (s = !1),
                    (r = d),
                    (p = new Set()),
                    (c = []),
                    (u = {}),
                    (g = 0),
                    (f = []),
                    (m = { fromHeader: !1, requestedMs: 0, waitMs: 0 }),
                    (h = {
                      startTime: Date.now(),
                      clicks: 0,
                      apiClicks: 0,
                      leafClicks: 0,
                      http429: 0,
                      networkErrors: 0,
                      retryAttempts: 0,
                      retryOk: 0,
                      retryFailed: 0,
                      rounds: 0,
                      pauseCount: 0,
                      pauseTotalMs: 0,
                      consecutive429: 0,
                      maxConsecutive429: 0,
                      clicksSince429: 0,
                      budgetExhausted: !1,
                    }),
                    (b = {
                      offline: !1,
                      errors: 0,
                      lastErrorAt: 0,
                      samples: [],
                      offlineDetected: !1,
                    }),
                    ae("Scan " + S + "..."),
                    (function (e) {
                      var t = document.getElementById("sipd-loading-modal");
                      if (
                        (t && t.remove(),
                        !document.getElementById("sipd-spin-style"))
                      ) {
                        var n = document.createElement("style");
                        ((n.id = "sipd-spin-style"),
                          (n.textContent =
                            "@keyframes sipd-spin{to{transform:rotate(360deg)}}"),
                          document.head.appendChild(n));
                      }
                      var i = "A" === r ? "Awal" : "Akhir",
                        a = j(e),
                        o = document.createElement("div");
                      ((o.id = "sipd-loading-modal"),
                        (o.style.cssText =
                          "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:center;font-family:system-ui,sans-serif;"),
                        (o.innerHTML =
                          '<div style="background:white;border-radius:12px;padding:24px 32px;box-shadow:0 20px 60px rgba(0,0,0,0.3);text-align:center;"><div style="width:32px;height:32px;border:4px solid #3b82f6;border-top-color:transparent;border-radius:50%;animation:sipd-spin 0.8s linear infinite;margin:0 auto 16px;"></div><p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#111827;">Proses Scanning Data Tanggal ' +
                          i +
                          " " +
                          a +
                          '...</p><p id="sipd-loading-status" style="margin:0 0 12px;font-size:12px;color:#b45309;font-weight:600;min-height:16px;max-width:340px;"></p><button id="sipd-batal-scan-btn" style="padding:6px 20px;background:#ef4444;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">Batal</button></div>'),
                        document.body.appendChild(o),
                        document
                          .getElementById("sipd-batal-scan-btn")
                          .addEventListener("click", function () {
                            s = !0;
                          }));
                    })(E),
                    (v = []),
                    window._sipdOrigXhrOpen ||
                      ((window._sipdOrigXhrOpen =
                        XMLHttpRequest.prototype.open),
                      (window._sipdOrigXhrSend = XMLHttpRequest.prototype.send),
                      (XMLHttpRequest.prototype.open = function (e, t) {
                        return (
                          (this._sipdUrl = t),
                          (this._sipdMethod = e),
                          window._sipdOrigXhrOpen.apply(this, arguments)
                        );
                      }),
                      (XMLHttpRequest.prototype.send = function (e) {
                        if (!this._sipdUrl)
                          return window._sipdOrigXhrSend.apply(this, arguments);
                        var t = this;
                        return (
                          this.addEventListener("load", function () {
                            try {
                              if (0 === t.status)
                                return void k(
                                  t.responseURL || t._sipdUrl || "",
                                  "XHR",
                                  "status 0",
                                );
                              if (t.status >= 500)
                                return void k(
                                  t.responseURL || t._sipdUrl || "",
                                  "XHR",
                                  "HTTP " + t.status,
                                );
                              if (429 === t.status)
                                return void I(
                                  t.responseURL || t._sipdUrl || "",
                                  "XHR",
                                  t.getResponseHeader("Retry-After"),
                                );
                              if (
                                -1 ===
                                (
                                  t.getResponseHeader("content-type") || ""
                                ).indexOf("json")
                              )
                                return;
                              var e;
                              if (
                                !(e =
                                  "json" === t.responseType ||
                                  "" === t.responseType
                                    ? t.responseText ||
                                      (t.response
                                        ? JSON.stringify(t.response)
                                        : "")
                                    : t.responseText || "")
                              )
                                return;
                              var n = JSON.parse(e);
                              Array.isArray(n) &&
                                n.length > 0 &&
                                void 0 !== n[0].id_skpd &&
                                v.push(n);
                            } catch (e) {}
                          }),
                          this.addEventListener("error", function () {
                            k(
                              t.responseURL || t._sipdUrl || "",
                              "XHR",
                              "network error",
                            );
                          }),
                          this.addEventListener("abort", function () {
                            k(
                              t.responseURL || t._sipdUrl || "",
                              "XHR",
                              "aborted",
                            );
                          }),
                          this.addEventListener("timeout", function () {
                            k(
                              t.responseURL || t._sipdUrl || "",
                              "XHR",
                              "timeout",
                            );
                          }),
                          window._sipdOrigXhrSend.apply(this, arguments)
                        );
                      })),
                    window._sipdOrigFetch ||
                      ((window._sipdOrigFetch = window.fetch),
                      (window.fetch = function (e, t) {
                        return window._sipdOrigFetch
                          .apply(this, arguments)
                          .then(function (t) {
                            return 429 === t.status
                              ? (I(
                                  t.url || "",
                                  "fetch",
                                  t.headers.get("Retry-After"),
                                ),
                                t)
                              : 0 === t.status || t.status >= 500
                                ? (k(
                                    t.url || w(e),
                                    "fetch",
                                    "HTTP " + t.status,
                                  ),
                                  t)
                                : ((
                                    t.headers.get("content-type") || ""
                                  ).indexOf("json") > -1 &&
                                    t
                                      .clone()
                                      .text()
                                      .then(function (e) {
                                        try {
                                          var t = JSON.parse(e);
                                          Array.isArray(t) &&
                                            t.length > 0 &&
                                            void 0 !== t[0].id_skpd &&
                                            v.push(t);
                                        } catch (e) {}
                                      }),
                                  t);
                          })
                          .catch(function (t) {
                            throw (
                              k(
                                w(e),
                                "fetch",
                                (t && t.message) || "network error",
                              ),
                              t
                            );
                          });
                      })),
                    G(0, function () {
                      if (s)
                        return (y(), (o = !1), ne(), void ae("Dibatalkan"));
                      y();
                      var r = (function () {
                        var e = {},
                          t = {},
                          n = (function () {
                            for (var e = "", t = 0; t < v.length; t++) {
                              var n = v[t];
                              if (n && n.length)
                                for (var i = 0; i < n.length; i++) {
                                  var a = n[i],
                                    o = String(a.kode_sub_skpd || "").trim();
                                  if (o) {
                                    var r = o.split(".");
                                    if (!(r.length < 2)) {
                                      var s = r[0] + "." + r[1];
                                      if (void 0 !== a.id_skpd) return s;
                                      e || (e = s);
                                    }
                                  }
                                }
                            }
                            if (e) return e;
                            for (
                              var d = document.querySelectorAll(".txt-font-12"),
                                l = 0;
                              l < d.length;
                              l++
                            ) {
                              var p = (d[l].innerText || "")
                                .replace(/^[^\d]*/, "")
                                .trim()
                                .split(".");
                              if (8 === p.length) return p[0] + "." + p[1];
                            }
                            return "";
                          })();
                        x = [];
                        for (var i = 0; i < v.length; i++)
                          for (var a = v[i], o = 0; o < a.length; o++) {
                            var r = a[o];
                            if (void 0 !== r.id_akun) {
                              var s = t[r.id_sub_giat] || "",
                                d = String(r.kode_akun || "").trim();
                              if (!d) continue;
                              var l = s ? s + "|" + d : d;
                              V(
                                e,
                                l,
                                {
                                  kode: l,
                                  displayKode: d,
                                  rawKode: d,
                                  id: r.id_akun,
                                  uraian: r.nama_akun || "",
                                  anggaran: r.anggaran || 0,
                                  realisasi: r.realisasi_rill || 0,
                                },
                                d,
                              );
                            } else if (
                              void 0 !== r.id_sub_giat &&
                              r.kode_sub_giat
                            ) {
                              var p = String(r.kode_sub_giat).trim(),
                                c = R(p, n);
                              ((t[r.id_sub_giat] = c),
                                V(
                                  e,
                                  c,
                                  {
                                    kode: c,
                                    displayKode: c,
                                    rawKode: p,
                                    id: r.id_sub_giat,
                                    uraian: r.nama_sub_giat || "",
                                    anggaran: r.anggaran || 0,
                                    realisasi: r.realisasi_rill || 0,
                                  },
                                  p,
                                ));
                            } else if (void 0 !== r.id_giat && r.kode_giat) {
                              var u = String(r.kode_giat).trim(),
                                g = R(u, n);
                              V(
                                e,
                                g,
                                {
                                  kode: g,
                                  displayKode: g,
                                  rawKode: u,
                                  id: r.id_giat,
                                  uraian: r.nama_giat || "",
                                  anggaran: r.anggaran || 0,
                                  realisasi: r.realisasi_rill || 0,
                                },
                                u,
                              );
                            } else if (
                              void 0 !== r.id_program &&
                              r.kode_program
                            ) {
                              var f = String(r.kode_program).trim(),
                                m = R(f, n);
                              V(
                                e,
                                m,
                                {
                                  kode: m,
                                  displayKode: m,
                                  rawKode: f,
                                  id: r.id_program,
                                  uraian: r.nama_program || "",
                                  anggaran: r.anggaran || 0,
                                  realisasi: r.realisasi_rill || 0,
                                },
                                f,
                              );
                            } else if (
                              void 0 !== r.id_bidang_urusan &&
                              r.kode_bidang_urusan
                            ) {
                              var h = String(r.kode_bidang_urusan).trim(),
                                b = R(h, n);
                              V(
                                e,
                                b,
                                {
                                  kode: b,
                                  displayKode: b,
                                  rawKode: h,
                                  id: r.id_bidang_urusan,
                                  uraian: r.nama_bidang_urusan || "",
                                  anggaran: r.anggaran || 0,
                                  realisasi: r.realisasi_rill || 0,
                                },
                                h,
                              );
                            } else if (
                              void 0 !== r.id_skpd ||
                              void 0 !== r.kode_sub_skpd
                            ) {
                              var y = String(r.kode_sub_skpd || "").trim();
                              if (!y) continue;
                              var w = y,
                                k =
                                  void 0 !== r.id_skpd
                                    ? r.id_skpd
                                    : void 0 !== r.id_sub_skpd
                                      ? r.id_sub_skpd
                                      : void 0,
                                E =
                                  r.nama_sub_skpd ||
                                  r.nama_skpd ||
                                  r.nama_unit_skpd ||
                                  "",
                                S = r.anggaran || 0,
                                T = r.realisasi_rill || 0,
                                I = void 0 === r.id_skpd,
                                _ = I && void 0 !== r.kode_sub_skpd,
                                L = e[w];
                              if (L) {
                                _
                                  ? ((L.anggaran = S),
                                    (L.realisasi = T),
                                    !L.unitNama && E && (L.unitNama = E))
                                  : I
                                    ? ((L.unitAnggaran = S),
                                      (L.unitRealisasi = T),
                                      !L.unitNama && E && (L.unitNama = E))
                                    : (!L.anggaran && S && (L.anggaran = S),
                                      !L.realisasi && T && (L.realisasi = T),
                                      E && (L.uraian = E));
                                continue;
                              }
                              V(
                                e,
                                w,
                                {
                                  kode: w,
                                  displayKode: w,
                                  rawKode: y,
                                  id: k,
                                  uraian: E,
                                  anggaran: I ? S : r.anggaran || 0,
                                  realisasi: I ? T : r.realisasi_rill || 0,
                                },
                                y,
                              );
                            }
                          }
                        return e;
                      })();
                      !(function (a, o, r) {
                        var s = "A" === a ? e : t,
                          d = "A" === a ? n : i;
                        (localStorage.setItem(s, JSON.stringify(o)),
                          localStorage.setItem(d, r));
                      })(d, r, E);
                      var l = (function (e) {
                        for (
                          var t = M(), n = [], i = 0;
                          i < t.length && n.length < 5;
                          i++
                        )
                          n.push(t[i].kode || t[i].sig);
                        return {
                          delay: a,
                          durationMs: h ? Date.now() - h.startTime : 0,
                          clicks: h ? h.clicks : 0,
                          apiClicks: h ? h.apiClicks : 0,
                          leafClicks: h ? h.leafClicks : 0,
                          http429: h ? h.http429 : 0,
                          networkErrors: h ? h.networkErrors : 0,
                          networkSamples: b ? b.samples.slice() : [],
                          offlineDetected: !(!b || !b.offlineDetected),
                          retryAttempts: h ? h.retryAttempts : 0,
                          retryOk: h ? h.retryOk : 0,
                          retryFailed: h ? h.retryFailed : 0,
                          rounds: h ? h.rounds : 0,
                          pauseCount: h ? h.pauseCount : 0,
                          pauseTotalMs: h ? h.pauseTotalMs : 0,
                          lastRetryAfterMs: m.requestedMs,
                          lastPauseMs: m.waitMs,
                          budgetExhausted: !(!h || !h.budgetExhausted),
                          maxConsecutive429: h ? h.maxConsecutive429 : 0,
                          remainingFailed: t.length,
                          failedSamples: n,
                          dataCount: e || 0,
                          collisions: x.length,
                          collisionSamples: x.slice(0, 5).map(function (e) {
                            return e.kode;
                          }),
                        };
                      })(Object.keys(r).length);
                      (console.log("[SIPD] Scan selesai", l),
                        (o = !1),
                        ne(),
                        (function (e, t, n) {
                          var i = document.getElementById("sipd-modal-s");
                          i && i.remove();
                          var a,
                            o,
                            r,
                            s,
                            d,
                            l,
                            p = "A" === e ? "Awal" : "Akhir",
                            c = (n && n.dataCount) || 0,
                            u = !(
                              !n ||
                              !(
                                n.remainingFailed > 0 ||
                                n.budgetExhausted ||
                                n.collisions > 0 ||
                                n.networkErrors > 0 ||
                                n.offlineDetected
                              )
                            );
                          if (n) {
                            var g = Math.round((n.durationMs || 0) / 1e3),
                              f =
                                g >= 60
                                  ? Math.floor(g / 60) + "m " + (g % 60) + "s"
                                  : g + "s";
                            (console.group(
                              "[SIPD] Scan selesai — " + p + " (" + t + ")",
                            ),
                              console.log(
                                "Delay expand      :",
                                n.delay + "ms",
                              ),
                              console.log("Durasi scan       :", f),
                              console.log(
                                "Klik total        :",
                                n.clicks +
                                  " (" +
                                  n.apiClicks +
                                  " API / " +
                                  n.leafClicks +
                                  " leaf)",
                              ),
                              console.log("HTTP 429          :", n.http429),
                              console.log(
                                "Network error     :",
                                n.networkErrors || 0,
                              ),
                              console.log(
                                "Pause 429         :",
                                n.pauseCount +
                                  " kali · " +
                                  Math.round((n.pauseTotalMs || 0) / 1e3) +
                                  "s",
                              ),
                              console.log(
                                "Retry             :",
                                n.retryAttempts +
                                  " percobaan · " +
                                  n.retryOk +
                                  " sukses · " +
                                  n.retryFailed +
                                  " gagal",
                              ),
                              console.log("Putaran retry     :", n.rounds),
                              console.log("Item data tersimpan:", c),
                              n.remainingFailed > 0 &&
                                console.log(
                                  "Node belum terbuka:",
                                  n.remainingFailed +
                                    (n.failedSamples && n.failedSamples.length
                                      ? " (" + n.failedSamples.join(", ") + ")"
                                      : ""),
                                ),
                              n.networkErrors > 0 &&
                                n.networkSamples &&
                                n.networkSamples.length &&
                                console.log(
                                  "Sampel network error:",
                                  n.networkSamples.join(", "),
                                ),
                              n.collisions > 0 &&
                                console.log(
                                  "Collision kode:",
                                  n.collisions +
                                    (n.collisionSamples &&
                                    n.collisionSamples.length
                                      ? " (" +
                                        n.collisionSamples.join(", ") +
                                        ")"
                                      : ""),
                                ),
                              n.offlineDetected &&
                                console.log(
                                  "Koneksi terputus: pernah terdeteksi selama scan",
                                ),
                              console.groupEnd());
                          }
                          0 === c
                            ? ((a = "&#x274C;"),
                              (o = "Gagal melakukan scan"),
                              (r = "#dc2626"),
                              (s =
                                '<p style="margin:0 0 12px;font-size:14px;color:#374151;">Tanggal ' +
                                p +
                                " " +
                                j(t) +
                                "</p>"),
                              (d =
                                '<p style="margin:0 0 12px;font-size:14px;color:#ef4444;font-weight:600;">Tidak ada data yang tersimpan.</p>'),
                              (l =
                                '<p style="margin:0;font-size:13px;color:#dc2626;">Disarankan scan ulang setelah koneksi stabil.</p>'))
                            : u
                              ? ((a = "&#x26A0;&#xFE0F;"),
                                (o = "Selesai dengan peringatan"),
                                (r = "#b45309"),
                                (s =
                                  '<p style="margin:0 0 12px;font-size:14px;color:#374151;">Tanggal ' +
                                  p +
                                  " " +
                                  j(t) +
                                  "</p>"),
                                (d =
                                  '<p style="margin:0 0 12px;font-size:14px;color:#111827;">Item data tersimpan: ' +
                                  c +
                                  "</p>"),
                                (l =
                                  '<p style="margin:0 0 12px;font-size:13px;color:#b45309;">Catatan: ada node yang gagal diambil — data mungkin tidak lengkap.</p><p style="margin:0;font-size:13px;color:#b45309;">Disarankan scan ulang.</p>'))
                              : ((a = "&#x2705;"),
                                (o = "Sukses ambil data"),
                                (r = "#166534"),
                                (s =
                                  '<p style="margin:0 0 12px;font-size:14px;color:#374151;">Tanggal ' +
                                  p +
                                  " " +
                                  j(t) +
                                  "</p>"),
                                (d =
                                  '<p style="margin:0;font-size:14px;color:#111827;">Item data tersimpan: ' +
                                  c +
                                  "</p>"),
                                (l = ""));
                          var m = document.createElement("div");
                          ((m.id = "sipd-modal-s"),
                            (m.style.cssText =
                              "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:flex-start;padding-top:80px;font-family:system-ui,sans-serif;"),
                            (m.innerHTML =
                              '<div style="background:white;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.3);width:440px;max-width:90vw;"><div style="padding:24px;text-align:center;"><div style="font-size:40px;margin-bottom:12px;">' +
                              a +
                              '</div><h3 style="margin:0 0 8px;font-size:16px;font-weight:700;color:' +
                              r +
                              ';">' +
                              o +
                              "</h3>" +
                              s +
                              d +
                              l +
                              '<button id="sipd-close-s-btn" style="padding:8px 24px;background:#3b82f6;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">OK</button></div></div>'),
                            document.body.appendChild(m),
                            document
                              .getElementById("sipd-close-s-btn")
                              .addEventListener("click", function () {
                                m.remove();
                              }),
                            m.addEventListener("click", function (e) {
                              e.target === m && m.remove();
                            }));
                        })(d, E, l),
                        oe(),
                        re(),
                        ae(
                          S +
                            " selesai" +
                            (l.remainingFailed > 0
                              ? " (" + l.remainingFailed + " node gagal)"
                              : "") +
                            (l.budgetExhausted ? " — jeda 429 habis" : "") +
                            (l.networkErrors > 0
                              ? " — " + l.networkErrors + " network error"
                              : ""),
                        ));
                    }));
                });
              },
            );
          }
        } else ee("Info", "Pilih tanggal terlebih dahulu.", "OK");
      } else
        ee(
          "Koneksi terputus",
          "Tidak ada koneksi internet. Hubungkan kembali sebelum scan.",
          "OK",
        );
    else ee("Info", "Buka halaman Dashboard terlebih dahulu.", "OK");
  }
  function Z() {
    var a = JSON.parse(localStorage.getItem(e) || "null"),
      o = JSON.parse(localStorage.getItem(t) || "null"),
      r = localStorage.getItem(n) || "Awal",
      s = localStorage.getItem(i) || "Akhir";
    if (a && o) {
      var d = [],
        l = {};
      for (var p in a) a.hasOwnProperty(p) && (l[p] = !0);
      for (var p in o) o.hasOwnProperty(p) && (l[p] = !0);
      for (var c in l) {
        var u = o[c] || {
            kode: c,
            uraian: a[c] ? a[c].uraian : "",
            anggaran: 0,
            realisasi: 0,
          },
          g = a[c] || { realisasi: 0 },
          f = g.realisasi || 0,
          m = u.realisasi || 0,
          h = u.anggaran || g.anggaran || 0,
          x = u.uraian || g.uraian || "",
          b = m - f,
          v = 0 === h ? 0 : (b / h) * 100,
          y = 0 === h ? 0 : (m / h) * 100;
        d.push({
          kode: c,
          displayKode: u.displayKode || c.split("|").pop() || c,
          uraian: x,
          anggaran: h,
          realTgl1: f,
          realTgl2: m,
          selisih: b,
          persenTambahan: parseFloat(v.toFixed(2)),
          persenTotal: parseFloat(y.toFixed(2)),
          sortKey: B(c),
        });
      }
      (d.sort(function (e, t) {
        return e.sortKey < t.sortKey ? -1 : e.sortKey > t.sortKey ? 1 : 0;
      }),
        (function (e, t, n) {
          var i = document.getElementById("sipd-modal-c");
          i && i.remove();
          var a = document.createElement("div");
          if (
            ((a.id = "sipd-modal-c"),
            (a.style.cssText =
              "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:center;font-family:system-ui,sans-serif;"),
            !document.getElementById("sipd-comp-hover-style"))
          ) {
            var o = document.createElement("style");
            ((o.id = "sipd-comp-hover-style"),
              (o.textContent =
                '#sipd-modal-c tbody tr[data-level="0"]:hover{background:#e2e8f0!important}#sipd-modal-c tbody tr[data-level="1"]:hover{background:#fde68a!important}#sipd-modal-c tbody tr[data-level="2"]:hover{background:#fdba74!important}#sipd-modal-c tbody tr[data-level="3"]:hover{background:#a7f3d0!important}#sipd-modal-c tbody tr[data-level="4"]:hover{background:#d8b4fe!important}#sipd-modal-c tbody tr[data-level="5"]:hover{background:#7dd3fc!important}'),
              document.head.appendChild(o));
          }
          for (var r = "", s = 0; s < e.length; s++) {
            var d = e[s],
              l = d.displayKode || d.kode,
              p = F(l),
              c = Math.round(d.selisih),
              u = H(l),
              g = 20 * u,
              f = 16 * u,
              m =
                [
                  "background:#f8fafc;",
                  "background:#fef3c7;",
                  "background:#fed7aa;",
                  "background:#bbf7d0;",
                  "background:#e9d5ff;",
                  "background:#bae6fd;",
                ][Math.min(u, 5)] || "",
              h =
                "padding:6px 8px;padding-left:" +
                g +
                "px;border-bottom:1px solid #e5e7eb;font-size:11px;" +
                (p ? "font-weight:600;" : ""),
              x =
                "padding:6px 8px;padding-left:" +
                f +
                "px;border-bottom:1px solid #e5e7eb;font-size:12px;",
              b =
                "padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:12px;text-align:right;";
            ((b += p && c > 0 ? "font-weight:700;" : "font-weight:600;"),
              (b += p
                ? "color:#2563eb;cursor:pointer;text-decoration:underline;text-decoration-style:dotted;"
                : "color:" + (d.selisih >= 0 ? "#059669" : "#dc2626") + ";"));
            var v = p ? ' data-selisih="' + c + '"' : "";
            r +=
              '<tr style="' +
              m +
              '" data-level="' +
              u +
              '"><td style="' +
              h +
              '">' +
              l +
              '</td><td style="' +
              x +
              '">' +
              d.uraian +
              '</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:12px;text-align:right;white-space:nowrap;">' +
              O(d.anggaran) +
              '</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:12px;text-align:right;white-space:nowrap;">' +
              O(d.realTgl1) +
              '</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:12px;text-align:right;white-space:nowrap;">' +
              O(d.realTgl2) +
              "</td><td" +
              v +
              ' style="' +
              b +
              'white-space:nowrap;">' +
              O(d.selisih) +
              '</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:12px;text-align:right;font-weight:600;white-space:nowrap;color:' +
              (d.persenTambahan >= 0 ? "#059669" : "#dc2626") +
              ';">' +
              d.persenTambahan.toFixed(2) +
              '%</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:12px;text-align:right;white-space:nowrap;">' +
              d.persenTotal.toFixed(2) +
              "%</td></tr>";
          }
          if (
            ((a.innerHTML =
              '<div style="background:white;width:90vw;height:98vh;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.3);display:flex;flex-direction:column;"><div style="padding:16px 20px;border-bottom:1px solid #e5e7eb;display:flex;justify-content:space-between;align-items:center;flex-shrink:0;"><div><span style="font-size:15px;font-weight:700;">Hasil Perbandingan</span><span style="font-size:13px;color:#6b7280;margin-left:16px;">' +
              t +
              " -> " +
              n +
              '</span><span style="font-size:13px;color:#6b7280;margin-left:12px;">' +
              e.length +
              ' item</span></div><div style="display:flex;gap:8px;"><button id="sipd-export-btn" style="padding:8px 16px;background:#059669;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">Export Excel</button><button id="sipd-close-c-btn" style="padding:8px 16px;background:#6b7280;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">Tutup</button></div></div><div style="overflow-x:auto;overflow-y:auto;flex:1;" class="sipd-table-wrapper"><table style="width:100%;border-collapse:collapse;min-width:900px;"><thead><tr style="position:sticky;top:0;background:#f3f4f6;"><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:left;">Kode</th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:left;">Uraian</th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:right;white-space:nowrap;">Anggaran</th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:right;white-space:nowrap;">Realisasi<br><span style="font-weight:400;font-size:10px;white-space:nowrap;">' +
              j(t) +
              '</span></th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:right;white-space:nowrap;">Realisasi<br><span style="font-weight:400;font-size:10px;white-space:nowrap;">' +
              j(n) +
              '</span></th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:right;white-space:nowrap;">Selisih</th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:right;white-space:nowrap;">% Tambah</th><th style="padding:8px;font-size:11px;font-weight:700;color:#374151;text-align:right;white-space:nowrap;">% Total</th></tr></thead><tbody>' +
              r +
              '</tbody></table></div><div style="padding:10px 20px;border-top:1px solid #e5e7eb;font-size:11px;color:#9ca3af;text-align:center;">* &#x1f4cb; Baris biru muda = klik nilai Selisih untuk copy (contoh: Rp81.142.319 => 81142319). % Tambah = selisih dibagi anggaran x 100 | % Total = realisasi akhir dibagi anggaran x 100</div></div>'),
            document.body.appendChild(a),
            document
              .getElementById("sipd-close-c-btn")
              .addEventListener("click", function () {
                a.remove();
              }),
            document
              .getElementById("sipd-export-btn")
              .addEventListener("click", function () {
                !(function (e, t, n) {
                  for (var i = [], a = 0; a < e.length; a++) {
                    var o = e[a],
                      r = {};
                    ((r.Kode = o.displayKode || o.kode),
                      (r.Uraian = o.uraian),
                      (r.Anggaran = o.anggaran),
                      (r["Realisasi " + t] = o.realTgl1),
                      (r["Realisasi " + n] = o.realTgl2),
                      (r.Selisih = o.selisih),
                      (r["% Tambahan"] = o.persenTambahan),
                      (r["% Total"] = o.persenTotal),
                      i.push(r));
                  }
                  var s = XLSX.utils.json_to_sheet(i);
                  s["!cols"] = [
                    { wch: 28 },
                    { wch: 90 },
                    { wch: 22 },
                    { wch: 22 },
                    { wch: 22 },
                    { wch: 22 },
                    { wch: 25 },
                    { wch: 22 },
                  ];
                  var d = XLSX.utils.book_new();
                  XLSX.utils.book_append_sheet(d, s, "Perbandingan");
                  var l = function (e) {
                      var t = P(e);
                      if (!t) return e;
                      return (
                        t.getDate() +
                        " " +
                        [
                          "Januari",
                          "Februari",
                          "Maret",
                          "April",
                          "Mei",
                          "Juni",
                          "Juli",
                          "Agustus",
                          "September",
                          "Oktober",
                          "November",
                          "Desember",
                        ][t.getMonth()] +
                        " " +
                        t.getFullYear()
                      );
                    },
                    p =
                      "Realisasi Keuangan SIPD " +
                      l(t) +
                      " - " +
                      l(n) +
                      ".xlsx";
                  XLSX.writeFile(d, p);
                })(e, t, n);
              }),
            a.addEventListener("click", function (e) {
              e.target === a && a.remove();
            }),
            a.querySelector("tbody").addEventListener("click", function (e) {
              var t = e.target.closest("td[data-selisih]");
              if (t) {
                var n = t.getAttribute("data-selisih");
                navigator.clipboard && navigator.clipboard.writeText
                  ? navigator.clipboard
                      .writeText(n)
                      .then(function () {
                        a(t);
                      })
                      .catch(function () {
                        i(n, t);
                      })
                  : i(n, t);
              }
              function i(e, t) {
                var n = document.createElement("textarea");
                ((n.value = e),
                  document.body.appendChild(n),
                  n.select(),
                  document.execCommand("copy"),
                  document.body.removeChild(n),
                  a(t));
              }
              function a(e) {
                var t = document.getElementById("sipd-copy-tt");
                t && t.remove();
                var n = document.createElement("div");
                ((n.id = "sipd-copy-tt"),
                  (n.textContent = "Copied!"),
                  (n.style.cssText =
                    "position:fixed;background:#059669;color:white;padding:4px 12px;border-radius:4px;font-size:12px;font-weight:600;z-index:100001;pointer-events:none;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);"));
                var i = e.getBoundingClientRect();
                ((n.style.left = Math.max(8, i.left + i.width / 2 - 32) + "px"),
                  (n.style.top = Math.max(4, i.top - 32) + "px"),
                  document.body.appendChild(n),
                  setTimeout(function () {
                    document.getElementById("sipd-copy-tt") && n.remove();
                  }, 2e3));
              }
            }),
            !document.getElementById("sipd-tt-style"))
          ) {
            var y = document.createElement("style");
            ((y.id = "sipd-tt-style"),
              (y.textContent =
                "#sipd-copy-tt{animation:sipd-fade-in 0.15s ease-out}@keyframes sipd-fade-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}"),
              document.head.appendChild(y));
          }
        })(d, r, s));
    } else
      ee("Error", "Ambil data Tanggal Awal dan Akhir terlebih dahulu.", "OK");
  }
  function ee(e, t, n) {
    var i = document.getElementById("sipd-modal-s");
    i && i.remove();
    var a = document.createElement("div");
    ((a.id = "sipd-modal-s"),
      (a.style.cssText =
        "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:flex-start;padding-top:80px;font-family:system-ui,sans-serif;"),
      (a.innerHTML =
        '<div style="background:white;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.3);width:440px;max-width:90vw;"><div style="padding:24px;"><h3 style="margin:0 0 16px;font-size:16px;font-weight:700;color:#111827;">' +
        e +
        '</h3><p style="margin:0 0 20px;font-size:14px;color:#374151;">' +
        t +
        '</p><div style="text-align:right;"><button id="sipd-close-s-btn" style="padding:8px 20px;background:#3b82f6;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">' +
        (n || "Tutup") +
        "</button></div></div></div>"),
      document.body.appendChild(a),
      document
        .getElementById("sipd-close-s-btn")
        .addEventListener("click", function () {
          a.remove();
        }),
      a.addEventListener("click", function (e) {
        e.target === a && a.remove();
      }));
  }
  function te(e, t, n) {
    var i = document.getElementById("sipd-modal-cf");
    i && i.remove();
    var a = document.createElement("div");
    ((a.id = "sipd-modal-cf"),
      (a.style.cssText =
        "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:flex-start;padding-top:80px;font-family:system-ui,sans-serif;"),
      (a.innerHTML =
        '<div style="background:white;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.3);width:440px;max-width:90vw;"><div style="padding:24px;"><h3 style="margin:0 0 16px;font-size:16px;font-weight:700;color:#111827;">Konfirmasi</h3><p style="margin:0 0 20px;font-size:14px;color:#374151;">' +
        e +
        '</p><div style="text-align:right;display:flex;gap:8px;justify-content:flex-end;"><button id="sipd-cf-no" style="padding:8px 20px;background:#6b7280;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">Tidak</button><button id="sipd-cf-yes" style="padding:8px 20px;background:#3b82f6;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">Ya</button></div></div></div>'),
      document.body.appendChild(a),
      document
        .getElementById("sipd-cf-yes")
        .addEventListener("click", function () {
          (a.remove(), t && t());
        }),
      document
        .getElementById("sipd-cf-no")
        .addEventListener("click", function () {
          (a.remove(), n && n());
        }),
      a.addEventListener("click", function (e) {
        e.target === a && (a.remove(), n && n());
      }));
  }
  function ne() {
    var e = document.getElementById("sipd-loading-modal");
    e && e.remove();
  }
  function ie() {
    te(
      "Yakin ingin menghapus semua data (tanggal awal dan akhir)?",
      function () {
        (localStorage.removeItem(e),
          localStorage.removeItem(t),
          localStorage.removeItem(n),
          localStorage.removeItem(i),
          oe(),
          re(),
          (function () {
            var e = document.getElementById("sipd-modal-s");
            e && e.remove();
            var t = document.createElement("div");
            ((t.id = "sipd-modal-s"),
              (t.style.cssText =
                "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:100000;display:flex;justify-content:center;align-items:flex-start;padding-top:80px;font-family:system-ui,sans-serif;"),
              (t.innerHTML =
                '<div style="background:white;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.3);width:440px;max-width:90vw;"><div style="padding:24px;text-align:center;"><div style="font-size:40px;margin-bottom:12px;">&#x1f5d1;</div><h3 style="margin:0 0 8px;font-size:16px;font-weight:700;color:#374151;">Data berhasil dihapus</h3><p style="margin:0 0 20px;font-size:14px;color:#6b7280;">Tanggal awal dan akhir telah dihapus dari sistem.</p><button id="sipd-close-s-btn" style="padding:8px 24px;background:#3b82f6;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:13px;">OK</button></div></div>'),
              document.body.appendChild(t),
              document
                .getElementById("sipd-close-s-btn")
                .addEventListener("click", function () {
                  t.remove();
                }),
              t.addEventListener("click", function (e) {
                e.target === t && t.remove();
              }));
          })());
      },
    );
  }
  function ae(e) {
    var t = document.getElementById("sipd-status");
    t && (t.textContent = e);
  }
  function oe() {
    var e = localStorage.getItem(n) || "-",
      t = localStorage.getItem(i) || "-",
      a = document.getElementById("sipd-lbl1"),
      o = document.getElementById("sipd-lbl2");
    (a && (a.textContent = e), o && (o.textContent = t));
  }
  function re() {
    var n = localStorage.getItem(e),
      i = localStorage.getItem(t),
      a = n && i,
      o = n || i,
      r = document.getElementById("sipd-btn-cmp");
    r &&
      ((r.disabled = !a),
      (r.style.opacity = a ? "1" : "0.5"),
      (r.style.cursor = a ? "pointer" : "not-allowed"),
      (r.style.background = "#059669"));
    var s = document.getElementById("sipd-btn-clear");
    s &&
      ((s.disabled = !o),
      (s.style.opacity = o ? "1" : "0.5"),
      (s.style.cursor = o ? "pointer" : "not-allowed"),
      (s.style.background = "#ef4444"));
  }
  var se = "";
  function de() {
    K()
      ? ((function () {
          if (!document.getElementById("sipd-tog")) {
            var e = document.createElement("button");
            ((e.id = "sipd-tog"),
              (e.innerHTML = "&#x26A1;"),
              (e.title = "Panel SIPD Tools"),
              (e.style.cssText =
                "position:fixed;bottom:100px;right:40px;z-index:99998;background:#3b82f6;color:white;border:none;border-radius:50%;width:48px;height:48px;font-size:22px;cursor:pointer;box-shadow:0 4px 12px rgba(59,130,246,0.4);display:flex;align-items:center;justify-content:center;"),
              e.addEventListener("click", function () {
                var e = document.getElementById("sipd-panel");
                if (e) {
                  var t = "none" === e.style.display || "" === e.style.display;
                  e.style.display = t ? "flex" : "none";
                }
              }),
              document.body.appendChild(e));
          }
        })(),
        (function () {
          if (!document.getElementById("sipd-panel")) {
            var e =
                "dark" === document.documentElement.getAttribute("data-theme"),
              t = document.createElement("div");
            t.id = "sipd-panel";
            var n = e ? "#1e293b" : "#ffffff",
              i = e ? "#0f172a" : "#f8fafc",
              a = e ? "#0f172a" : "#f8fafc",
              o = e ? "#1e293b" : "#f1f5f9",
              r = e ? "#334155" : "#e2e8f0",
              s = e ? "#94a3b8" : "#64748b",
              d = e ? "#f8fafc" : "#0f172a",
              l = e ? "#e2e8f0" : "#334155",
              p = e ? "#1e3a5f" : "#eff6ff",
              c = e ? "#60a5fa" : "#2563eb",
              u = e ? "#2e1065" : "#eef2ff",
              g = e ? "#818cf8" : "#4f46e5",
              f = "#2563eb",
              m = "#1d4ed8",
              h = "#059669",
              x = e ? "#1e3a5f" : "#eff6ff",
              b = e
                ? "inset 0 0 0 1px rgba(96, 165, 250, 0.2)"
                : "inset 0 0 0 1px rgba(59, 130, 246, 0.1)";
            t.style.cssText =
              "position:fixed;bottom:10px;right:100px;left:auto;z-index:99999;display:none;flex-direction:column;background:" +
              n +
              ";border:1px solid " +
              r +
              ";border-radius:16px;padding:0px;box-shadow:0 10px 25px -5px rgba(0,0,0,0.1),0 8px 10px -6px rgba(0,0,0,0.1);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;width:360px;box-sizing:border-box;overflow:hidden;";
            var v =
                '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:' +
                i +
                ";border-bottom:1px solid " +
                r +
                ';box-sizing:border-box;"><div style="display:flex;align-items:center;gap:6px;"><span style="font-size:14px;background:' +
                x +
                ";width:22px;height:22px;display:flex;align-items:center;justify-content:center;border-radius:5px;box-shadow:" +
                b +
                ';">&#x26A1;</span><div style="display:flex;flex-direction:column;line-height:1.2;"><b style="font-size:12px;color:' +
                d +
                ';font-weight:800;letter-spacing:-0.01em;">SIPD Tools</b><span style="font-size:8px;color:' +
                s +
                ';font-weight:500;">build version ' +
                (localStorage.getItem("build") || "-") +
                '</span></div></div><div style="display:flex;align-items:center;gap:4px;"><button id="sipd-btn-settings" title="Pengaturan" style="display:none;background:none;border:none;cursor:pointer;font-size:14px;color:' +
                s +
                ';padding:3px;line-height:1;border-radius:5px;display:none;align-items:center;justify-content:center;transition:background 0.2s,color 0.2s;">&#x2699;</button><button id="sipd-close-pn" style="background:none;border:none;cursor:pointer;font-size:16px;color:' +
                s +
                ';padding:1px 5px;line-height:1;border-radius:5px;transition:background 0.2s,color 0.2s;">&times;</button></div></div>',
              y =
                '<div style="display:flex;flex-direction:column;gap:6px;padding:10px 14px;box-sizing:border-box;"><div style="display:flex;align-items:center;justify-content:space-between;background:' +
                a +
                ";border:1px solid " +
                o +
                ';border-radius:8px;padding:6px 10px;gap:10px;box-sizing:border-box;"><div style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;"><span style="font-size:9px;font-weight:700;color:' +
                c +
                ";background:" +
                p +
                ';padding:2px 5px;border-radius:4px;text-transform:uppercase;letter-spacing:0.03em;text-align:center;display:inline-block;">Awal</span><span id="sipd-lbl1" style="font-size:11px;font-weight:600;color:' +
                l +
                ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">-</span></div><button id="sipd-btn-scan-a" style="padding:5px 10px;background:' +
                f +
                ';color:white;border:none;border-radius:5px;font-weight:600;cursor:pointer;font-size:10px;line-height:1.4;box-shadow:0 1px 2px 0 rgba(0,0,0,0.05);transition:background 0.15s,transform 0.1s;white-space:nowrap;">Ambil Data</button></div><div style="display:flex;align-items:center;justify-content:space-between;background:' +
                a +
                ";border:1px solid " +
                o +
                ';border-radius:8px;padding:6px 10px;gap:10px;box-sizing:border-box;"><div style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;"><span style="font-size:9px;font-weight:700;color:' +
                g +
                ";background:" +
                u +
                ';padding:2px 5px;border-radius:4px;text-transform:uppercase;letter-spacing:0.03em;text-align:center;display:inline-block;">Akhir</span><span id="sipd-lbl2" style="font-size:11px;font-weight:600;color:' +
                l +
                ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">-</span></div><button id="sipd-btn-scan-b" style="padding:5px 10px;background:' +
                f +
                ';color:white;border:none;border-radius:5px;font-weight:600;cursor:pointer;font-size:10px;line-height:1.4;box-shadow:0 1px 2px 0 rgba(0,0,0,0.05);transition:background 0.15s,transform 0.1s;white-space:nowrap;">Ambil Data</button></div><button id="sipd-btn-cmp" disabled style="width:100%;padding:6px 12px;background:' +
                h +
                ';color:white;border:none;border-radius:5px;font-weight:600;cursor:not-allowed;font-size:11px;line-height:1.4;transition:background 0.15s,transform 0.1s;box-shadow:0 1px 2px 0 rgba(0,0,0,0.05);text-align:center;box-sizing:border-box;opacity:0.5;">Bandingkan Data</button><button id="sipd-btn-clear" disabled style="width:100%;padding:6px 12px;background:#ef4444;color:white;border:none;border-radius:5px;font-weight:600;cursor:not-allowed;font-size:11px;line-height:1.4;transition:background 0.15s,transform 0.1s;box-shadow:0 1px 2px 0 rgba(0,0,0,0.05);text-align:center;box-sizing:border-box;opacity:0.5;">Clear Data</button></div>';
            ((t.innerHTML = v + y), document.body.appendChild(t));
            var w = document.getElementById("sipd-btn-settings");
            (w.addEventListener("mouseenter", function () {
              ((this.style.background = e ? "#1e293b" : "#f1f5f9"),
                (this.style.color = e ? "#f1f5f9" : "#0f172a"));
            }),
              w.addEventListener("mouseleave", function () {
                ((this.style.background = "none"), (this.style.color = s));
              }));
            var k = document.getElementById("sipd-close-pn");
            (k.addEventListener("mouseenter", function () {
              ((this.style.background = "#fee2e2"),
                (this.style.color = "#ef4444"));
            }),
              k.addEventListener("mouseleave", function () {
                ((this.style.background = "none"), (this.style.color = s));
              }),
              T("sipd-btn-scan-a", m, f),
              T("sipd-btn-scan-b", m, f));
            var E = document.getElementById("sipd-btn-cmp");
            E &&
              (E.addEventListener("mouseenter", function () {
                this.disabled || (this.style.background = "#047857");
              }),
              E.addEventListener("mouseleave", function () {
                ((this.style.background = h),
                  (this.style.transform = "scale(1)"));
              }),
              E.addEventListener("mousedown", function () {
                this.disabled || (this.style.transform = "scale(0.98)");
              }),
              E.addEventListener("mouseup", function () {
                this.style.transform = "scale(1)";
              }));
            var S = document.getElementById("sipd-btn-clear");
            (S &&
              (S.addEventListener("mouseenter", function () {
                this.disabled || (this.style.background = "#dc2626");
              }),
              S.addEventListener("mouseleave", function () {
                ((this.style.background = "#ef4444"),
                  (this.style.transform = "scale(1)"));
              }),
              S.addEventListener("mousedown", function () {
                this.disabled || (this.style.transform = "scale(0.98)");
              }),
              S.addEventListener("mouseup", function () {
                this.style.transform = "scale(1)";
              })),
              document
                .getElementById("sipd-btn-scan-a")
                .addEventListener("click", function () {
                  Q("A");
                }),
              document
                .getElementById("sipd-btn-scan-b")
                .addEventListener("click", function () {
                  Q("B");
                }),
              document
                .getElementById("sipd-btn-cmp")
                .addEventListener("click", Z),
              document
                .getElementById("sipd-btn-clear")
                .addEventListener("click", ie),
              document
                .getElementById("sipd-close-pn")
                .addEventListener("click", function () {
                  document.getElementById("sipd-panel").style.display = "none";
                }),
              oe(),
              re());
          }
          function T(e, t, n) {
            var i = document.getElementById(e);
            i &&
              (i.addEventListener("mouseenter", function () {
                this.style.background = t;
              }),
              i.addEventListener("mouseleave", function () {
                ((this.style.background = n),
                  (this.style.transform = "scale(1)"));
              }),
              i.addEventListener("mousedown", function () {
                this.style.transform = "scale(0.96)";
              }),
              i.addEventListener("mouseup", function () {
                this.style.transform = "scale(1)";
              }));
          }
        })(),
        oe(),
        re())
      : (function () {
          var e = document.getElementById("sipd-tog");
          e && e.remove();
          var t = document.getElementById("sipd-panel");
          t && t.remove();
        })();
  }
  function le() {
    (de(),
      (se = window.location.pathname),
      setInterval(function () {
        window.location.pathname !== se &&
          ((se = window.location.pathname), de());
      }, 500),
      window.addEventListener("popstate", function () {
        ((se = window.location.pathname), setTimeout(de, 100));
      }),
      window.addEventListener("offline", function () {
        b &&
          ((b.offline = !0),
          (b.offlineDetected = !0),
          console.warn(
            "[SIPD] Offline terdeteksi — scan menunggu koneksi pulih",
          ),
          o && T());
      }),
      window.addEventListener("online", function () {
        b &&
          ((b.offline = !1),
          console.log("[SIPD] Koneksi kembali — scan dilanjutkan"));
      }),
      X(),
      setInterval(X, 3e4));
  }
  "loading" === document.readyState
    ? document.addEventListener("DOMContentLoaded", le)
    : le();
})();
