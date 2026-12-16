/* Panel Dagang Bursa Dhiks — beli/jual saham, kripto, properti langsung dari website.
   Eksekusi di bot Momoka lewat bridge /api/aksi (login .web), bot sumber kebenaran.
   Futures tetap di trading.html. */
(function () {
  "use strict";
  if (window.__dagangWeb) return; window.__dagangWeb = true;
  var TOKEN_KEY = "bursaDhiksWebToken";
  var state = { tab: "saham", mode: "beli", kode: "", me: null, sibuk: false, konfirmasi: null, pesan: "", pesanOk: null };
  try { var h = location.hash.match(/token=([A-Za-z0-9_-]+)/); if (h) { localStorage.setItem(TOKEN_KEY, h[1]); history.replaceState(null, "", location.pathname + location.search); } } catch (e) {}
  function token() { try { return localStorage.getItem(TOKEN_KEY); } catch (e) { return null; } }
  function base() { var S = window.SNAPSHOT; return (S && S.bridgeUrl) ? String(S.bridgeUrl).replace(/\/+$/, "") : null; }
  function fmt(n) { return Math.floor(Number(n) || 0).toLocaleString("id-ID"); }
  function fmtL(n) { n = Number(n) || 0; return n.toLocaleString("id-ID", { maximumFractionDigits: 4 }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function snap() { return window.SNAPSHOT || {}; }
  function asetList() {
    var S = snap();
    if (state.tab === "saham") return (S.saham || []).map(function (a) { return { kode: a.kode, nama: a.nama, harga: a.harga }; });
    if (state.tab === "kripto") return (S.kripto || []).map(function (a) { return { kode: a.kode, nama: a.nama + (a.jenis === "stable" ? " (stable)" : ""), harga: a.harga }; });
    return (S.properti || []).map(function (a) { return { kode: a.kode, nama: a.nama, harga: a.harga }; });
  }
  function punya(kode) {
    var p = state.me && state.me.portofolio; if (!p) return 0;
    if (state.tab === "saham") return (p.saham || {})[kode] || 0;
    if (state.tab === "kripto") return (p.kripto || {})[kode] || 0;
    return (p.properti || {})[kode] || 0;
  }
  function feeRate() {
    var t = (state.me && state.me.portofolio && state.me.portofolio.tier) || "";
    if (t.indexOf("Premium") === 0) return 0.01;
    if (t.indexOf("VIP") === 0) return 0.025;
    if (t.indexOf("Basic") === 0) return 0.04;
    return 0.05;
  }
  function api(path, opts) {
    var b = base(); if (!b || !token()) return Promise.reject(new Error("offline"));
    opts = opts || {};
    opts.headers = Object.assign({ "X-Pinggy-No-Screen": "1", "Authorization": "Bearer " + token(), "Content-Type": "application/json" }, opts.headers || {});
    return fetch(b + path, opts).then(function (r) {
      if (r.status === 401) { try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} state.me = null; }
      return r.json().catch(function () { return { ok: false, pesan: "Jembatan lagi error." }; });
    });
  }
  function refreshMe() {
    if (!token()) { render(); return Promise.resolve(); }
    return api("/api/me").then(function (j) { if (j && j.ok) state.me = j; render(); }).catch(function () { render(); });
  }

  var css = document.createElement("style");
  css.textContent = [
    "#dgFab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9998;background:#c9a84c;color:#111;border:1px solid #a8893a;border-radius:6px;padding:12px 18px;font:700 15px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45)}",
    "#dgWrap{position:fixed;inset:0;z-index:9999;display:none;background:rgba(0,0,0,.62)}",
    "#dgWrap.buka{display:block}",
    "#dgSheet{position:absolute;left:0;right:0;bottom:0;max-height:92dvh;overflow:auto;background:#12161c;color:#eaecef;border-top:2px solid #c9a84c;border-radius:10px 10px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));font:15px/1.45 system-ui,sans-serif}",
    "@media(min-width:760px){#dgSheet{left:auto;right:18px;bottom:18px;width:430px;border:1px solid #2a313b;border-top:2px solid #c9a84c;border-radius:10px;max-height:90dvh}}",
    "#dgSheet h2{margin:0;font-size:18px;letter-spacing:.04em}",
    "#dgSheet .sub{color:#848e9c;font-size:13px;margin:2px 0 12px}",
    "#dgSheet .row{display:flex;gap:8px;flex-wrap:wrap}",
    "#dgSheet button{font:inherit;cursor:pointer;border-radius:6px;border:1px solid #2a313b;background:#171c24;color:#eaecef;padding:9px 12px}",
    "#dgSheet button.aktif{background:#c9a84c;color:#111;border-color:#a8893a;font-weight:700}",
    "#dgSheet button.beli{background:#16c784;color:#08130d;border-color:#16c784;font-weight:800}",
    "#dgSheet button.jual{background:#ea3943;color:#fff;border-color:#ea3943;font-weight:800}",
    "#dgSheet button:disabled{opacity:.45;cursor:default}",
    "#dgSheet select,#dgSheet input{width:100%;box-sizing:border-box;background:#0b0e11;color:#eaecef;border:1px solid #2a313b;border-radius:6px;padding:11px;font:inherit;margin:6px 0}",
    "#dgSheet label{font-size:13px;color:#848e9c;display:block;margin-top:10px}",
    "#dgSheet .saldo{background:#171c24;border:1px solid #1e242c;border-radius:6px;padding:10px 12px;margin:10px 0;font-size:14px}",
    "#dgSheet .pesan{border-radius:6px;padding:10px 12px;margin:12px 0;white-space:pre-wrap;font-size:14px}",
    "#dgSheet .pesan.ok{background:#0d2b1d;border:1px solid #16c784}",
    "#dgSheet .pesan.err{background:#331216;border:1px solid #ea3943}",
    "#dgSheet .konf{background:#1d1a10;border:1px solid #c9a84c;border-radius:6px;padding:12px;margin:12px 0}",
    "#dgSheet .kecil{font-size:13px;color:#848e9c}",
    "#dgSheet .tutup{float:right;padding:4px 10px}",
    "#dgSheet a{color:#c9a84c}"
  ].join("\n");
  document.head.appendChild(css);

  var fab = document.createElement("button");
  fab.id = "dgFab"; fab.type = "button"; fab.textContent = "Dagang";
  var wrap = document.createElement("div");
  wrap.id = "dgWrap";
  wrap.innerHTML = '<div id="dgSheet" role="dialog" aria-label="Panel dagang"></div>';
  document.body.appendChild(fab);
  document.body.appendChild(wrap);
  var sheet = wrap.firstChild;
  fab.addEventListener("click", function () { wrap.classList.add("buka"); state.konfirmasi = null; refreshMe(); });
  wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.classList.remove("buka"); });

  function modes() {
    if (state.tab === "properti") return [["beli", "Beli"], ["jual", "Jual ke pasar"], ["listing", "Pasang listing"], ["pasar", "Listing pemain"]];
    return [["beli", "Beli"], ["jual", "Jual"]];
  }
  function render() {
    if (!wrap.classList.contains("buka")) return;
    var list = asetList();
    if (!list.some(function (a) { return a.kode === state.kode; })) state.kode = list.length ? list[0].kode : "";
    var aset = list.filter(function (a) { return a.kode === state.kode; })[0];
    var me = state.me, pf = me && me.portofolio;
    var html = '<button class="tutup" data-act="tutup" type="button">×</button><h2>DAGANG DI WEBSITE</h2><div class="sub">Beli/jual saham, kripto &amp; properti langsung di sini — saldo &amp; portofolio asli dari bot. Futures di <a href="' + (location.pathname.indexOf("/saham/") >= 0 ? "../trading.html" : "trading.html") + '">halaman Trading</a>.</div>';
    if (!token() || !me) {
      html += '<div class="saldo">Login dulu: ketik <b>.web</b> di WhatsApp bot, buka link dari DM-nya, terus balik ke sini. Link-nya jangan dishare ke siapa pun.</div>';
      if (state.pesan) html += '<div class="pesan err">' + esc(state.pesan) + "</div>";
      sheet.innerHTML = html; bind(); return;
    }
    html += '<div class="saldo"><b>' + esc(me.nama || "Warga") + "</b> • Saldo <b>Rp " + fmt(me.saldo) + "</b>" + (pf && pf.tier ? " • " + esc(pf.tier) : "") + (pf && pf.pasarTutup ? '<br><span class="kecil">🔴 Pasar saham tutup Sabtu–Minggu, kripto tetap buka.</span>' : "") + "</div>";
    html += '<div class="row">' + [["saham", "Saham"], ["kripto", "Kripto"], ["properti", "Properti"]].map(function (t) {
      return '<button type="button" data-tab="' + t[0] + '" class="' + (state.tab === t[0] ? "aktif" : "") + '">' + t[1] + "</button>";
    }).join("") + "</div>";
    html += '<div class="row" style="margin-top:8px">' + modes().map(function (m) {
      return '<button type="button" data-mode="' + m[0] + '" class="' + (state.mode === m[0] ? "aktif" : "") + '">' + m[1] + "</button>";
    }).join("") + "</div>";

    if (state.mode === "pasar" && state.tab === "properti") {
      var lst = me.listing || [];
      html += '<label>Listing properti pemain lain</label>';
      if (!lst.length) html += '<div class="saldo">Pasar listing lagi kosong.</div>';
      lst.forEach(function (l) {
        var mine = (me.listingSaya || []).indexOf(l.id) >= 0;
        html += '<div class="saldo"><b>' + esc(l.kode) + "</b> • ID " + esc(l.id) + " • Rp " + fmt(l.harga) + ' <span class="kecil">(pasar Rp ' + fmt(l.hargaPasar) + ", penjual " + esc(l.penjual) + ")</span><br>" +
          (mine ? '<button type="button" data-batal-listing="' + esc(l.id) + '">Batalin listing saya</button>'
                : '<button type="button" class="beli" data-beli-listing="' + esc(l.id) + '" data-harga="' + l.harga + '" data-kode="' + esc(l.kode) + '">Beli listing ini</button>') + "</div>";
      });
    } else {
      html += '<label>Aset</label><select id="dgKode">' + list.map(function (a) {
        return '<option value="' + esc(a.kode) + '"' + (a.kode === state.kode ? " selected" : "") + ">" + esc(a.kode) + " — " + esc(a.nama) + " • Rp " + fmt(a.harga) + "</option>";
      }).join("") + "</select>";
      if (aset) {
        var pny = punya(aset.kode);
        html += '<div class="kecil">Harga sekarang Rp ' + fmt(aset.harga) + " • Punya lu: <b>" + fmtL(pny) + "</b>" + (state.tab === "properti" ? " unit" : state.tab === "saham" ? " lembar" : " token") + " (≈ Rp " + fmt(pny * aset.harga) + ")</div>";
      }
      if (state.mode === "beli") {
        if (state.tab === "properti") {
          var pajak = Math.ceil((aset ? aset.harga : 0) * 0.05);
          html += '<div class="saldo">Beli 1 unit: Rp ' + fmt(aset ? aset.harga : 0) + " + pajak beli 5% Rp " + fmt(pajak) + " = <b>Rp " + fmt((aset ? aset.harga : 0) + pajak) + "</b>" + (aset && aset.kode !== "TANAH" ? '<br><span class="kecil">Wajib punya tanah kosong. Tanah lu: ' + fmtL(punya("TANAH")) + "</span>" : "") + "</div>";
        } else {
          html += '<label>Nominal beli (Rp, minimal 1.000, fee tier ' + Math.round(feeRate() * 1000) / 10 + '%)</label><input id="dgNominal" inputmode="numeric" placeholder="50000">';
          html += '<div class="row">' + [25, 50, 75, 100].map(function (p) { return '<button type="button" data-pct="' + p + '">' + p + "% saldo</button>"; }).join("") + "</div>";
        }
      } else if (state.mode === "jual") {
        if (state.tab === "properti") {
          html += '<label>Jumlah unit dijual ke pasar</label><input id="dgQty" inputmode="numeric" value="1">';
        } else {
          html += '<label>Jumlah ' + (state.tab === "saham" ? "lembar" : "token") + ' dijual (fee tier ' + Math.round(feeRate() * 1000) / 10 + '%)</label><input id="dgLembar" inputmode="decimal" placeholder="10">';
          html += '<div class="row"><button type="button" data-semua="1">Jual semua (' + fmtL(punya(state.kode)) + ")</button></div>";
        }
      } else if (state.mode === "listing") {
        html += '<label>Harga pasang listing (Rp, bebas)</label><input id="dgHarga" inputmode="numeric" placeholder="' + fmt(aset ? aset.harga : 0) + '">';
        html += '<div class="kecil">Unit ditahan bot sampai kejual/dibatalin. Ga laku 24 jam turun 2%/hari, mentok 70% harga awal. Kejual = duit masuk full.</div>';
      }
      if (state.tab === "saham" && pf && (pf.antreBeli || []).length) {
        html += '<div class="saldo">⏳ Antrean beli lu: ' + pf.antreBeli.map(function (a) {
          return esc(a.kode) + " Rp " + fmt(a.uang) + ' <button type="button" data-batal-antre="' + esc(a.kode) + '">Batalin</button>';
        }).join("<br>") + "</div>";
      }
      var labelBtn = state.mode === "beli" ? "Beli " + state.kode : state.mode === "jual" ? "Jual " + state.kode : "Pasang listing " + state.kode;
      html += '<div style="margin-top:14px"><button type="button" id="dgGo" class="' + (state.mode === "jual" ? "jual" : "beli") + '" style="width:100%;padding:13px" ' + (state.sibuk ? "disabled" : "") + ">" + esc(labelBtn) + "</button></div>";
    }
    if (state.konfirmasi) {
      html += '<div class="konf"><b>Konfirmasi dulu</b><br>' + esc(state.konfirmasi.teks) + '<div class="row" style="margin-top:10px"><button type="button" id="dgYa" class="beli" ' + (state.sibuk ? "disabled" : "") + '>Ya, eksekusi</button><button type="button" id="dgTidak">Batal</button></div></div>';
    }
    if (state.pesan) html += '<div class="pesan ' + (state.pesanOk ? "ok" : "err") + '">' + esc(state.pesan) + "</div>";
    sheet.innerHTML = html;
    bind();
  }
  function num(id) { var el = document.getElementById(id); return el ? Number(String(el.value).replace(/\./g, "").replace(",", ".")) || 0 : 0; }
  function mintaKonfirmasi(payload, teks) { payload.clientId = "dg" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); state.konfirmasi = { payload: payload, teks: teks }; state.pesan = ""; render(); }
  function eksekusi() {
    if (!state.konfirmasi || state.sibuk) return;
    state.sibuk = true; render();
    var payload = state.konfirmasi.payload;
    api("/api/aksi", { method: "POST", body: JSON.stringify(payload) }).then(function (j) {
      if (!j || !j.ok || !j.aksiId) throw new Error((j && j.pesan) || "Gagal kirim ke bot.");
      var tries = 0;
      (function poll() {
        api("/api/aksi/" + j.aksiId).then(function (r) {
          if (r && (r.status === "done" || r.status === "gagal")) {
            state.sibuk = false; state.konfirmasi = null;
            state.pesanOk = r.status === "done"; state.pesan = r.pesan || (r.status === "done" ? "Beres." : "Gagal.");
            refreshMe();
          } else if (++tries > 40) {
            state.sibuk = false; state.konfirmasi = null; state.pesanOk = false;
            state.pesan = "Bot belum jawab — cek saldo/portofolio dulu sebelum coba lagi, jangan dobel klik.";
            refreshMe();
          } else setTimeout(poll, 500);
        }).catch(function () { if (++tries > 40) { state.sibuk = false; render(); } else setTimeout(poll, 700); });
      })();
    }).catch(function (e) {
      state.sibuk = false; state.konfirmasi = null; state.pesanOk = false;
      state.pesan = "Jembatan offline / login kedaluwarsa: " + e.message + " Ketik .web di bot buat login ulang.";
      render();
    });
  }
  function bind() {
    sheet.querySelectorAll("[data-act=tutup]").forEach(function (b) { b.onclick = function () { wrap.classList.remove("buka"); }; });
    sheet.querySelectorAll("[data-tab]").forEach(function (b) { b.onclick = function () { state.tab = b.dataset.tab; state.mode = "beli"; state.konfirmasi = null; render(); }; });
    sheet.querySelectorAll("[data-mode]").forEach(function (b) { b.onclick = function () { state.mode = b.dataset.mode; state.konfirmasi = null; render(); }; });
    var sel = document.getElementById("dgKode");
    if (sel) sel.onchange = function () { state.kode = sel.value; state.konfirmasi = null; render(); };
    sheet.querySelectorAll("[data-pct]").forEach(function (b) { b.onclick = function () {
      var el = document.getElementById("dgNominal"); if (el && state.me) el.value = Math.floor(state.me.saldo * Number(b.dataset.pct) / 100);
    }; });
    sheet.querySelectorAll("[data-semua]").forEach(function (b) { b.onclick = function () {
      var el = document.getElementById("dgLembar"); if (el) el.value = punya(state.kode);
    }; });
    sheet.querySelectorAll("[data-batal-antre]").forEach(function (b) { b.onclick = function () {
      mintaKonfirmasi({ aksi: "saham_batal", kode: b.dataset.batalAntre }, "Batalin antrean beli " + b.dataset.batalAntre + "? Duit yang ditahan balik full.");
    }; });
    sheet.querySelectorAll("[data-beli-listing]").forEach(function (b) { b.onclick = function () {
      mintaKonfirmasi({ aksi: "beli_listing", listingId: b.dataset.beliListing }, "Beli listing " + b.dataset.kode + " (ID " + b.dataset.beliListing + ") seharga Rp " + fmt(b.dataset.harga) + "? Duit full ke penjual, tanpa potongan.");
    }; });
    sheet.querySelectorAll("[data-batal-listing]").forEach(function (b) { b.onclick = function () {
      mintaKonfirmasi({ aksi: "properti_batal_listing", listingId: b.dataset.batalListing }, "Batalin listing " + b.dataset.batalListing + "? Unitnya balik ke properti lu.");
    }; });
    var go = document.getElementById("dgGo");
    if (go) go.onclick = function () {
      if (state.sibuk) return;
      var kode = state.kode, aset = asetList().filter(function (a) { return a.kode === kode; })[0];
      if (!kode || !aset) return;
      if (state.mode === "beli") {
        if (state.tab === "properti") {
          var pajak = Math.ceil(aset.harga * 0.05);
          mintaKonfirmasi({ aksi: "properti_beli", kode: kode }, "Beli 1 " + aset.nama + " (" + kode + ") Rp " + fmt(aset.harga) + " + pajak 5% Rp " + fmt(pajak) + " = Rp " + fmt(aset.harga + pajak) + "?");
        } else {
          var nominal = Math.floor(num("dgNominal"));
          if (nominal < 1000) { state.pesanOk = false; state.pesan = "Minimal beli Rp 1.000."; render(); return; }
          var fee = Math.floor(nominal * feeRate());
          mintaKonfirmasi({ aksi: state.tab === "saham" ? "saham_beli" : "kripto_beli", kode: kode, nominal: nominal },
            "Beli " + kode + " Rp " + fmt(nominal) + " (fee ±Rp " + fmt(fee) + ", dapet ±" + fmtL((nominal - fee) / aset.harga) + " " + (state.tab === "saham" ? "lembar" : "token") + " di harga sekarang)? Harga bisa gerak dikit pas eksekusi.");
        }
      } else if (state.mode === "jual") {
        if (state.tab === "properti") {
          var qty = Math.max(1, Math.floor(num("dgQty") || 1));
          mintaKonfirmasi({ aksi: "properti_jual", kode: kode, qty: qty }, "Jual " + qty + " " + aset.nama + " ke pasar Rp " + fmt(aset.harga * qty) + "?");
        } else {
          var lembar = num("dgLembar");
          if (!(lembar > 0)) { state.pesanOk = false; state.pesan = "Isi jumlah yang dijual dulu."; render(); return; }
          mintaKonfirmasi({ aksi: state.tab === "saham" ? "saham_jual" : "kripto_jual", kode: kode, lembar: lembar },
            "Jual " + fmtL(lembar) + " " + kode + " (≈ Rp " + fmt(lembar * aset.harga) + " sebelum fee " + Math.round(feeRate() * 1000) / 10 + "%)?");
        }
      } else if (state.mode === "listing") {
        var harga = Math.floor(num("dgHarga"));
        if (harga < 1000) { state.pesanOk = false; state.pesan = "Harga listing minimal Rp 1.000."; render(); return; }
        mintaKonfirmasi({ aksi: "properti_listing", kode: kode, harga: harga }, "Pasang listing 1 " + aset.nama + " seharga Rp " + fmt(harga) + " (pasar Rp " + fmt(aset.harga) + ")?");
      }
    };
    var ya = document.getElementById("dgYa"); if (ya) ya.onclick = eksekusi;
    var tidak = document.getElementById("dgTidak"); if (tidak) tidak.onclick = function () { state.konfirmasi = null; render(); };
  }
  // halaman detail saham: preselect emiten dari URL
  var mDetail = location.pathname.match(/\/saham\/([A-Za-z0-9]+)\.html/);
  if (mDetail) { state.tab = "saham"; state.kode = mDetail[1].toUpperCase(); }
  if (/crypto\.html/.test(location.pathname)) state.tab = "kripto";
  if (/properti\.html/.test(location.pathname)) state.tab = "properti";
})();
