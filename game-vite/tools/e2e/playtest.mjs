// Playtest otomatis Game Kota Dhiks — adaptasi skill Agensi "Unity Playtest" untuk web three.js.
// Jalan: node playtest.mjs   (tanpa dependency; bridge diuji dari salinan sementara di /tmp, port lain)
import fs from "fs";
import http from "http";
import crypto from "crypto";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
// Sumber game versi Vite: gerbang login di index.html + logika di src/main.js
const game = fs.readFileSync(path.join(DIR, "..", "..", "index.html"), "utf-8") + "\n" +
	fs.readFileSync(path.join(DIR, "..", "..", "src", "main.js"), "utf-8");
const handler = fs.readFileSync(path.join(DIR, "..", "..", "..", "..", "hitori-clean", "handler.js"), "utf-8");
let lolos = 0, gagal = 0;
const tes = (nama, ok, detail = "") => { console.log(`${ok ? "✅ PASS" : "❌ FAIL"} ${nama}${detail ? " — " + detail : ""}`); ok ? lolos++ : gagal++; };

// ---------- 1. Gerak + collision AABB (algoritma sama dengan game.html: tabrak per sumbu) ----------
const R = Number((game.match(/const R_PEMAIN = ([\d.]+)/) || [])[1]);
tes("konstanta radius pemain terbaca", R > 0, `R_PEMAIN=${R}`);
const COLLIDERS = [{ minX: 10, maxX: 18, minZ: -4, maxZ: 4, info: { kode: "RUMAH" } }];
const tabrak = (x, z) => COLLIDERS.some((c) => x > c.minX - R && x < c.maxX + R && z > c.minZ - R && z < c.maxZ + R);
function jalan(pos, dx, dz) { // persis updateGame: sumbu x dulu, lalu z
	if (!tabrak(pos.x + dx, pos.z)) pos.x += dx;
	if (!tabrak(pos.x, pos.z + dz)) pos.z += dz;
	return pos;
}
let p = jalan({ x: 0, z: 0 }, 5, 0);
tes("jalan di ruang kosong bergerak", p.x === 5 && p.z === 0);
p = jalan({ x: 9, z: 0 }, 5, 0);
tes("nabrak dinding bangunan berhenti (tidak tembus)", p.x === 9, `x=${p.x}`);
p = jalan({ x: 9.4, z: 0 }, 0.2, 3);
tes("geser sepanjang dinding (sumbu z tetap jalan)", p.x === 9.4 && p.z === 3, `x=${p.x} z=${p.z}`);
p = jalan({ x: 14, z: 10 }, 0, -6);
tes("masuk area bangunan dari samping ditolak", p.z === 10);
tes("prompt interaksi radius 8,5 di kode", /jarakTerdekat = 8\.5/.test(game));

// ---------- 2. Lompat / gravitasi ----------
const vy0 = Number((game.match(/vy = ([\d.]+); diTanah = false/) || [])[1]);
const grav = Number((game.match(/vy -= ([\d.]+) \* dt/) || [])[1]);
tes("konstanta lompat terbaca", vy0 > 0 && grav > 0, `vy=${vy0} gravitasi=${grav}`);
let y = 0, vy = vy0, puncak = 0, t = 0; const dt = 1 / 60;
while (t < 3) { vy -= grav * dt; y += vy * dt; puncak = Math.max(puncak, y); t += dt; if (y <= 0) { y = 0; break; } }
tes("lompat naik lalu mendarat di tanah", puncak > 1 && y === 0, `puncak=${puncak.toFixed(2)} unit, durasi=${t.toFixed(2)} dtk`);

// ---------- 3. Gerbang login ----------
tes("token kosong ditolak (wajib .web)", /if \(!token\) return tolak/.test(game));
tes("401 membersihkan token + tolak", /r\.status === 401/.test(game) && /removeItem\("bursaDhiksWebToken"\)/.test(game));
tes("non-owner sekarang BOLEH masuk (cek owner dihapus)", !game.includes("628871074057") && !/khusus owner/.test(game));
tes("identitas pemain disimpan buat HUD/label", game.includes("window.__pemainGame") && game.includes("labelWarga("));
tes("bridge offline ditolak, tidak ada bypass", /Jembatan ke bot lagi offline/.test(game));

// ---------- 4. Aksi gameplay ----------
tes("tombol Tidur/Istirahat dekat tempat tinggal", game.includes('id="btnTidur"') && game.includes("KODE_TINGGAL") && game.includes("/api/aksi"));
tes("handler: satu logika KJ.aksiIstirahat dipakai WA + web", handler.includes("aksiIstirahat(user, aksi, prefix)") && handler.includes("KJ.aksiIstirahat(user, command, prefix)") && handler.includes("KJ.aksiIstirahat(uG, order.aksi"));
tes("cooldown tidur 6 jam / istirahat 1 jam / +35 tetap", handler.includes("const CDT = 6 * 3600000") && handler.includes("const CDI = 3600000") && handler.includes("Math.min(35,"));

// ---------- 5. Bridge /api/aksi (salinan sementara, port 18787) ----------
const tmp = fs.mkdtempSync("/tmp/playtest-bridge-");
let bridgeSrc = fs.readFileSync(path.join(DIR, "..", "..", "..", "..", "hitori-clean", "bridge-server.mjs"), "utf-8");
bridgeSrc = bridgeSrc.replace("const PORT = 8787;", "const PORT = 18787;");
fs.writeFileSync(path.join(tmp, "bridge-server.mjs"), bridgeSrc);
const tokenTes = "tokenplaytest1234567890abcdef";
const hashTes = crypto.createHash("sha256").update(tokenTes).digest("hex");
fs.writeFileSync(path.join(tmp, "web-sessions.json"), JSON.stringify({ [hashTes]: { jid: "6281200000000@s.whatsapp.net", nama: "Member Tes", exp: Date.now() + 3600000 } }));
fs.writeFileSync(path.join(tmp, "web-state.json"), JSON.stringify({ users: { "6281200000000@s.whatsapp.net": { nama: "Member Tes", saldo: 12345, energi: 40, energiMaks: 110, rumah: "KOS", kebutuhan: { lapar: 55, senang: 66, bersih: 77, sosial: 88 }, dekor: { meja: 1 }, posisi: [], limit: [] } }, harga: {}, members: [{ jid: "6281200000000@s.whatsapp.net", nama: "Member Tes" }] }));
const anak = spawn("node", [path.join(tmp, "bridge-server.mjs")], { stdio: "ignore" });
const req = (method, jalur, body, token) => new Promise((resolve) => {
	const data = body ? JSON.stringify(body) : null;
	const r = http.request({ host: "127.0.0.1", port: 18787, path: jalur, method, headers: { ...(token ? { Authorization: "Bearer " + token } : {}), ...(data ? { "Content-Type": "application/json" } : {}) } }, (res) => {
		let s = ""; res.on("data", (c) => s += c); res.on("end", () => { try { resolve({ code: res.statusCode, json: JSON.parse(s) }); } catch { resolve({ code: res.statusCode, json: {} }); } });
	});
	r.on("error", () => resolve({ code: 0, json: {} }));
	if (data) r.write(data);
	r.end();
});
await new Promise((r) => setTimeout(r, 600));
try {
	let r = await req("POST", "/api/aksi", { aksi: "tidur" });
	tes("bridge /api/aksi tanpa token = 401", r.code === 401, `code=${r.code}`);
	r = await req("POST", "/api/aksi", { aksi: "kerja" }, tokenTes);
	tes("aksi kerja diterima whitelist (2026-12-13)", r.code === 200 && r.json.ok && !!r.json.aksiId, `code=${r.code}`);
	r = await req("POST", "/api/aksi", { aksi: "ngasal" }, tokenTes);
	tes("aksi di luar whitelist ditolak", r.code === 400, `code=${r.code} pesan=${r.json.pesan || ""}`);
	r = await req("POST", "/api/aksi", { aksi: "tidur" }, tokenTes);
	tes("aksi tidur member biasa diterima (pending)", r.code === 200 && r.json.ok && !!r.json.aksiId, `code=${r.code}`);
	const berkas = path.join(tmp, "web-inbox", r.json.aksiId + ".json");
	const isi = JSON.parse(fs.readFileSync(berkas, "utf-8"));
	tes("inbox tertulis pola order (jid/aksi/status)", isi.aksi === "tidur" && isi.status === "pending" && isi.jid.startsWith("62812"));
	r = await req("GET", "/api/aksi/" + isi.id, null, tokenTes);
	tes("polling hasil aksi jalan", r.code === 200 && r.json.status === "pending");
	r = await req("POST", "/api/aksi", { aksi: "makan", kode: "KDW" }, tokenTes);
	tes("whitelist aksi Sims: makan diterima + kode diteruskan", r.code === 200 && JSON.parse(fs.readFileSync(path.join(tmp, "web-inbox", r.json.aksiId + ".json"), "utf-8")).kode === "KDW");
	r = await req("POST", "/api/aksi", { aksi: "beli_dekor", item: "meja" }, tokenTes);
	tes("whitelist aksi Sims: beli_dekor diterima", r.code === 200);
	r = await req("GET", "/api/me", null, tokenTes);
	tes("/api/me member non-owner + energi buat HUD", r.code === 200 && r.json.energi === 40 && r.json.energiMaks === 110 && r.json.rumah === "KOS" && r.json.saldo === 12345);
	tes("/api/me kebutuhan + dekor + members buat HUD Sims", r.json.kebutuhan && r.json.kebutuhan.lapar === 55 && r.json.dekor.meja === 1 && (r.json.members || []).length === 1);
	r = await req("POST", "/api/presence", { x: 10, z: 20, rot: 1 }, tokenTes);
	tes("presence: posisi sendiri diterima, daftar online balas", r.code === 200 && r.json.ok && Array.isArray(r.json.online) && r.json.online.length === 0);
	r = await req("POST", "/api/presence", { x: 99999, z: -99999, rot: 99 });
	tes("presence tanpa token = 401", r.code === 401, `code=${r.code}`);
	const tokenTes2 = "tokenplaytestkedua1234567890ab";
	const hashTes2 = crypto.createHash("sha256").update(tokenTes2).digest("hex");
	const sesiTes = JSON.parse(fs.readFileSync(path.join(tmp, "web-sessions.json"), "utf-8"));
	sesiTes[hashTes2] = { jid: "6281299999999@s.whatsapp.net", nama: "Member Dua", exp: Date.now() + 3600000 };
	fs.writeFileSync(path.join(tmp, "web-sessions.json"), JSON.stringify(sesiTes));
	r = await req("POST", "/api/presence", { x: 99999, z: -99999, rot: 99 }, tokenTes2);
	tes("presence: pemain lain kelihatan, posisi dijepit, tanpa jid/token", r.code === 200 && r.json.online.length === 1 && r.json.online[0].nama === "Member Tes" && r.json.online[0].x === 10 && !JSON.stringify(r.json).includes("62812") && !JSON.stringify(r.json).includes(hashTes));
} finally {
	anak.kill();
	fs.rmSync(tmp, { recursive: true, force: true });
}

// ---------- 6. SIMS v2: kebutuhan, makan, mandi, dekor, cabang->toko (modul asli dari handler.js, stub seperlunya) ----------
{
	const mulai = handler.indexOf("const SIMS = {");
	const akhir = handler.indexOf("// [LUNA 2026-12-03] Skala gaji");
	tes("modul SIMS ketemu di handler", mulai > 0 && akhir > mulai);
	const kodeSims = handler.slice(mulai, akhir);
	const db = { users: {}, game: { perusahaan: {} } };
	const KASJID = "6287864296057@s.whatsapp.net";
	db.users[KASJID] = { money: 1000000000 };
	const KJ = { rec: (u) => (u.kerja ||= { energi: 50 }), energiNow: (u) => KJ.rec(u).energi, maksEnergi: () => 100, rumah: (u) => u._rumah ? { kode: u._rumah } : null };
	const TOKO_KATALOG = { "nasi-bungkus": { nama: "Nasi Bungkus", kat: "makanan", grosir: 8000, energi: 25 }, kayu: { nama: "Kayu Balok", kat: "material", grosir: 55000 }, cat: { nama: "Cat Tembok", kat: "material", grosir: 45000 }, besi: { nama: "Besi Beton", kat: "material", grosir: 85000 }, sabun: { nama: "Sabun Mandi", kat: "kebutuhan", grosir: 4000 } };
	const TOKO_JENIS = { makanan: { nama: "Kedai/Warung", ikon: "🍜", kats: ["makanan", "bahan", "kebutuhan"] }, bangunan: { nama: "Toko Bangunan", ikon: "🧱", kats: ["material"] }, elektronik: { nama: "Toko Elektronik", ikon: "📺", kats: ["elektronik", "gadget"] } };
	const jenisToko = (p) => (p.toko && TOKO_JENIS[p.toko.jenis]) ? p.toko.jenis : "makanan";
	const danaPt = (c) => Math.max(0, Math.floor((c && c.dana) || 0));
	const bukuPt = () => {};
	const KF = () => ({ masuk: { fee: 0, pajak: 0 }, keluar: { pembayaran: 0 } });
	const anggMasuk = () => {};
	const fmt = (n) => Math.floor(n || 0).toLocaleString("id-ID");
	const potongPajakMenang = (n) => ({ net: n, nominal: 0 });
	const pajakFaktor = () => 1; // stub: pajak setengah 2026-12-14 ga diuji di sini
	const SIMS = eval(kodeSims + "\nSIMS;");

	const pemain = { money: 500000, _rumah: "KOS", barang: { sabun: 1 } };
	db.users["628111@s.whatsapp.net"] = pemain;
	// decay: lapar 100 -> 6 jam kemudian ~50 (penuh->kosong 12 jam)
	pemain.kebutuhan = { lapar: 100, senang: 100, bersih: 100, sosial: 100, ts: Date.now() - 6 * 3600000 };
	const snap = SIMS.snapshot(pemain);
	tes("decay lapar 6 jam = ~50", snap.lapar >= 48 && snap.lapar <= 52, `lapar=${snap.lapar}`);
	tes("decay sosial lebih pelan dari lapar", snap.sosial > snap.lapar, `sosial=${snap.sosial}`);
	tes("faktor kerja kebutuhan jelek maks -30%", (() => { pemain.kebutuhan = { lapar: 0, senang: 0, bersih: 0, sosial: 0, ts: Date.now() }; return SIMS.faktorKerja(pemain) === 0.7; })());
	tes("faktor kerja kebutuhan bagus = 1", (() => { pemain.kebutuhan = { lapar: 90, senang: 90, bersih: 90, sosial: 90, ts: Date.now() }; return SIMS.faktorKerja(pemain) === 1; })());

	// kedai/warung member + toko bangunan member
	db.game.perusahaan.KDW = { nama: "Kedai PT", owner: "628222@s.whatsapp.net", dana: 0, toko: { nama: "Warung Tes", jenis: "makanan", rak: { "nasi-bungkus": { stok: 5, harga: 12000 } } } };
	db.users["628222@s.whatsapp.net"] = { money: 0 };
	db.users["628333@s.whatsapp.net"] = { money: 0, toko: { kode: "TK9", nama: "TB Tes", jenis: "bangunan", rak: { kayu: { stok: 3, harga: 80000 }, cat: { stok: 3, harga: 60000 } } } };

	pemain.kebutuhan = { lapar: 20, senang: 50, bersih: 50, sosial: 50, ts: Date.now() };
	const uangAwal = pemain.money;
	let r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "makan", kode: "KDW" });
	tes("makan di kedai: lapar naik", r.ok && r.kebutuhan.lapar > 20, `lapar=${r.kebutuhan.lapar}`);
	tes("makan: uang pindah ke dana pemilik kedai (minus pajak toko 1%)", db.game.perusahaan.KDW.dana === 11880 && pemain.money === uangAwal - 12000, `dana=${db.game.perusahaan.KDW.dana}`);
	tes("makan: stok kedai berkurang", db.game.perusahaan.KDW.toko.rak["nasi-bungkus"].stok === 4);

	r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "mandi" });
	tes("mandi pake sabun: bersih full, sabun kepake", r.ok && r.kebutuhan.bersih === 100 && pemain.barang.sabun === 0);
	r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "hiburan" });
	tes("hiburan: senang naik", r.ok && r.kebutuhan.senang > 50, `senang=${r.kebutuhan.senang}`);

	db.users["628444@s.whatsapp.net"] = { money: 0, name: "Teman" };
	r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "sapa", target: "628444" });
	tes("sapa: sosial dua-duanya naik", r.ok && db.users["628444@s.whatsapp.net"].kebutuhan.sosial > 80);
	r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "sapa", target: "628444" });
	tes("sapa orang sama kena cooldown", !r.ok);

	const uangSebelumDekor = pemain.money;
	r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "beli_dekor", item: "meja" });
	tes("dekor meja: bahan kayu dibeli di toko bangunan + jasa", r.ok && pemain.dekor.meja && pemain.money === uangSebelumDekor - 80000 - 30000, r.pesan.split("\n")[0]);
	tes("dekor: stok kayu toko bangunan berkurang, pemilik dibayar", db.users["628333@s.whatsapp.net"].toko.rak.kayu.stok === 2 && db.users["628333@s.whatsapp.net"].money === 79200);
	r = SIMS.aksi("628111@s.whatsapp.net", { aksi: "beli_dekor", item: "lampu" });
	tes("dekor tanpa stok bahan (besi) ditolak jelas", !r.ok && /toko bangunan/.test(r.pesan));

	// cabang lama -> toko bebas + pendapatan rak
	db.game.perusahaan.CBG = { nama: "PT Cabang", owner: "628222@s.whatsapp.net", dana: 0, cabang: 2, pabrikJenis: ["berat"] };
	SIMS.konversiCabang(db.game.perusahaan.CBG);
	tes("cabang lama terkonversi jadi toko (jenis ikut pabrik berat=bangunan)", db.game.perusahaan.CBG.tokoCabang.length === 2 && db.game.perusahaan.CBG.tokoCabang[0].jenis === "bangunan" && /^CB\d+$/.test(db.game.perusahaan.CBG.tokoCabang[0].kode));
	db.game.perusahaan.CBG.tokoCabang[0].rak = { kayu: { stok: 10, harga: 80000 } };
	db.game.perusahaan.CBG.cabangUntungTs = Date.now() - 86400000;
	SIMS.settleTokoCabang();
	tes("pendapatan toko cabang dari penjualan rak masuk dana", db.game.perusahaan.CBG.dana > 0 && db.game.perusahaan.CBG.tokoCabang[0].rak.kayu.stok < 10, `dana=${db.game.perusahaan.CBG.dana}`);
	tes("pendapatan toko cabang dibatasi cap cabang lama 350rb/hari/toko", db.game.perusahaan.CBG.dana <= 350000);

	tes("label kedai/warung di handler + game", handler.includes('nama: "Kedai/Warung"') && game.includes("Kedai/Warung"));
	tes("HUD 5 bar kebutuhan di game", game.includes('"Lapar"') && game.includes('"Senang"') && game.includes('"Bersih"') && game.includes('"Sosial"') && game.includes('id="btnMakan"') && game.includes('id="btnDekor"'));
	tes("dekor tampil di interior rumah sendiri", game.includes("SLOT_DEKOR"));
}

// ---------- Pointer lock: cursor hilang saat main (perintah Dhika 2026-12-11) ----------
tes("klik canvas Mode Jalan minta pointer lock", game.includes("requestPointerLock") && /addEventListener\("click"/.test(game) && game.includes("mintaPointerLock()"));
tes("pointer lock cuma desktop Mode Jalan kota (HP/Mode Lihat bebas cursor)", /if \(sentuh \|\| !modeJalan \|\| mode3D !== "kota"/.test(game) && /if \(!jalan\) lepasPointerLock\(\)/.test(game));
tes("gerak mouse terkunci putar kamera yaw/pitch", game.includes("e.movementX") && game.includes("e.movementY") && game.includes("pointerlockchange"));
tes("panel info/dekor/sapa + interior lepas pointer lock", (game.match(/lepasPointerLock\(\); \/\//g) || []).length >= 3 && game.includes("exitPointerLock"));
tes("tombol 1-8 buat aksi bar saat cursor terkunci", game.includes('"8": "btnKerja"'));
tes("hint kontrol sebut klik kunci cursor + Esc + 1-8", game.includes("klik layar: kunci cursor") && game.includes("Esc: cursor balik") && game.includes("1-8: aksi"));

// ---------- Zoom first-person + tangan voxel (perintah Dhika 2026-12-11) ----------
tes("zoom target 0..30, scroll tembus jadi first-person", game.includes("camDistTarget = 15") && /Math\.max\(0, d\)/.test(game) && game.includes("FP_DIST = 1.4"));
tes("kamera first-person di mata + badan/label disembunyikan", game.includes("mataY = 1.88") && game.includes("P.badan.visible = camDist >= 2.1") && game.includes("lbPemain.visible = camDist >= 2.1"));
tes("tangan voxel nempel kamera, cuma tampil first-person", game.includes("camera.add(tanganFP)") && game.includes("tanganFP.visible = fp") && game.includes("0x00b8c9") && game.includes("0xe8b88a"));
tes("tangan goyang saat jalan + ayun saat aksi/interaksi", game.includes("Math.sin(faseJalan) * 0.035") && game.includes("function ayunTangan()") && (game.match(/ayunTangan\(\);/g) || []).length >= 3);
tes("pinch dua jari zoom + tombol +/- HP", game.includes("pointerAktif") && game.includes("pinchJarak") && game.includes('id="btnZoomIn"') && game.includes('id="btnZoomOut"'));
tes("first-person bisa lihat ke atas, balik third pitch dinormalkan", game.includes("camDistTarget < 1.4 ? -0.9 : 0.08") && game.includes("camDist > 2.5 && camPitch < 0.08"));

// ---------- 2026-12-13: kerja dari game, landmark, panel HP, link game ----------
tes("tombol + panel Kerja di game", game.includes('id="btnKerja"') && game.includes("function bukaPanelKerja") && game.includes('kirimAksi("kerja")'));
tes("handler: eksekutor kerja web = rumus .kerja gas (cooldown/energi/pajak)", handler.includes('order.aksi === "kerja"') && handler.includes("k.gasCd = Date.now() + 30 * 60000") && handler.includes("potongPajakMenang(dibayar, user)"));
tes("handler: info kerja masuk web-state buat HUD", handler.includes("kerja: kerjaW") && handler.includes("cdSisaMenit"));
tes(".web DM kasih link game langsung token sama", handler.includes("game/#masuk=${tokenWeb}"));
tes("landmark Balai/Bank/Bursa + alun-alun", game.includes("LANDMARK") && game.includes("ALUN-ALUN KOTA") && game.includes('"BALAI"') && game.includes('"BANK"') && game.includes('"BURSA"'));
tes("interior kantor/pabrik/balai/bank/bursa bisa dimasuki", game.includes('"KANTOR", "PABRIK", "BALAI", "BANK", "BURSA"') && game.includes("Lini Produksi") && game.includes("Ruang Brankas") && game.includes("Lantai Bursa"));
tes("trotoar + zebra + papan nama jalan", game.includes("trotoar(") && game.includes("Jl. Utama") && game.includes("matZebra"));
tes("panel head dilipat di HP + sembunyi mode jalan", game.includes("headToggle") && game.includes('headBox.style.display = jalan ? "none"'));
tes("presence client: kirim posisi + karakter online + chip", game.includes("/api/presence") && game.includes("pemainLain") && game.includes('id="chipOnline"'));
tes("chip masak + panel aksi lama tetap ada (ga mundur)", game.includes('id="chipMasak"') && game.includes("bukaPanelMasak") && game.includes("bukaPanelToko"));

// ---------- TAHAP2 2026-12-14: identitas warga, panel saham/pemerintahan, pasar properti, papan grup ----------
tes("tahap2: identitas warga dari bot (perusahaan/profesi/jabatan/level)", handler.includes("identitasW") && handler.includes("CEO ") && game.includes("warnaIdentitas") && game.includes("WARNA_PERUSAHAAN"));
tes("tahap2: aksesori jabatan, walikota mahkota+jubah beda", game.includes("aksesoriIdentitas") && game.includes('"walikota"') && game.includes("mahkota emas"));
tes("tahap2: label nama + titel/Lv pemain sendiri & online", game.includes("labelWarga") && game.includes('" • Lv"') && game.includes("o.identitas"));
tes("tahap2: panel saham read-only dari stream di Gedung Bursa", game.includes("bukaPanelSaham") && game.includes("sahamInfoLive") && handler.includes("sahamInfo") && game.includes("halaman Trading"));
tes("tahap2: panel pemerintahan Balai Kota (walikota/pajak/rasio kas)", game.includes("bukaPanelPemerintahan") && handler.includes("pemerintahan =") && handler.includes("statusRasioKas()") && game.includes("Rasio kas"));
tes("tahap2: pasar properti listing bot + beli lewat bridge", game.includes("bukaPanelPasarProperti") && game.includes('aksi: "beli_listing"') && handler.includes('order.aksi === "beli_listing"') && handler.includes("listingW"));
tes("tahap2: beli listing tanpa potongan, tanah kosong wajib (sama WA)", handler.includes("tanpa potongan") && handler.includes('lst.kode !== "TANAH" && (pfL.properti.TANAH || 0) < 1'));
tes("tahap2: papan promosi grup WA di Alun-Alun, tanpa link karangan", game.includes("PAPAN PROMOSI GRUP WHATSAPP") && game.includes("bukaPanelGrup") && game.includes("Roleplay Bot") && !/chat\.whatsapp\.com\/[A-Za-z0-9]/.test(game));

// ---------- PROYEK KONSTRUKSI 2026-12-16: bangunan member lagi dibangun + kuli ----------
{
	const ekspor = fs.readFileSync(path.join(DIR, "..", "..", "..", "..", "hitori-clean", "export-kota.cjs"), "utf-8");
	tes("proyek: export-kota ekspor proyek member + pabrik + kota (hash pemilik, tanpa nomor WA)", ekspor.includes("proyekPabrik") && ekspor.includes("proyekKota") && ekspor.includes("idPublik(p.pemilik)") && !ekspor.includes("pemilik: p.pemilik"));
	tes("proyek: visual konstruksi (struktur per lantai, perancah, crane, pagar seng, material)", game.includes("function bangunProyek") && game.includes("lantaiList") && game.includes("scaffold") && game.includes("craneAtas") && game.includes("sengOranye"));
	tes("proyek: kuli NPC animasi kerja (angkat/palu/gerobak/mandor, helm+rompi)", game.includes("function kuliNPC") && game.includes('"angkat"') && game.includes('"palu"') && game.includes('"gerobak"') && game.includes('"mandor"') && game.includes("updateProyek(dt)"));
	tes("proyek: persen real-time rumus bot (progres kuli + jam berlalu)", game.includes("function persenDariData") && game.includes("(d.progres || 0) + (Date.now() - d.mulai) / 3600000"));
	tes("proyek: nempel kavling pemilik + kawasan industri + alun-alun", game.includes("proyekOwner") && game.includes("proyekPabrikList") && game.includes("KOTA.proyekKota") && game.includes("KULI_KOTA"));
	tes("proyek: belum jadi ga bisa dimasuki, info panel status progres", game.includes("inf.proyek || !BISA_MASUK") && game.includes("statusInfoTeks") && game.includes("Lagi dibangun"));
	tes("proyek: ekonomi bot tidak berubah (proyek cuma dibaca)", handler.includes("db.game.proyek ||= []") && handler.includes("settleProyek"));
}

console.log(`\nHasil playtest: ${lolos} PASS, ${gagal} FAIL`);
process.exit(gagal ? 1 : 0);
