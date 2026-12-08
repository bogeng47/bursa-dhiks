#!/usr/bin/env python3
"""Generate per-stock detail pages saham/<KODE>.html from saham.html parts.

Reuses saham.html's CSS + chart/boot code verbatim (extracted by markers),
with: fixed selectedKode, filtered aktivitas + order book, single dividen row,
../ relative links, and ../data.js live fetch.
"""
import re, sys, pathlib

SITE = pathlib.Path(__file__).parent
src = (SITE / 'saham.html').read_text()

def grab(text, start, end):
    i = text.index(start)
    j = text.index(end, i)
    return text[i:j]

css = grab(src, '<style>', '</style>')[len('<style>'):]  # grab() eksklusif di end marker; JANGAN potong ekor lagi (pernah makan rule terakhir -> override .layout ikut termakan parser)
boot_src = grab(src, 'function boot(S){', '\n}\n</script>')

MENU_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>'

vars_helpers = grab(boot_src, '  var saham', '  /* Tape */')
tape = grab(boot_src, '  /* Tape */', '  /* Ticker list */')
builders = grab(boot_src, '  function buildChartSVG', '  function renderChart')

# --- Perbaikan chart (perintah Dhika 2026-12-05): skala sumbu pakai persentil 5-95
# biar satu spike lama ga bikin garis harga sekarang gepeng di bawah.
_old_line = """    var minP = Math.min.apply(null, prices), maxP = Math.max.apply(null, prices);"""
_new_line = """    var sortedP = prices.slice().sort(function(a,b){ return a - b; });
    var minP = sortedP[Math.floor(sortedP.length * 0.05)], maxP = sortedP[Math.max(0, Math.ceil(sortedP.length * 0.95) - 1)];"""
assert builders.count(_old_line) == 2  # buildChartSVG + sparklineSVG; patch yang pertama saja (chart utama)
builders = builders.replace(_old_line, _new_line, 1)
_old_c = """    var minP = Math.min.apply(null, candles.map(function(cd){ return cd.lo; }));
    var maxP = Math.max.apply(null, candles.map(function(cd){ return cd.hi; }));"""
_new_c = """    var allP = [];
    candles.forEach(function(cd){ allP.push(cd.lo, cd.hi); });
    allP.sort(function(a,b){ return a - b; });
    var minP = allP[Math.floor(allP.length * 0.05)], maxP = allP[Math.max(0, Math.ceil(allP.length * 0.95) - 1)];"""
assert builders.count(_old_c) == 1
builders = builders.replace(_old_c, _new_c)
render_chart = grab(boot_src, '  function renderChart', '  /* Aktivitas */')
toggles = grab(boot_src, '  /* Toggle jenis chart */', '  /* Dividen')

aktivitas_ob = '''  /* Aktivitas — khusus saham ini */
  var feedEl = document.getElementById('feed');
  var aktKode = aktivitas.filter(function(a){ return new RegExp('\\\\b' + selectedKode + '\\\\b').test(a.teks || ''); });
  document.getElementById('feedCount').textContent = aktKode.length ? aktKode.length + ' aktivitas' : '';
  if (!aktKode.length) {
    feedEl.innerHTML = '<div class="feed-empty">Belum ada aktivitas tercatat buat saham ini.</div>';
  } else {
    feedEl.innerHTML = aktKode.map(function(a){
      var badge = '';
      if (/\\bbeli\\b/i.test(a.teks)) badge = '<span class="badge beli">BELI</span>';
      else if (/\\bjual\\b/i.test(a.teks)) badge = '<span class="badge jual">JUAL</span>';
      return '<div class="feed-row"><span class="feed-time num">' + esc(relTime(a.t)) + '</span>' +
        '<span class="feed-teks">' + badge + esc(a.teks) + '</span></div>';
    }).join('');
  }

  /* Order book — khusus saham ini */
  var transaksi = (S.transaksi || []).filter(function(x){ return x.kode === selectedKode; });
  var obBody = document.getElementById('obBody');
  if (!transaksi.length) {
    document.getElementById('obEmpty').hidden = false;
  } else {
    obBody.innerHTML = transaksi.map(function(x){
      var beli = x.aksi === 'beli';
      return '<tr>' +
        '<td class="num" style="color:var(--muted)">' + esc(relTime(x.t)) + '</td>' +
        '<td>' + esc(x.siapa) + '</td>' +
        '<td><span class="badge ' + (beli ? 'beli' : 'jual') + '">' + (beli ? 'BELI' : 'JUAL') + '</span></td>' +
        '<td><b>' + esc(x.kode) + '</b></td>' +
        '<td class="r num">' + fmtNum(x.lembar, 2) + '</td>' +
        '<td class="r num">' + fmtPrice(x.harga) + '</td>' +
        '<td class="r num"><b>' + fmtPrice(x.total) + '</b></td></tr>';
    }).join('');
  }

'''

dividen_one = '''  /* Dividen — saham ini saja */
  document.getElementById('divList').innerHTML = saham.filter(function(x){ return x.kode === selectedKode; }).map(function(s){
    var ok = s.harga >= 1000;
    return '<div class="div-row">' +
      '<span class="div-main"><span class="div-kode">' + esc(s.kode) + '</span><span class="div-nama">' + esc(s.nama) + '</span></span>' +
      '<span class="div-harga num">' + fmtPrice(s.harga) + '</span>' +
      (ok
        ? '<span class="div-persen">Persen: ditentukan CEO</span><span class="div-status ok">BISA DIVIDEN</span>'
        : '<span class="div-persen">Persen: —</span><span class="div-status no">BELUM — DI BAWAH 1.000</span>') +
      '</div>';
  }).join('');

  btnGaris.className = chartMode === 'garis' ? 'active' : '';
  btnCandle.className = chartMode === 'candle' ? 'active' : '';
  Object.keys(tfBtns).forEach(function(k){ document.getElementById(k).className = tfBtns[k] === chartTF ? 'active' : ''; });
  renderChart();
'''

TEMPLATE = '''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="dark" />
<link rel="icon" href="data:," />
<title>{KODE} — Bursa Dhiks</title>
<style>{CSS}
  .layout{grid-template-columns:minmax(0,1fr)}
  .backrow{max-width:1180px;margin:0 auto;padding:14px 16px 0}
</style>
</head>
<body>

<header class="topbar">
  <div class="topbar-inner">
    <div class="brand">
      <div>
        <h1>BURSA DHIKS</h1>
        <div class="brand-sub">Detail saham {KODE} — harga per snapshot terakhir</div>
      </div>
    </div>
    <div class="top-meta">
      <div class="data-per">Data per <strong class="num" id="dataPer">—</strong> <span style="color:var(--muted)">WIB</span></div>
      <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-haspopup="true">{MENU_SVG}</button>
      <nav class="menu-panel" id="menuPanel" aria-label="Menu halaman">
        <a href="../saham" class="aktif">📈 Saham</a>
        <a href="../berita">🗞️ Berita</a>
        <a href="../properti">🏠 Properti</a>
        <a href="../crypto">🪙 Crypto</a>
        <a href="../trading.html">📊 Trading</a>
        <a href="../kota.html">🏙️ Kota 3D</a>
      </nav>
    </div>
  </div>
  <div class="tape" aria-label="Ringkasan harga saham">
    <div class="tape-inner" id="tape"></div>
  </div>
</header>

<div class="backrow"><a class="nav-prop" href="../saham">← Balik ke semua saham</a></div>

<div class="wrap">
  <div class="layout">
    <div class="stack">
      <section class="panel" id="chartPanel" aria-label="Chart saham">
        <div class="panel-body">
          <div class="chart-head">
            <div class="chart-title">
              <div class="chart-kode" id="cKode">—</div>
              <div class="chart-nama" id="cNama">—</div>
              <div class="chart-owner" id="cOwner">—</div>
            </div>
            <div class="big-price">
              <div class="val num" id="cPrice">—</div>
              <div class="chg num" id="cChg">—</div>
              <div class="vs" id="cVs">—</div>
            </div>
          </div>

          <div class="stats" id="cStats"></div>

          <div class="chart-tools">
            <span class="ct-lbl">JENIS CHART</span>
            <span class="seg" role="group" aria-label="Jenis chart">
              <button type="button" id="modeGaris" class="active">GARIS</button>
              <button type="button" id="modeCandle">CANDLE</button>
            </span>
          </div>

          <div class="chart-tools">
            <span class="ct-lbl">TIMEFRAME</span>
            <span class="seg" role="group" aria-label="Timeframe chart">
              <button type="button" id="tf1j">1 JAM</button>
              <button type="button" id="tf3j">3 JAM</button>
              <button type="button" id="tf1h">1 HARI</button>
              <button type="button" id="tf7h" class="active">7 HARI</button>
            </span>
          </div>

          <div class="chart-box" id="chartBox"></div>

          <div class="berita" id="beritaBox" hidden>
            <div class="blbl">BERITA TERAKHIR</div>
            <div class="btext" id="beritaText"></div>
          </div>
        </div>
      </section>

      <section class="panel" aria-label="Aktivitas saham ini">
        <div class="panel-head">
          <h2>AKTIVITAS {KODE}</h2>
          <span class="hint" id="feedCount"></span>
        </div>
        <div class="feed" id="feed"></div>
      </section>
    </div>
  </div>

  <section class="panel" aria-label="Order book transaksi saham ini" style="margin-top:16px">
    <div class="panel-head">
      <h2>ORDER BOOK {KODE}</h2>
      <span class="hint">Jual-beli saham ini terakhir</span>
    </div>
    <div class="panel-body">
      <div class="ob-wrap"><table class="ob">
        <thead><tr><th>WAKTU</th><th>PEMAIN</th><th></th><th>SAHAM</th><th class="r">LEMBAR</th><th class="r">HARGA</th><th class="r">TOTAL</th></tr></thead>
        <tbody id="obBody"></tbody>
      </table></div>
      <div class="feed-empty" id="obEmpty" hidden>Belum ada transaksi tercatat buat saham ini.</div>
    </div>
  </section>

  <section class="panel dividen" aria-label="Dividen">
    <div class="panel-head">
      <h2>DIVIDEN</h2>
      <span class="hint">Dibayar tiap Minggu</span>
    </div>
    <div class="panel-body">
      <p class="div-rules">Saham yang harganya <b>1.000</b> ke atas bisa bagi dividen tiap <b>Minggu</b>. Persen dividennya ditentukan <b>CEO</b> masing-masing perusahaan, dananya diambil dari <b>kas bot</b>, dan besar bayarannya juga mempertimbangkan kinerja perusahaan.</p>
      <div class="div-list" id="divList"></div>
    </div>
  </section>
</div>

<footer class="foot">
  <span>Ketik <code>.saham</code> di grup buat snapshot terbaru</span>
  <span><a class="nav-prop" href="../saham">← Semua saham</a></span>
</footer>

<script>
function boot(S){
  "use strict";
{vars_helpers}{tape}  var selectedKode = '{KODE}';

{builders}
{render_chart}
{aktivitas_ob}
{toggles}
{dividen_one}
}
</script>

<script>
(function(){
  var upd = 0;
  var lagi = false;
  function muat(){
    if (lagi) return;
    lagi = true;
    fetch('../data.js?t=' + Date.now(), { cache: 'no-store' })
      .then(function(r){ return r.text(); })
      .then(function(t){
        var j = t.replace(/^\\s*var SNAPSHOT\\s*=\\s*/, '').replace(/;\\s*$/, '');
        var S = JSON.parse(j);
        if (S && S.updated && S.updated !== upd) {
          upd = S.updated;
          window.SNAPSHOT = S;
          boot(S);
        }
      })
      .catch(function(){})
      .then(function(){ lagi = false; });
  }
  muat();
  setInterval(muat, 30000);
  window.addEventListener('pageshow', muat);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) muat(); });
})();
</script>
<script>
(function(){
  var btn = document.getElementById('menuBtn'), panel = document.getElementById('menuPanel');
  btn.addEventListener('click', function(e){ e.stopPropagation(); panel.classList.toggle('open'); });
  document.addEventListener('click', function(e){ if (!panel.contains(e.target)) panel.classList.remove('open'); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') panel.classList.remove('open'); });
})();
</script>
</body>
</html>
'''

def build(kode):
    html = TEMPLATE.replace('{KODE}', kode).replace('{CSS}', css)
    html = html.replace('{MENU_SVG}', MENU_SVG)
    html = html.replace('{vars_helpers}', vars_helpers)
    html = html.replace('{tape}', tape)
    html = html.replace('{builders}', builders)
    html = html.replace('{render_chart}', render_chart)
    html = html.replace('{aktivitas_ob}', aktivitas_ob)
    html = html.replace('{toggles}', toggles)
    html = html.replace('{dividen_one}', dividen_one)
    out = SITE / 'saham' / f'{kode}.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text(html)
    return out

if __name__ == '__main__':
    for kode in sys.argv[1:]:
        p = build(kode)
        print('built', p, p.stat().st_size)
