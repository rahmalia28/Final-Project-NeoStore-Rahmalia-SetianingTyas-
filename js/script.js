/* =========================================================
   NEOSTORE — DATA PRODUK
   ========================================================= */
const products = [
    { id: 1, name: "Gentle Facial Cleanser", price: 85000, cat: "Cleanser", stock: 25, sold: 342,
      img: "images/produk-3-sunscreen.jpg",
      desc: "Pembersih wajah berbahan lembut bebas sulfat, cocok untuk semua jenis kulit termasuk kulit sensitif. Mengangkat kotoran dan sisa makeup tanpa membuat kulit kering." },
    { id: 2, name: "Hyaluronic Acid Serum", price: 125000, cat: "Serum", stock: 18, sold: 518,
      img: "images/produk-9-acne-gel.jpg",
      desc: "Serum dengan kandungan Hyaluronic Acid yang mampu menahan air hingga 1000x beratnya, menjaga kulit tetap lembap dan kenyal sepanjang hari." },
    { id: 3, name: "Daily Sunscreen SPF 50", price: 95000, cat: "Protection", stock: 30, sold: 764,
      img: "images/produk-1-cleanser.jpg",
      desc: "Tabir surya ringan dengan perlindungan SPF 50 PA+++, formula no white-cast yang nyaman dipakai setiap hari di bawah makeup." },
    { id: 4, name: "Moisturizing Night Cream", price: 110000, cat: "Moisturizer", stock: 20, sold: 289,
      img: "images/produk-4-night-cream.jpg",
      desc: "Krim malam dengan tekstur kaya yang bekerja saat tidur untuk memperbaiki skin barrier dan menutrisi kulit secara mendalam." },
    { id: 5, name: "Vitamin C Brightening Serum", price: 140000, cat: "Serum", stock: 15, sold: 431,
      img: "images/produk-5-vitamin-c-serum.jpg",
      desc: "Serum Vitamin C 15% yang membantu mencerahkan kulit kusam, menyamarkan noda hitam, dan melindungi dari radikal bebas." },
    { id: 6, name: "Rose Water Toner", price: 65000, cat: "Toner", stock: 40, sold: 605,
      img: "images/produk-6-rose-toner.jpg",
      desc: "Toner air mawar alami yang menyegarkan, menyeimbangkan pH kulit, dan mempersiapkan kulit untuk menyerap skincare berikutnya." },
    { id: 7, name: "Deep Pore Clay Mask", price: 55000, cat: "Mask", stock: 22, sold: 198,
      img: "images/produk-7-clay-mask.jpg",
      desc: "Masker tanah liat yang menyerap minyak berlebih dan membersihkan pori-pori tersumbat, membuat kulit terasa bersih dan halus." },
    { id: 8, name: "Organic Face Oil", price: 180000, cat: "Oil", stock: 10, sold: 152,
      img: "images/produk-8-face-oil.jpg",
      desc: "Minyak wajah organik dari campuran jojoba dan rosehip oil, membantu menutrisi dan menjaga elastisitas kulit secara alami." },
    { id: 9, name: "Acne Spot Treatment Gel", price: 70000, cat: "Treatment", stock: 28, sold: 376,
      img: "images/produk-2-serum-ha.jpg",
      desc: "Gel perawatan jerawat dengan Salicylic Acid yang bekerja cepat meredakan kemerahan dan mengeringkan jerawat tanpa membuat kulit perih." },
    { id: 10, name: "Eye Cream Anti-Aging", price: 130000, cat: "Treatment", stock: 12, sold: 214,
      img: "images/produk-10-eye-cream.jpg",
      desc: "Krim mata dengan Peptide dan Caffeine untuk membantu menyamarkan kantung mata, garis halus, dan menjaga area mata tetap segar." }
];

/* =========================================================
   RATING & ULASAN PRODUK (seed dummy + localStorage)
   ========================================================= */
const seedReviews = {
    1: [
        { name: "Dinda P.", rating: 5, comment: "Lembut banget di kulit, gak bikin kering. Repurchase!", date: "2026-05-12" },
        { name: "Rian A.", rating: 4, comment: "Busa nya lembut, tapi wangi nya agak kurang suka.", date: "2026-05-28" },
        { name: "Sari M.", rating: 5, comment: "Cocok buat kulit sensitif, gak perih di mata.", date: "2026-06-10" }
    ],
    2: [
        { name: "Fajar T.", rating: 5, comment: "Kulit langsung kenyal setelah 2 minggu pakai.", date: "2026-05-03" },
        { name: "Wulan S.", rating: 5, comment: "Tekstur ringan, cepat menyerap, suka banget!", date: "2026-06-01" },
        { name: "Andre K.", rating: 4, comment: "Bagus, cuma botolnya agak cepat habis.", date: "2026-06-15" }
    ],
    3: [
        { name: "Nia R.", rating: 5, comment: "Ga ninggalin white cast sama sekali, mantap.", date: "2026-04-20" },
        { name: "Bagas W.", rating: 4, comment: "Nyaman dipakai harian, tapi agak lengket di cuaca panas.", date: "2026-05-18" },
        { name: "Citra L.", rating: 5, comment: "SPF 50 tapi ringan banget, favorit!", date: "2026-06-22" }
    ],
    4: [
        { name: "Putri A.", rating: 4, comment: "Bangun tidur kulit terasa lebih lembap.", date: "2026-05-09" },
        { name: "Yoga P.", rating: 5, comment: "Teksturnya kaya tapi gak bikin muka berminyak.", date: "2026-06-05" }
    ],
    5: [
        { name: "Melati D.", rating: 5, comment: "Noda hitam mulai memudar setelah sebulan.", date: "2026-05-14" },
        { name: "Ilham F.", rating: 4, comment: "Bagus buat cerahin wajah, agak lengket sedikit.", date: "2026-06-02" },
        { name: "Ayu N.", rating: 5, comment: "Wajah jadi lebih glowing, suka!", date: "2026-06-19" }
    ],
    6: [
        { name: "Ratna S.", rating: 5, comment: "Seger banget pas disemprot ke wajah, wangi mawar natural.", date: "2026-05-11" },
        { name: "Doni H.", rating: 4, comment: "Enak buat refreshing siang hari.", date: "2026-06-08" }
    ],
    7: [
        { name: "Lala K.", rating: 4, comment: "Pori-pori keliatan lebih bersih setelah pakai rutin.", date: "2026-05-06" },
        { name: "Bimo S.", rating: 5, comment: "Cocok buat kulit berminyak, gak bikin kering banget.", date: "2026-06-13" }
    ],
    8: [
        { name: "Tania W.", rating: 5, comment: "Kulit jadi lebih elastis, wangi nya juga enak.", date: "2026-05-21" },
        { name: "Reza M.", rating: 4, comment: "Bagus tapi harus telaten karena harganya lumayan.", date: "2026-06-17" }
    ],
    9: [
        { name: "Vina P.", rating: 5, comment: "Jerawat kempes dalam semalam, work banget!", date: "2026-05-15" },
        { name: "Aldo R.", rating: 4, comment: "Ampuh, tapi agak kering di area yang dioles.", date: "2026-06-09" }
    ],
    10: [
        { name: "Sinta L.", rating: 5, comment: "Kantung mata mulai samar setelah pemakaian rutin.", date: "2026-05-25" },
        { name: "Farhan Z.", rating: 4, comment: "Enak buat pagi hari, bikin mata seger.", date: "2026-06-11" }
    ]
};

function loadReviewsFromStorage() {
    return JSON.parse(localStorage.getItem('neoReviews')) || {};
}

function saveReviewsToStorage(extraReviews) {
    localStorage.setItem('neoReviews', JSON.stringify(extraReviews));
}

function getReviews(productId) {
    const extra = loadReviewsFromStorage();
    const base = seedReviews[productId] || [];
    const added = extra[productId] || [];
    return [...base, ...added];
}

function getRatingSummary(productId) {
    const reviews = getReviews(productId);
    if (reviews.length === 0) return { avg: 0, count: 0 };
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return { avg: Math.round((total / reviews.length) * 10) / 10, count: reviews.length };
}

function addReview(productId, name, rating, comment) {
    const extra = loadReviewsFromStorage();
    if (!extra[productId]) extra[productId] = [];
    extra[productId].push({
        name: name || 'Anonim',
        rating: Math.max(1, Math.min(5, parseInt(rating) || 5)),
        comment: comment || '',
        date: new Date().toISOString().slice(0, 10)
    });
    saveReviewsToStorage(extra);
}

function renderStars(rating) {
    const full = Math.round(rating);
    let out = '';
    for (let i = 1; i <= 5; i++) out += (i <= full) ? '&#9733;' : '&#9734;';
    return out;
}

/* =========================================================
   STOK PRODUK (persist ke localStorage, dikelola oleh admin)
   ========================================================= */
function loadStockFromStorage() {
    const savedStock = JSON.parse(localStorage.getItem('neoStock')) || {};
    products.forEach(p => {
        if (savedStock[p.id] !== undefined) p.stock = savedStock[p.id];
    });
}

function saveStockToStorage() {
    const stockMap = {};
    products.forEach(p => { stockMap[p.id] = p.stock; });
    localStorage.setItem('neoStock', JSON.stringify(stockMap));
}

function adjustStock(id, delta) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    product.stock = Math.max(0, product.stock + delta);
    saveStockToStorage();
}

function setStock(id, value) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    product.stock = Math.max(0, parseInt(value) || 0);
    saveStockToStorage();
}

loadStockFromStorage();

/* =========================================================
   AUTENTIKASI (dummy, localStorage) — Admin & Customer
   ========================================================= */
function seedAdminAccount() {
    const users = JSON.parse(localStorage.getItem('neoUsers')) || [];
    const adminExists = users.some(u => u.role === 'admin');
    if (!adminExists) {
        users.push({
            id: 'admin-001',
            name: 'Admin NeoStore',
            email: 'admin@neostore.id',
            password: 'admin123',
            role: 'admin'
        });
        localStorage.setItem('neoUsers', JSON.stringify(users));
    }
}
seedAdminAccount();

function getUsers() {
    return JSON.parse(localStorage.getItem('neoUsers')) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('neoCurrentUser')) || null;
}

function registerCustomer(name, email, password) {
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, message: 'Email sudah terdaftar. Silakan masuk.' };
    }
    const newUser = { id: 'cust-' + Date.now(), name, email, password, role: 'customer' };
    users.push(newUser);
    localStorage.setItem('neoUsers', JSON.stringify(users));
    return { success: true, user: newUser };
}

function loginUser(email, password) {
    const users = getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { success: false, message: 'Email atau password salah.' };
    localStorage.setItem('neoCurrentUser', JSON.stringify(found));
    return { success: true, user: found };
}

function logoutUser() {
    localStorage.removeItem('neoCurrentUser');
    window.location.href = 'index.html';
}

function requireAdmin() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
        window.location.href = 'login.html';
        return null;
    }
    return user;
}

function updateAuthNav() {
    const authLink = document.getElementById('authNavLink');
    const adminLink = document.getElementById('adminNavLink');
    const ordersLink = document.getElementById('ordersNavLink');
    if (!authLink) return;

    const user = getCurrentUser();
    if (user) {
        authLink.textContent = `Keluar (${user.name.split(' ')[0]})`;
        authLink.href = '#';
        authLink.onclick = (e) => { e.preventDefault(); logoutUser(); };
        if (adminLink) adminLink.style.display = (user.role === 'admin') ? 'inline-block' : 'none';
        if (ordersLink) ordersLink.style.display = (user.role === 'customer') ? 'inline-block' : 'none';
    } else {
        authLink.textContent = 'Masuk';
        authLink.href = 'login.html';
        authLink.onclick = null;
        if (adminLink) adminLink.style.display = 'none';
        if (ordersLink) ordersLink.style.display = 'none';
    }
}

/* =========================================================
   PESANAN & STATUS PENGIRIMAN (localStorage, dikelola admin)
   ========================================================= */
const ORDER_STATUSES = [
    { key: 'diterima', label: 'Pesanan Diterima' },
    { key: 'disiapkan', label: 'Pesanan Sedang Disiapkan' },
    { key: 'diperjalanan', label: 'Pesanan Sedang Dalam Perjalanan' },
    { key: 'besok_sampai', label: 'Pesanan Esok Sampai' }
];

function getOrderStatusLabel(key) {
    const found = ORDER_STATUSES.find(s => s.key === key);
    return found ? found.label : key;
}

function getOrders() {
    return JSON.parse(localStorage.getItem('neoOrders')) || [];
}

function saveOrders(orders) {
    localStorage.setItem('neoOrders', JSON.stringify(orders));
}

function createOrder(customer, paymentMethod) {
    const orders = getOrders();
    const user = getCurrentUser();
    const order = {
        id: 'ORD-' + Date.now(),
        userEmail: (user && user.email) || customer.email,
        customer,
        items: cart.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
        subtotal: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
        shipping: cart.length > 0 ? 15000 : 0,
        paymentMethod,
        status: 'diterima',
        createdAt: new Date().toISOString()
    };
    order.total = order.subtotal + order.shipping;
    orders.unshift(order);
    saveOrders(orders);
    return order;
}

function updateOrderStatus(orderId, status) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    order.status = status;
    saveOrders(orders);
}

function getOrdersByEmail(email) {
    return getOrders().filter(o => o.userEmail && o.userEmail.toLowerCase() === email.toLowerCase());
}

function requireLogin() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    return user;
}

let cart = JSON.parse(localStorage.getItem('neoCart')) || [];

/* =========================================================
   RENDER PRODUK (dipakai index & products)
   ========================================================= */
function renderProducts(data, targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;

    if (data.length === 0) {
        target.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 50px; color: #888;">Produk tidak ditemukan.</p>`;
        return;
    }

    target.innerHTML = data.map(p => {
        const rating = getRatingSummary(p.id);
        return `
        <div class="card">
            <a href="detail.html?id=${p.id}" class="card-link">
                <img src="${p.img}" alt="${p.name}" loading="lazy">
                <div class="card-content">
                    <small>${p.cat}</small>
                    <h3>${p.name}</h3>
                    <div class="card-rating">
                        <span class="stars">${renderStars(rating.avg)}</span>
                        <span class="rating-num">${rating.avg > 0 ? rating.avg.toFixed(1) : 'Baru'}</span>
                        <span class="sold-count">&middot; ${p.sold} terjual</span>
                    </div>
                    <p class="price">Rp ${p.price.toLocaleString('id-ID')}</p>
                </div>
            </a>
            <div style="padding: 0 20px 20px;">
                <button class="btn-add" onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
            </div>
        </div>
    `;
    }).join('');
}

/* =========================================================
   FILTER & SEARCH (Halaman Katalog)
   ========================================================= */
function applyFilters() {
    const allProductsEl = document.getElementById('allProducts');
    if (!allProductsEl) return;

    const keyword = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const cat = document.getElementById('catFilter')?.value || 'all';
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 999999999);

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(keyword) &&
        (cat === 'all' || p.cat === cat) &&
        p.price <= maxPrice
    );

    renderProducts(filtered, 'allProducts');

    const priceLabel = document.getElementById('priceRangeLabel');
    if (priceLabel) priceLabel.innerText = `Rp ${maxPrice.toLocaleString('id-ID')}`;
}

function populateCategoryFilter(preselected) {
    const select = document.getElementById('catFilter');
    if (!select) return;
    const cats = ['all', ...new Set(products.map(p => p.cat))];
    select.innerHTML = cats.map(c => `<option value="${c}">${c === 'all' ? 'Semua Kategori' : c}</option>`).join('');
    if (preselected) select.value = preselected;
}

/* =========================================================
   KERANJANG BELANJA (localStorage)
   ========================================================= */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) { existing.qty++; } else { cart.push({ ...product, qty: 1 }); }
    saveCart();
    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang!`);
    trackEvent('add_to_cart', { item_id: id, item_name: product.name });
}

function saveCart() {
    localStorage.setItem('neoCart', JSON.stringify(cart));
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    if (badge) badge.innerText = cart.reduce((sum, item) => sum + item.qty, 0);

    const cartList = document.getElementById('cartItems');
    if (!cartList) return;

    if (cart.length === 0) {
        cartList.innerHTML = `<p style="text-align:center; padding: 20px; color:#888;">Keranjang masih kosong.</p>`;
    } else {
        cartList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>Rp ${item.price.toLocaleString('id-ID')} x ${item.qty}</small>
                </div>
                <div class="qty-controls">
                    <button onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty(${item.id}, 1)">+</button>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">&times;</button>
                </div>
            </div>
        `).join('');
    }

    const totalHarga = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.innerText = `Rp ${totalHarga.toLocaleString('id-ID')}`;

    renderCheckoutSummary();
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

/* =========================================================
   HALAMAN DETAIL PRODUK
   ========================================================= */
function loadDetail() {
    const detailContainer = document.getElementById('productDetail');
    if (!detailContainer) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const p = products.find(item => item.id === id);

    if (!p) {
        detailContainer.innerHTML = `<p>Produk tidak ditemukan. <a href="products.html">Kembali ke katalog</a></p>`;
        return;
    }

    const rating = getRatingSummary(p.id);

    detailContainer.innerHTML = `
        <div class="detail-grid">
            <div class="detail-img"><img src="${p.img}" alt="${p.name}"></div>
            <div class="detail-content">
                <span class="badge-cat">${p.cat}</span>
                <h1>${p.name}</h1>
                <div class="card-rating" style="margin: 8px 0;">
                    <span class="stars">${renderStars(rating.avg)}</span>
                    <span class="rating-num">${rating.avg > 0 ? rating.avg.toFixed(1) : 'Belum ada rating'}</span>
                    <span class="sold-count">&middot; ${rating.count} ulasan &middot; ${p.sold} terjual</span>
                </div>
                <p class="detail-price">Rp ${p.price.toLocaleString('id-ID')}</p>
                <p>${p.desc}</p>
                <div class="qty-select">
                    <label for="detailQty">Jumlah:</label>
                    <input type="number" id="detailQty" value="1" min="1" max="20">
                </div>
                <button class="btn-orange-large" onclick="addDetailToCart(${p.id})">Tambah ke Keranjang</button>
            </div>
        </div>

        <div class="review-section">
            <h2 class="section-title">Ulasan Customer</h2>
            <div id="reviewList" class="review-list"></div>

            <div class="review-form-box">
                <h3 style="margin-bottom:12px;">Tulis Ulasan</h3>
                <form id="reviewForm">
                    <div class="form-group">
                        <label for="reviewName">Nama</label>
                        <input type="text" id="reviewName" placeholder="Nama Anda">
                    </div>
                    <div class="form-group">
                        <label for="reviewRating">Rating</label>
                        <select id="reviewRating">
                            <option value="5">&#9733;&#9733;&#9733;&#9733;&#9733; (5)</option>
                            <option value="4">&#9733;&#9733;&#9733;&#9733;&#9734; (4)</option>
                            <option value="3">&#9733;&#9733;&#9733;&#9734;&#9734; (3)</option>
                            <option value="2">&#9733;&#9733;&#9734;&#9734;&#9734; (2)</option>
                            <option value="1">&#9733;&#9734;&#9734;&#9734;&#9734; (1)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="reviewComment">Ulasan</label>
                        <textarea id="reviewComment" rows="3" placeholder="Bagaimana pengalaman Anda dengan produk ini?"></textarea>
                    </div>
                    <button type="submit" class="btn-orange-large">Kirim Ulasan</button>
                </form>
            </div>
        </div>

        <h2 class="section-title" style="margin-top:60px;">Produk Terkait</h2>
        <div id="relatedProducts" class="product-grid"></div>
    `;

    renderReviewList(p.id);

    document.getElementById('reviewForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reviewName').value.trim();
        const ratingVal = document.getElementById('reviewRating').value;
        const comment = document.getElementById('reviewComment').value.trim();
        if (!comment) { showToast('Tulis ulasan Anda terlebih dahulu.'); return; }
        addReview(p.id, name, ratingVal, comment);
        renderReviewList(p.id);
        e.target.reset();
        showToast('Terima kasih atas ulasan Anda!');
        loadDetail();
    });

    const related = products.filter(item => item.cat === p.cat && item.id !== p.id).slice(0, 4);
    if (related.length > 0) renderProducts(related, 'relatedProducts');
}

function renderReviewList(productId) {
    const listEl = document.getElementById('reviewList');
    if (!listEl) return;
    const reviews = getReviews(productId).slice().reverse();
    if (reviews.length === 0) {
        listEl.innerHTML = `<p style="color:#888; padding: 10px 0;">Belum ada ulasan untuk produk ini. Jadilah yang pertama!</p>`;
        return;
    }
    listEl.innerHTML = reviews.map(r => `
        <div class="review-item">
            <div class="review-item-header">
                <strong>${r.name}</strong>
                <span class="stars">${renderStars(r.rating)}</span>
            </div>
            <p class="review-comment">${r.comment}</p>
            <span class="review-date">${r.date}</span>
        </div>
    `).join('');
}

function addDetailToCart(id) {
    const qty = parseInt(document.getElementById('detailQty')?.value || 1);
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) { existing.qty += qty; } else { cart.push({ ...product, qty }); }
    saveCart();
    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang!`);
}

/* =========================================================
   HALAMAN CHECKOUT
   ========================================================= */
function renderCheckoutSummary() {
    const summaryEl = document.getElementById('checkoutSummary');
    if (!summaryEl) return;

    if (cart.length === 0) {
        summaryEl.innerHTML = `<p>Keranjang kosong. <a href="products.html">Belanja sekarang</a></p>`;
        document.getElementById('checkoutTotal').innerText = 'Rp 0';
        return;
    }

    summaryEl.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.name} x${item.qty}</span>
            <span>Rp ${(item.price * item.qty).toLocaleString('id-ID')}</span>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const ongkir = subtotal > 0 ? 15000 : 0;
    const total = subtotal + ongkir;

    document.getElementById('checkoutSubtotal').innerText = `Rp ${subtotal.toLocaleString('id-ID')}`;
    document.getElementById('checkoutShipping').innerText = `Rp ${ongkir.toLocaleString('id-ID')}`;
    document.getElementById('checkoutTotal').innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

function validateCheckoutForm(form) {
    let valid = true;
    const fields = ['fullName', 'email', 'phone', 'address'];

    fields.forEach(name => {
        const input = form[name];
        const errorEl = document.getElementById(`err_${name}`);
        let message = '';

        if (!input.value.trim()) {
            message = 'Wajib diisi.';
        } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            message = 'Format email tidak valid.';
        } else if (name === 'phone' && !/^[0-9]{9,14}$/.test(input.value.replace(/\D/g, ''))) {
            message = 'Nomor telepon tidak valid (9-14 digit).';
        }

        if (errorEl) errorEl.innerText = message;
        if (message) valid = false;
    });

    return valid;
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    const form = event.target;

    if (cart.length === 0) {
        alert('Keranjang Anda masih kosong.');
        return;
    }
    if (!validateCheckoutForm(form)) return;

    const payBtn = document.getElementById('payBtn');
    payBtn.disabled = true;
    payBtn.innerText = 'Memproses pembayaran...';

    trackEvent('begin_checkout', { value: cart.reduce((s, i) => s + i.price * i.qty, 0) });

    const paymentMethod = form.payment.value;
    const customer = {
        fullName: form.fullName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        address: form.address.value.trim()
    };

    setTimeout(() => {
        trackEvent('purchase', { value: cart.reduce((s, i) => s + i.price * i.qty, 0) });
        const order = createOrder(customer, paymentMethod);
        document.getElementById('checkoutForm').style.display = 'none';
        document.getElementById('checkoutSuccess').style.display = 'block';
        const orderIdEl = document.getElementById('successOrderId');
        if (orderIdEl) orderIdEl.textContent = order.id;
        cart = [];
        saveCart();
        updateCartUI();
    }, 1500);
}

/* =========================================================
   RENDER TABEL PESANAN (Admin & Pelanggan)
   ========================================================= */
function renderAdminOrdersTable(containerId) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const orders = getOrders();

    if (orders.length === 0) {
        wrap.innerHTML = `<p style="text-align:center; color:#888; padding:20px;">Belum ada pesanan masuk.</p>`;
        return;
    }

    wrap.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID Pesanan</th>
                    <th>Pelanggan</th>
                    <th>Item</th>
                    <th>Total</th>
                    <th>Status Pengiriman</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(o => `
                    <tr id="orderRow-${o.id}">
                        <td>${o.id}<br><small style="color:#999;">${new Date(o.createdAt).toLocaleString('id-ID')}</small></td>
                        <td>${o.customer.fullName}<br><small style="color:#999;">${o.customer.email}</small></td>
                        <td>${o.items.map(i => `${i.name} x${i.qty}`).join('<br>')}</td>
                        <td>Rp ${o.total.toLocaleString('id-ID')}</td>
                        <td>
                            <span id="statusBadge-${o.id}" class="order-status-badge status-${o.status}">${getOrderStatusLabel(o.status)}</span>
                            <select class="stock-input" style="margin-top:8px; width:100%;" onchange="handleOrderStatusChange('${o.id}', this.value)">
                                ${ORDER_STATUSES.map(s => `<option value="${s.key}" ${s.key === o.status ? 'selected' : ''}>${s.label}</option>`).join('')}
                            </select>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function handleOrderStatusChange(orderId, status) {
    updateOrderStatus(orderId, status);
    const badge = document.getElementById(`statusBadge-${orderId}`);
    if (badge) {
        badge.textContent = getOrderStatusLabel(status);
        badge.className = `order-status-badge status-${status}`;
    }
    showToast('Status pengiriman diperbarui.');
}

function renderCustomerOrders(containerId, email) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const orders = getOrdersByEmail(email);

    if (orders.length === 0) {
        wrap.innerHTML = `<p style="text-align:center; color:#888; padding:40px 20px;">Anda belum memiliki pesanan. <a href="products.html">Belanja sekarang</a></p>`;
        return;
    }

    wrap.innerHTML = orders.map(o => `
        <div class="order-card">
            <div class="order-card-header">
                <div>
                    <strong>${o.id}</strong>
                    <div style="font-size:12px; color:#999;">${new Date(o.createdAt).toLocaleString('id-ID')}</div>
                </div>
                <span class="order-status-badge status-${o.status}">${getOrderStatusLabel(o.status)}</span>
            </div>
            <div class="order-card-items">
                ${o.items.map(i => `<div class="summary-item"><span>${i.name} x${i.qty}</span><span>Rp ${(i.price * i.qty).toLocaleString('id-ID')}</span></div>`).join('')}
            </div>
            <div class="order-card-footer">
                <span>Total</span>
                <strong>Rp ${o.total.toLocaleString('id-ID')}</strong>
            </div>
        </div>
    `).join('');
}

/* =========================================================
   UI: TOAST, MODAL, MOBILE MENU
   ========================================================= */
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    if (message) toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

function setupModal() {
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.querySelector('.close-modal');

    if (cartBtn) cartBtn.onclick = () => cartModal.style.display = 'flex';
    if (closeModal) closeModal.onclick = () => cartModal.style.display = 'none';
    window.addEventListener('click', (e) => { if (e.target === cartModal) cartModal.style.display = 'none'; });
}

function setupMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav-menu');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/* =========================================================
   GOOGLE ANALYTICS (DUMMY) — pelacakan event e-commerce
   Metrik yang dipantau: bounce rate, conversion rate,
   add_to_cart rate, begin_checkout rate, purchase value.
   ========================================================= */
function trackEvent(eventName, params) {
    if (typeof gtag === 'function') {
        gtag('event', eventName, params || {});
    } else {
        console.log('[Analytics:dummy]', eventName, params || {});
    }
}

/* =========================================================
   INISIALISASI HALAMAN
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const catFilter = params.get('cat');

    if (document.getElementById('allProducts')) {
        populateCategoryFilter(catFilter);
        applyFilters();

        document.getElementById('searchInput')?.addEventListener('input', applyFilters);
        document.getElementById('catFilter')?.addEventListener('change', applyFilters);
        document.getElementById('priceRange')?.addEventListener('input', applyFilters);
    }

    if (document.getElementById('featuredProducts')) {
        renderProducts(products.slice(0, 4), 'featuredProducts');
    }

    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    loadDetail();
    updateCartUI();
    setupModal();
    setupMobileMenu();
    setupSmoothScroll();
    updateAuthNav();
    trackEvent('page_view', { page_path: window.location.pathname });
});
