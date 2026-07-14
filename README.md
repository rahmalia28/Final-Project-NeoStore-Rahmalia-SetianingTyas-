# NeoStore — Website E-Commerce Skincare

Prototype website e-commerce untuk brand skincare lokal **NeoStore**, dibangun menggunakan HTML5, CSS3, dan JavaScript (vanilla) sebagai pemenuhan Tugas Akhir Mata Kuliah KAIT II — Program Studi Administrasi Bisnis.

🔗 **Live Website:** `(isi dengan link GitHub Pages setelah deploy)`
📦 **Repository:** `(isi dengan link repository GitHub)`

---

## 1. Business Overview

### 1.1 Nama Bisnis & Deskripsi
**NeoStore** adalah brand skincare lokal yang menjual produk perawatan wajah (cleanser, toner, serum, moisturizer, sunscreen, mask, hingga treatment) dengan formula yang aman, telah melalui uji dermatologi, dan harga terjangkau untuk segmen anak muda perkotaan.

### 1.2 Value Proposition
- Produk skincare berkualitas dengan harga terjangkau (Rp 55.000 – Rp 180.000)
- Formula aman untuk kulit sensitif, bebas bahan berbahaya
- Pengalaman belanja online yang sederhana dan cepat (katalog, filter, checkout dalam satu alur)
- Gratis ongkir untuk pembelian di atas Rp 200.000

### 1.3 Target Market & Segmentasi Pelanggan
| Segmentasi | Detail |
|---|---|
| Demografis | Wanita & pria usia 18–35 tahun |
| Geografis | Kota-kota besar di Indonesia (awal: Jabodetabek & Bandung) |
| Psikografis | Peduli penampilan, aktif di media sosial, gemar belanja online |
| Perilaku | Mencari produk skincare praktis, terjangkau, dan teruji |

### 1.4 Analisis Pasar & Kompetitor Singkat
Pasar skincare lokal Indonesia tumbuh pesat seiring meningkatnya kesadaran perawatan kulit dan tren *skintific*. Kompetitor utama meliputi brand lokal seperti Somethinc, Skintific, dan Avoskin yang sudah memiliki basis pelanggan besar di e-commerce. NeoStore memposisikan diri pada segmen *value-for-money* dengan fokus produk esensial harian (bukan produk niche/mahal), serta kekuatan pada UX website checkout yang ringkas.

### 1.5 Strategi Manajemen Produk & Katalog
- Produk dikelompokkan dalam 7 kategori: Cleanser, Serum, Protection, Moisturizer, Toner, Mask, Treatment
- Setiap produk memiliki deskripsi manfaat yang jelas dan gambar visual konsisten (rasio dan gaya foto sama)
- Total 10 SKU awal, dapat dikembangkan menjadi varian ukuran (mini/regular) di fase berikutnya
- Halaman detail produk menampilkan produk terkait (related products) dari kategori yang sama untuk mendorong cross-selling

### 1.6 Model Bisnis & Revenue Stream
NeoStore menjalankan model **B2C direct-to-consumer (D2C)**: penjualan langsung melalui website tanpa perantara reseller di tahap awal. Revenue stream utama berasal dari penjualan produk satuan, dengan potensi pengembangan ke:
- Paket bundling (mis. paket "Glow Routine 4 langkah")
- Program member/subscription untuk reorder otomatis
- Kerja sama afiliasi dengan beauty influencer

### 1.7 Strategi Harga, Promosi, dan Diskon
- **Strategi harga:** Penetapan harga kompetitif (cost-plus pricing) di kisaran Rp 55.000–Rp 180.000, mengikuti rata-rata harga pasar skincare lokal
- **Promosi:** Diskon ongkir untuk pembelian di atas Rp 200.000, potensi flash sale musiman, dan kolaborasi dengan micro-influencer
- **Diskon:** Direncanakan kupon kode untuk first purchase dan program referral pelanggan

### 1.8 Proses Checkout & Simulasi Payment Gateway
Alur checkout pada website ini:
1. Pelanggan menambahkan produk ke keranjang (`localStorage`, persist antar halaman)
2. Pelanggan menekan **Checkout**, lalu mengisi form data pengiriman (nama, email, no. telepon, alamat) — divalidasi secara real-time
3. Pelanggan memilih metode pembayaran (simulasi **Midtrans** — Virtual Account/QRIS — atau COD)
4. Sistem mensimulasikan proses pembayaran (loading state), kemudian menampilkan halaman sukses
5. Keranjang otomatis dikosongkan setelah pembayaran berhasil

> Catatan: Payment gateway pada prototype ini adalah **dummy/simulasi** menggunakan `setTimeout()` di JavaScript, bukan integrasi API Midtrans yang sesungguhnya. Untuk implementasi produksi, alur ini akan diganti dengan Midtrans Snap API yang membutuhkan backend server untuk menangani server key secara aman.

### 1.9 Rencana SEO, Keamanan, dan Pemeliharaan
**SEO:**
- Penggunaan tag `<title>` dan `<meta description>` unik di setiap halaman
- Struktur heading (H1–H3) yang semantik
- Alt text pada seluruh gambar produk
- URL bersih dan deskriptif (mis. `products.html?cat=Serum`)

**Keamanan:**
- Validasi input form di sisi client (akan dilengkapi validasi server-side pada implementasi produksi)
- Rencana penggunaan HTTPS (otomatis tersedia via GitHub Pages)
- Pada implementasi produksi: tidak menyimpan data kartu/pembayaran di front-end, seluruh transaksi diproses melalui payment gateway pihak ketiga (Midtrans) yang sudah PCI-DSS compliant

**Pemeliharaan:**
- Update katalog produk secara berkala
- Monitoring bug melalui feedback pelanggan dan Google Analytics
- Backup kode melalui version control Git/GitHub

### 1.10 Rencana Penggunaan Data Analytics
Google Analytics (dummy, `gtag.js`) dipasang pada seluruh halaman untuk memantau:
- **Bounce rate** — mengukur seberapa banyak pengunjung yang keluar tanpa interaksi, untuk evaluasi hero section & landing page
- **Conversion rate** — rasio pengunjung yang menyelesaikan checkout (event `purchase`)
- **Add to cart rate** — event `add_to_cart` untuk mengukur ketertarikan produk
- **Begin checkout rate** — event `begin_checkout` untuk mengetahui titik drop-off sebelum pembayaran
- **Page views per halaman** — untuk mengetahui halaman/produk terpopuler

Insight dari data ini digunakan untuk pengambilan keputusan seperti: produk mana yang perlu dipromosikan lebih, di tahap mana pelanggan paling sering meninggalkan checkout, dan efektivitas kampanye promosi.

---

## 2. Technical Documentation

### 2.1 Struktur Folder
```
├── index.html          # Halaman beranda (hero, produk unggulan, about)
├── products.html        # Halaman katalog (search, filter kategori & harga)
├── detail.html          # Halaman detail produk + rating/ulasan + produk terkait
├── checkout.html        # Halaman checkout (form + simulasi payment)
├── login.html            # Form Masuk & Daftar Akun
├── admin.html            # Dashboard admin (kelola stok & status pengiriman)
├── orders.html           # Halaman "Pesanan Saya" (pelanggan melacak status pesanan)
├── css/
│   └── style.css        # Seluruh styling (responsive, Flexbox/Grid)
├── js/
│   └── script.js        # Data produk, logika cart, filter, checkout, auth, pesanan, rating, GA
└── README.md             # Dokumentasi ini
```

### 2.2 Fitur Teknis
- **Responsive design** menggunakan Flexbox & CSS Grid, dengan breakpoint mobile di `768px` (hamburger menu, layout kolom tunggal)
- **Filter & Search**: pencarian nama produk real-time, filter kategori (dropdown), filter harga maksimum (range slider)
- **Keranjang belanja**: tambah, ubah jumlah, hapus item — tersimpan di `localStorage` sehingga persist saat refresh/pindah halaman
- **Checkout**: form dengan validasi (nama, email, nomor telepon, alamat) serta simulasi proses pembayaran
- **Smooth scroll** untuk navigasi anchor (`#about`)
- **Toast notification** saat produk ditambahkan ke keranjang
- **Rating & ulasan produk**: setiap produk menampilkan rating bintang, jumlah terjual, dan daftar ulasan customer; pengunjung dapat menulis ulasan baru dari halaman detail produk
- **Manajemen status pengiriman**: admin dapat mengubah status pesanan (Diterima → Disiapkan → Dalam Perjalanan → Esok Sampai); pelanggan dapat melacak status pesanannya sendiri di halaman "Pesanan Saya"
- **Google Analytics (dummy)** terpasang di seluruh halaman dengan event tracking kustom

### 2.3 Teknologi yang Digunakan
- HTML5, CSS3 (Flexbox & Grid), JavaScript ES6+ (vanilla, tanpa framework/library eksternal)
- `localStorage` Web API untuk persistensi keranjang
- Google Analytics `gtag.js` (dummy ID) untuk analitik

### 2.4 Cara Menjalankan Secara Lokal
1. Clone repository ini
2. Buka file `index.html` langsung di browser, **atau**
3. Jalankan local server sederhana, misalnya:
   ```bash
   npx serve .
   ```
4. Akses melalui `http://localhost:3000` (atau port yang ditampilkan)

### 2.5 Deployment
Website di-deploy menggunakan **GitHub Pages**:
1. Push seluruh kode ke branch `main`
2. Buka **Settings → Pages** pada repository GitHub
3. Pilih branch `main` dan folder `/ (root)` sebagai source
4. Live URL akan tersedia di `https://<username>.github.io/<nama-repo>/`

---

## 2.6 Fitur Tambahan: Login & Manajemen Stok

Fitur ini ditambahkan di atas prototype awal, masih menggunakan pendekatan **dummy/simulasi berbasis `localStorage`** (tanpa backend/server), konsisten dengan sifat prototype proyek ini.

**Halaman baru:**
- `login.html` — Form **Masuk** dan **Daftar Akun** (tab). Customer baru bisa mendaftar sendiri; akun tersimpan di `localStorage` (`neoUsers`).
- `admin.html` — Dashboard admin untuk melihat dan mengelola **stok** setiap produk (tambah/kurangi per 1 unit, atau input jumlah kustom). Halaman ini dilindungi: hanya bisa diakses jika sedang login sebagai role `admin`, jika tidak akan dialihkan ke `login.html`.

**Akun admin default (seed otomatis saat pertama kali dibuka):**
- Email: `admin@neostore.id`
- Password: `admin123`

**Cara kerja:**
- Setiap produk kini memiliki field `stock`. Perubahan stok oleh admin disimpan di `localStorage` (`neoStock`) sehingga persist antar sesi/refresh.
- Status login pengguna disimpan di `localStorage` (`neoCurrentUser`). Navbar di seluruh halaman otomatis menampilkan link **Masuk** (jika belum login) atau **Keluar (nama)** beserta link **Admin** (khusus role admin).
- Karena ini murni simulasi front-end, kredensial **tidak terenkripsi** dan **tidak untuk produksi**. Implementasi produksi memerlukan autentikasi & otorisasi sisi server (misalnya hashing password, session/JWT, database stok yang sesungguhnya).

---

## 2.7 Fitur Tambahan: Status Pengiriman Pesanan & Rating/Ulasan Produk

Fitur ini ditambahkan di atas fitur Login & Manajemen Stok (2.6), masih dengan pendekatan **dummy/simulasi berbasis `localStorage`**, konsisten dengan sifat prototype proyek ini.

### Status Pengiriman Pesanan
- Setiap transaksi checkout yang berhasil kini otomatis membuat sebuah **record pesanan** (ID unik, data pelanggan, item, subtotal, ongkir, total, metode pembayaran, timestamp) yang disimpan di `localStorage` (`neoOrders`).
- Halaman sukses checkout menampilkan **No. Pesanan** beserta tombol "Lacak Pesanan".
- **Dashboard Admin** (`admin.html`) memiliki tabel baru "Kelola Status Pengiriman Pesanan" yang menampilkan seluruh pesanan masuk. Admin dapat mengubah status pengiriman tiap pesanan melalui dropdown, dengan 4 tahap:
  1. Pesanan Diterima
  2. Pesanan Sedang Disiapkan
  3. Pesanan Sedang Dalam Perjalanan
  4. Pesanan Esok Sampai
- Halaman baru **`orders.html`** ("Pesanan Saya") memungkinkan pelanggan yang sudah login melihat riwayat pesanan mereka beserta status pengiriman terkini (difilter berdasarkan email akun). Link ini muncul otomatis di navbar setelah login sebagai customer.

### Rating Penjualan & Ulasan Customer
- Setiap produk kini memiliki field `sold` (jumlah terjual) sebagai indikator popularitas, ditampilkan sebagai badge di kartu produk (mis. "⭐4.7 · 342 terjual").
- Setiap produk dilengkapi data ulasan awal (seed dummy 2–3 ulasan/produk) yang digabung dengan ulasan baru dari pengguna, tersimpan di `localStorage` (`neoReviews`).
- Rating rata-rata dihitung otomatis dari seluruh ulasan yang ada dan ditampilkan dalam bentuk bintang di kartu produk maupun halaman detail.
- Halaman detail produk (`detail.html`) menampilkan daftar lengkap ulasan customer (nama, rating, komentar, tanggal) serta form bagi pengunjung untuk menulis ulasan baru.

**Catatan:** Karena masih murni simulasi front-end, siapa pun dapat menulis ulasan tanpa verifikasi pembelian, dan status pesanan tidak terhubung ke sistem logistik/kurir sungguhan. Implementasi produksi memerlukan backend untuk validasi pembelian sebelum ulasan disetujui, serta integrasi dengan API kurir/logistik untuk pembaruan status pengiriman otomatis.

---

## 3. Checklist Pengumpulan
- [ ] Link Repository GitHub
- [ ] Link GitHub Pages (live website)
- [x] README.md lengkap (dokumen ini)
- [ ] Screenshot tampilan desktop + mobile (minimal 4 halaman)
- [ ] (Opsional) Video demo singkat 2–3 menit

---

*Dibuat sebagai pemenuhan Tugas Akhir KAIT II — Program Studi Administrasi Bisnis, Semester Genap 2025/2026.*
