// Danh sách 22 sản phẩm mô hình chính hãng - Nguyen Minh Hobby
const products = [
    // --- GUNDAM ---
    {
        id: 1,
        name: "Gundam Barbatos Lupus Rex MG 1/100",
        category: "Gundam",
        price: 1250000,
        badge: "Bán chạy",
        size: "Tỉ lệ 1/100 (Cao khoảng 21cm)",
        material: "Nhựa cao cấp PVC/ABS, ráp sẵn khớp động",
        brand: "Bandai (Nhật Bản)",
        image: "https://bizweb.dktcdn.net/thumb/grande/100/535/699/products/5261beb9-8b0c-422d-990b-e60b43a9e206.jpg?v=1763713679923"
    },
    {
        id: 2,
        name: "Gundam RX-78-2 Ver 3.0 Bandai",
        category: "Gundam",
        price: 980000,
        badge: "",
        size: "Tỉ lệ 1/100 (Cao khoảng 18cm)",
        material: "Nhựa PVC chất lượng cao",
        brand: "Bandai (Nhật Bản)",
        image: "https://i.ebayimg.com/images/g/d~8AAeSwx-9qASB6/s-l1600.webp"
    },
    {
        id: 3,
        name: "Gundam Astray Red Frame Kai MG",
        category: "Gundam",
        price: 1450000,
        badge: "Hot",
        size: "Tỉ lệ 1/100 (Cao khoảng 20cm)",
        material: "Nhựa ABS, kèm kiếm Tactical Arms",
        brand: "Bandai (Nhật Bản)",
        image: "https://concagunpla.com/wp-content/uploads/2025/11/ltd-mg-astray_red_frame_kai_cross_contrast_colors_polarized_injection-boxart.webp"
    },
    {
        id: 4,
        name: "Gundam Wing Zero EW Ver.Ka",
        category: "Gundam",
        price: 1380000,
        badge: "Mới",
        size: "Tỉ lệ 1/100 (Cao khoảng 19cm)",
        material: "Nhựa PVC/ABS cao cấp",
        brand: "Bandai (Nhật Bản)",
        image: "https://i.ebayimg.com/images/g/s~cAAeSwCzBpqPez/s-l1600.webp"
    },
    // --- ONE PIECE ---
    {
        id: 5,
        name: "Mô hình Luffy Gear 5 Nika (Cao 28cm)",
        category: "One Piece",
        price: 850000,
        badge: "Hot",
        size: "Chiều cao 28cm",
        material: "PVC đặc nguyên khối, sơn tĩnh điện mịn",
        brand: "Banpresto / Bandai Spirits",
        image: "https://sieuthido.com/assets/uploads/images/2023/mo%20hinh%20Luffy%20Gear%205%20Nika%20vs%20Kaido.png"
    },
    {
        id: 6,
        name: "Mô hình Roronoa Zoro Tam Kiếm Phái Haki",
        category: "One Piece",
        price: 920000,
        badge: "Bán chạy",
        size: "Chiều cao 25cm",
        material: "PVC đặc nguyên khối, sơn tĩnh điện mịn",
        brand: "Banpresto / Bandai Spirits",
        image: "https://i.ebayimg.com/images/g/2eAAAeSwvShpOYII/s-l1600.webp"
    },
    {
        id: 7,
        name: "Mô hình Kaido Bách Thú Dạng Rồng (40cm)",
        category: "One Piece",
        price: 2450000,
        badge: "Cao cấp",
        image: "https://nguyenngocfigure.com/wp-content/uploads/2026/06/mo-hinh-one-piece-kaido-dang-2-baqi-studio-9.jpg"
    },
    // --- DRAGON BALL ---
    {
        id: 8,
        name: "Mô hình Son Goku Bản Năng Vô Cực (LED)",
        category: "Dragon Ball",
        price: 1150000,
        badge: "Hot",
        image: "https://bizweb.dktcdn.net/100/451/227/products/ec4cdbd8-619b-4c11-96b2-bbbf67936f30-1669608914887.jpg?v=1669608926187"
    },
    {
        id: 9,
        name: "Mô hình Vegeta Super Saiyan Blue",
        category: "Dragon Ball",
        price: 780000,
        badge: "",
        image: "https://images-na.ssl-images-amazon.com/images/I/7170GD9oGgL.jpg"
    },
    {
        id: 10,
        name: "Mô hình Rồng Thần Shenron & 7 Viên Ngọc Rồng",
        category: "Dragon Ball",
        price: 1650000,
        badge: "Giới hạn",
        image: "https://i.ebayimg.com/images/g/wrcAAOSw-zRl7qd1/s-l1600.webp"
    },
    // --- ANIME KHÁC ---
    {
        id: 11,
        name: "Mô hình Gojo Satoru - Lãnh Địa Vô Lượng Không Xứ",
        category: "Anime Khác",
        price: 890000,
        badge: "Bán chạy",
        image: "https://i.ebayimg.com/images/g/coEAAeSweq5pV3QA/s-l1600.webp"
    },
    {
        id: 12,
        name: "Mô hình Rengoku Kyojuro - Hơi Thở Của Lửa",
        category: "Anime Khác",
        price: 950000,
        badge: "",
        image: "https://japotyle.com/cdn/shop/files/GSCPLS-4570001510724-01.jpg?v=1786555331"
    },
    {
        id: 13,
        name: "Mô hình Uchiha Itachi & Susanoo (Naruto)",
        category: "Anime Khác",
        price: 1320000,
        badge: "Mới",
        image: "https://dinotoystore.vn/wp-content/uploads/2023/11/96388479_3838220962917744_1220421189155946496_n.jpg"
    },
    // --- MARVEL / DC ---
    {
        id: 14,
        name: "Mô hình Iron Man Mark 85 Deluxe Scale 1/10",
        category: "Marvel / DC",
        price: 2100000,
        badge: "Cao cấp",
        image: "https://cdn.mohinhcaocap.com/wp-content/uploads/2019/12/16203649/O1CN01jIjkxH1IapDK9Fw1C_2868430910.jpg"
    },
    {
        id: 15,
        name: "Mô hình Spider-Man No Way Home Iron Spider",
        category: "Marvel / DC",
        price: 1450000,
        badge: "",
        image: "https://bizweb.dktcdn.net/100/503/392/products/2-65ee15d9-1e50-4218-93ff-2bf563da8b3b.jpg?v=1709656714950"
    },
    {
        id: 16,
        name: "Mô hình Batman The Dark Knight (Kèm Đế Bat-Signal)",
        category: "Marvel / DC",
        price: 1850000,
        badge: "Mới",
        image: "https://encrypted-tbn0.gstatic.com/images/q=tbn:ANd9GcStqCqxUqgBHwnA49EpnYwv9Or6Ex5bgnp53idBwRfQ3YhZpxiGzI7x4Ocz&s=10"
    },
    // --- NENDOROID ---
    {
        id: 17,
        name: "Nendoroid Anya Forger - Spy x Family (Chính hãng)",
        category: "Nendoroid",
        price: 650000,
        badge: "Cute",
        image: "https://www.sideshow.com/cdn-cgi/image/height=350,quality=80,f=auto/https://www.sideshow.com/storage/product-images/916018/tsume-art-spy-x-family-anya-forger-and-bond-forger-statue-silo_md.png"
    },
    {
        id: 18,
        name: "Nendoroid Hatsune Miku Magical Mirai Ver.",
        category: "Nendoroid",
        price: 720000,
        badge: "",
        image: "https://i.ebayimg.com/images/g/qmgAAOSw3jtlyGUs/s-l960.webp"
    },
    // --- MÔ HÌNH XE ---
    {
        id: 19,
        name: "Mô hình Xe Lamborghini Aventador SVJ Tỉ lệ 1:18",
        category: "Mô Hình Xe",
        price: 1650000,
        badge: "Hot",
        size: "Tỉ lệ 1:18 (Dài khoảng 26cm)",
        material: "Khung hợp kim Diecast nguyên khối, lốp cao su, mở được full cửa & nắp capo",
        brand: "AUTOart / Bburago",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lzvdbwb88om97a"
    },
    {
        id: 20,
        name: "Mô hình Xe Porsche 911 GT3 RS Tỉ lệ 1:24 (Có Đèn & Âm Thanh)",
        category: "Mô Hình Xe",
        price: 550000,
        badge: "Bán chạy",
        size: "Tỉ lệ 1:24 (Dài khoảng 20cm)",
        material: "Hợp kim kẽm cao cấp kết hợp nhựa ABS, có đèn LED trước/sau",
        brand: "Maisto / CheZhi",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m0q3hi6mmf0ve9"
    },
    {
        id: 21,
        name: "Mô hình Xe Ferrari SF90 Stradale Assetto Fiorano 1:18",
        category: "Mô Hình Xe",
        price: 2250000,
        badge: "Cao cấp",
        size: "Tỉ lệ 1:18 (Dài khoảng 25cm)",
        material: "Hợp kim Diecast sơn tĩnh điện 3 lớp, chi tiết khoang máy sắc nét",
        brand: "Bburago Signature",
        image: "https://down-vn.img.susercontent.com/file/e4ecf0e6f4a44875a3700e188db64d57"
    },
    {
        id: 22,
        name: "Mô hình Xe Nissan GT-R R35 Liberty Walk Tỉ lệ 1:64",
        category: "Mô Hình Xe",
        price: 380000,
        badge: "Mới",
        size: "Tỉ lệ 1:64 (Dài khoảng 7.5cm)",
        material: "Hợp kim Diecast, bánh cao su lăn trơn, kèm hộp Mica trưng bày",
        brand: "MiniGT",
        image: "https://sentock.vn/_next/image/?url=https%3A%2F%2Fadminnextjs.sentock.vn%2Fwp-content%2Fuploads%2F2026%2F05%2Fnissan-mgt-1248-r35.jpg&w=3840&q=75"
    }
];

let cart = JSON.parse(localStorage.getItem('hobby_cart')) || [];
let currentCategory = 'all';

function saveCart() {
    localStorage.setItem('hobby_cart', JSON.stringify(cart));
}

function formatVND(amount) {
    return amount.toLocaleString('vi-VN') + 'đ';
}

// Render danh sách sản phẩm trên trang chủ (index.html)
function renderProducts(list) {
    const productList = document.getElementById('product-list');
    if (!productList) return;
    productList.innerHTML = '';

    if (list.length === 0) {
        productList.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#aaa;padding:30px;">Không tìm thấy mô hình nào phù hợp.</p>';
        return;
    }

    list.forEach(product => {
        const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';
        productList.innerHTML += `
            <article class="product-card">
                <div class="img-wrapper">
                    ${badgeHTML}
                    <img src="${product.image}" alt="${product.name}" width="300" height="300" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${formatVND(product.price)}</p>
                    <button type="button" class="details-btn" onclick="openProductDetails(${product.id})">Xem chi tiết</button>
                    <button type="button" class="add-btn" onclick="addToCart(${product.id})">+ Thêm vào giỏ</button>
                </div>
            </article>
        `;
    });
}

function getProductDetails(product) {
    const brands = {
        "Gundam": "Bandai (Nhật Bản)",
        "One Piece": "Banpresto / Bandai Spirits",
        "Dragon Ball": "Banpresto / Bandai Spirits",
        "Anime Khác": "Banpresto / Good Smile Company",
        "Marvel / DC": "Hot Toys / ZD Toys",
        "Nendoroid": "Good Smile Company"
    };
    return {
        size: product.size || "Kích thước tùy phiên bản (khoảng 18–25cm)",
        material: product.material || "Nhựa PVC/ABS cao cấp chính hãng",
        brand: product.brand || brands[product.category] || "Chính hãng"
    };
}

function openProductDetails(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    const details = getProductDetails(product);

    document.getElementById('detail-img').src = product.image;
    document.getElementById('detail-img').alt = product.name;
    document.getElementById('detail-category').textContent = product.category;
    document.getElementById('detail-name').textContent = product.name;
    document.getElementById('detail-price').textContent = formatVND(product.price);
    document.getElementById('detail-size').textContent = details.size;
    document.getElementById('detail-material').textContent = details.material;
    document.getElementById('detail-brand').textContent = details.brand;
    document.getElementById('detail-add-btn').onclick = () => {
        addToCart(product.id);
        toggleDetailModal();
    };
    document.getElementById('detail-modal').style.display = 'flex';
}

function toggleDetailModal() {
    const modal = document.getElementById('detail-modal');
    if (!modal) return;
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function setCategory(category, btnElement) {
    currentCategory = category;
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    filterProducts();
}

function filterProducts() {
    const input = document.getElementById('search-input');
    const keyword = input ? input.value.toLowerCase().trim() : '';
    const filtered = products.filter(p => {
        const matchCat = currentCategory === 'all' || p.category === currentCategory;
        const matchSearch = p.name.toLowerCase().includes(keyword) || p.category.toLowerCase().includes(keyword);
        return matchCat && matchSearch;
    });
    renderProducts(filtered);
}

// Quản lý Giỏ hàng (đồng bộ localStorage 'hobby_cart')
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartUI();
}

function updateItemQuantity(id, delta) {
    const item = cart.find(p => p.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }
    saveCart();
    updateCartUI();
    renderCartPage();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    renderCartPage();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="color:#aaa;text-align:center;padding:16px 0;">Giỏ hàng của bạn đang trống.</p>';
        cartTotal.textContent = '0đ';
        return;
    }

    cartItems.innerHTML = '';
    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4 style="font-size:14.5px;margin-bottom:3px;">${item.name}</h4>
                    <small style="color:#bbb;">${formatVND(item.price)} x ${item.quantity}</small>
                </div>
                <button type="button" class="remove-btn" onclick="removeFromCart(${item.id})">Xóa</button>
            </div>
        `;
    });

    cartTotal.textContent = formatVND(totalPrice);
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;
    updateCartUI();
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function checkout() {
    if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
        return;
    }
    const currentUser = JSON.parse(localStorage.getItem('hobby_current_user'));
    if (currentUser) {
        const nameEl = document.getElementById('cus-name');
        const phoneEl = document.getElementById('cus-phone');
        const addrEl = document.getElementById('cus-address');
        if (nameEl) nameEl.value = currentUser.name || '';
        if (phoneEl) phoneEl.value = currentUser.phone || '';
        if (addrEl && currentUser.address) addrEl.value = currentUser.address;
    }
    toggleCart();
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) checkoutModal.style.display = 'flex';
}

function toggleCheckoutModal() {
    const checkoutModal = document.getElementById('checkout-modal');
    if (!checkoutModal) return;
    checkoutModal.style.display = checkoutModal.style.display === 'flex' ? 'none' : 'flex';
}

// Lưu đơn hàng vào localStorage ('hobby_orders') để Profile Page tự động hiển thị
function persistOrder(customerName, phone, address, note, paymentMethod) {
    const currentUser = JSON.parse(localStorage.getItem('hobby_current_user'));
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 1000000 ? 0 : 30000;
    const total = subtotal + shipping;

    const newOrder = {
        id: 'NMH-' + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleString('vi-VN'),
        customerName,
        phone,
        address,
        note: note || '',
        paymentMethod: paymentMethod || 'Thanh toán khi nhận hàng (COD)',
        userEmail: currentUser ? currentUser.email : '',
        items: cart.map(it => ({ id: it.id, name: it.name, price: it.price, quantity: it.quantity })),
        subtotal,
        shipping,
        total,
        status: 'Đã xác nhận'
    };

    const orders = JSON.parse(localStorage.getItem('hobby_orders')) || [];
    orders.push(newOrder);
    localStorage.setItem('hobby_orders', JSON.stringify(orders));
    return newOrder;
}

// Đặt hàng từ modal trên index.html
function submitOrder(event) {
    event.preventDefault();
    if (cart.length === 0) {
        alert('Giỏ hàng đang trống!');
        return;
    }
    const name = document.getElementById('cus-name').value.trim();
    const phone = document.getElementById('cus-phone').value.trim();
    const address = document.getElementById('cus-address').value.trim();
    const note = document.getElementById('cus-note').value.trim();

    const phoneRegex = /^(0[3|5|7|8|9])[0-9]{8}$/;
    if (!phoneRegex.test(phone)) {
        alert('⚠️ Vui lòng nhập số điện thoại Việt Nam hợp lệ gồm 10 chữ số!');
        return;
    }

    const order = persistOrder(name, phone, address, note, 'Thanh toán khi nhận hàng (COD)');
    alert(`🎉 ĐẶT HÀNG THÀNH CÔNG!\n\nMã đơn: #${order.id}\nKhách hàng: ${order.customerName}\nSĐT: ${order.phone}\nĐịa chỉ: ${order.address}\nTổng thanh toán: ${formatVND(order.total)}\n\nBạn có thể xem lại đơn hàng trong trang Hồ sơ cá nhân!`);

    cart = [];
    saveCart();
    updateCartUI();
    toggleCheckoutModal();
    document.getElementById('checkout-form').reset();
}

// Render & Đặt hàng cho trang riêng My Cart (cart.html)
function renderCartPage() {
    const listEl = document.getElementById('cart-page-items');
    if (!listEl) return;

    const countLabel = document.getElementById('cart-page-count');
    const subEl = document.getElementById('summary-subtotal');
    const shipEl = document.getElementById('summary-shipping');
    const totalEl = document.getElementById('summary-total');

    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (countLabel) countLabel.textContent = `${totalQty} sản phẩm`;

    if (cart.length === 0) {
        listEl.innerHTML = `
            <div class="empty-orders">
                <p style="font-size:15px;margin-bottom:14px;">Giỏ hàng của bạn hiện đang trống.</p>
                <a href="index.html" class="auth-link-btn" style="display:inline-block;">← Tiếp tục khám phá mô hình</a>
            </div>
        `;
        if (subEl) subEl.textContent = '0đ';
        if (shipEl) shipEl.textContent = '0đ';
        if (totalEl) totalEl.textContent = '0đ';
        return;
    }

    let subtotal = 0;
    listEl.innerHTML = cart.map(item => {
        const lineTotal = item.price * item.quantity;
        subtotal += lineTotal;
        return `
            <div class="cart-row-card">
                <img src="${item.image}" alt="${item.name}" class="cart-row-thumb" loading="lazy">
                <div>
                    <h4 style="font-size:15px;margin-bottom:4px;">${item.name}</h4>
                    <p style="font-size:13px;color:#aaa;">Đơn giá: ${formatVND(item.price)}</p>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" onclick="updateItemQuantity(${item.id}, -1)">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button type="button" class="qty-btn" onclick="updateItemQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-row-actions" style="text-align:right;">
                    <p style="color:#ff4757;font-weight:bold;font-size:16px;margin-bottom:8px;">${formatVND(lineTotal)}</p>
                    <button type="button" class="remove-btn" onclick="removeFromCart(${item.id})">Xóa</button>
                </div>
            </div>
        `;
    }).join('');

    const shipping = subtotal >= 1000000 ? 0 : 30000;
    if (subEl) subEl.textContent = formatVND(subtotal);
    if (shipEl) shipEl.innerHTML = shipping === 0 ? '<span style="color:#2ed573;font-weight:bold;">Miễn phí (Đơn ≥ 1Tr)</span>' : formatVND(shipping);
    if (totalEl) totalEl.textContent = formatVND(subtotal + shipping);
}

function prefillCartPageForm() {
    const form = document.getElementById('cart-checkout-form');
    if (!form) return;
    const currentUser = JSON.parse(localStorage.getItem('hobby_current_user'));
    if (currentUser) {
        const nameEl = document.getElementById('cart-cus-name');
        const phoneEl = document.getElementById('cart-cus-phone');
        const addrEl = document.getElementById('cart-cus-address');
        if (nameEl && !nameEl.value) nameEl.value = currentUser.name || '';
        if (phoneEl && !phoneEl.value) phoneEl.value = currentUser.phone || '';
        if (addrEl && !addrEl.value) addrEl.value = currentUser.address || '';
    }
}

function submitCartPageOrder(event) {
    event.preventDefault();
    if (typeof clearFormAlert === 'function') clearFormAlert('cart-alert');

    if (cart.length === 0) {
        showFormAlert('cart-alert', 'Giỏ hàng của bạn đang trống. Vui lòng thêm mô hình trước khi đặt hàng!', 'error');
        return;
    }

    const name = document.getElementById('cart-cus-name').value.trim();
    const phone = document.getElementById('cart-cus-phone').value.trim();
    const address = document.getElementById('cart-cus-address').value.trim();
    const note = document.getElementById('cart-cus-note').value.trim();
    const payEl = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = payEl ? payEl.value : 'Thanh toán khi nhận hàng (COD)';

    const phoneRegex = /^(0[3|5|7|8|9])[0-9]{8}$/;
    let isValid = true;

    if (name.length < 2) {
        setFieldError('cart-cus-name', 'err-cart-name', 'Vui lòng nhập họ tên người nhận (tối thiểu 2 ký tự).');
        isValid = false;
    } else {
        setFieldError('cart-cus-name', 'err-cart-name', '');
    }

    if (!phoneRegex.test(phone)) {
        setFieldError('cart-cus-phone', 'err-cart-phone', 'Số điện thoại không hợp lệ (cần 10 chữ số VN).');
        isValid = false;
    } else {
        setFieldError('cart-cus-phone', 'err-cart-phone', '');
    }

    if (address.length < 8) {
        setFieldError('cart-cus-address', 'err-cart-address', 'Vui lòng nhập địa chỉ giao hàng chi tiết.');
        isValid = false;
    } else {
        setFieldError('cart-cus-address', 'err-cart-address', '');
    }

    if (!isValid) {
        showFormAlert('cart-alert', 'Vui lòng kiểm tra lại thông tin giao hàng bên dưới.', 'error');
        return;
    }

    const order = persistOrder(name, phone, address, note, paymentMethod);
    cart = [];
    saveCart();
    updateCartUI();
    renderCartPage();

    showFormAlert('cart-alert', `🎉 Đặt hàng thành công! Mã đơn #${order.id} (${formatVND(order.total)}). Kiểm tra đơn trong mục Hồ sơ cá nhân.`, 'success');
    document.getElementById('cart-checkout-form').reset();
    prefillCartPageForm();
}

// Xử lý Form Liên hệ có JS Validation (cho contact.html)
function submitContact(event) {
    event.preventDefault();
    if (typeof clearFormAlert === 'function') clearFormAlert('contact-alert');

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const msgInput = document.getElementById('contact-message');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    if (name.length < 2) {
        setFieldError('contact-name', 'err-contact-name', 'Vui lòng nhập họ và tên của bạn.');
        isValid = false;
    } else {
        setFieldError('contact-name', 'err-contact-name', '');
    }

    if (!emailRegex.test(email)) {
        setFieldError('contact-email', 'err-contact-email', 'Vui lòng nhập địa chỉ email hợp lệ.');
        isValid = false;
    } else {
        setFieldError('contact-email', 'err-contact-email', '');
    }

    if (message.length < 10) {
        setFieldError('contact-message', 'err-contact-message', 'Nội dung cần hỗ trợ phải có ít nhất 10 ký tự.');
        isValid = false;
    } else {
        setFieldError('contact-message', 'err-contact-message', '');
    }

    if (!isValid) {
        showFormAlert('contact-alert', 'Vui lòng hoàn thiện các trường bắt buộc trước khi gửi.', 'error');
        return;
    }

    showFormAlert('contact-alert', '✅ Cảm ơn bạn đã liên hệ! Bộ phận CSKH của Nguyen Minh Hobby sẽ phản hồi qua email trong thời gian sớm nhất.', 'success');
    event.target.reset();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();
    renderCartPage();
    prefillCartPageForm();
});
