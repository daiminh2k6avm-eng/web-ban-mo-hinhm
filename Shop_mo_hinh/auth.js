// Validation helpers for Nguyen Minh Hobby
function setFieldError(inputId, errorId, message) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
        if (message) inputEl.classList.add('input-error');
        else inputEl.classList.remove('input-error');
    }
    if (errorEl) {
        errorEl.textContent = message || '';
    }
}

function showFormAlert(alertId, message, type) {
    const el = document.getElementById(alertId);
    if (!el) return;
    el.className = 'form-alert ' + (type || 'error');
    el.textContent = message;
}

function clearFormAlert(alertId) {
    const el = document.getElementById(alertId);
    if (!el) return;
    el.className = 'form-alert';
    el.textContent = '';
}

function togglePasswordVisibility(inputId, btnEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        btnEl.textContent = 'Ẩn';
    } else {
        input.type = 'password';
        btnEl.textContent = 'Hiện';
    }
}

// Xử lý Đăng Ký có JavaScript Validation đầy đủ
function handleRegister(event) {
    event.preventDefault();
    clearFormAlert('register-alert');

    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(0[3|5|7|8|9])[0-9]{8}$/;
    let isValid = true;

    // Validate Name
    if (name.length < 2) {
        setFieldError('reg-name', 'err-reg-name', 'Vui lòng nhập họ và tên hợp lệ (tối thiểu 2 ký tự).');
        isValid = false;
    } else {
        setFieldError('reg-name', 'err-reg-name', '');
    }

    // Validate VN Phone (10 digits)
    if (!phoneRegex.test(phone)) {
        setFieldError('reg-phone', 'err-reg-phone', 'Số điện thoại phải gồm 10 chữ số hợp lệ tại Việt Nam (vd: 0941030823).');
        isValid = false;
    } else {
        setFieldError('reg-phone', 'err-reg-phone', '');
    }

    // Validate Email
    if (!emailRegex.test(email)) {
        setFieldError('reg-email', 'err-reg-email', 'Định dạng email không hợp lệ (vd: collector@gmail.com).');
        isValid = false;
    } else {
        setFieldError('reg-email', 'err-reg-email', '');
    }

    // Validate Password
    if (password.length < 6) {
        setFieldError('reg-password', 'err-reg-password', 'Mật khẩu phải có ít nhất 6 ký tự.');
        isValid = false;
    } else {
        setFieldError('reg-password', 'err-reg-password', '');
    }

    // Validate Confirm Password
    if (!confirm || password !== confirm) {
        setFieldError('reg-confirm', 'err-reg-confirm', 'Mật khẩu xác nhận không khớp.');
        isValid = false;
    } else {
        setFieldError('reg-confirm', 'err-reg-confirm', '');
    }

    if (!isValid) {
        showFormAlert('register-alert', 'Vui lòng kiểm tra lại các thông tin được đánh dấu đỏ bên dưới.', 'error');
        return;
    }

    let users = JSON.parse(localStorage.getItem('hobby_users')) || [];

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase() || u.phone === phone)) {
        showFormAlert('register-alert', 'Email hoặc số điện thoại này đã được đăng ký trước đó!', 'error');
        setFieldError('reg-email', 'err-reg-email', 'Email hoặc SĐT đã tồn tại trong hệ thống.');
        return;
    }

    const newUser = { name, phone, email, password, address: '' };
    users.push(newUser);
    localStorage.setItem('hobby_users', JSON.stringify(users));

    showFormAlert('register-alert', `Đăng ký thành công cho ${name}! Đang chuyển sang trang Đăng nhập...`, 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1100);
}

// Xử lý Đăng Nhập có JavaScript Validation đầy đủ
function handleLogin(event) {
    event.preventDefault();
    clearFormAlert('login-alert');

    const account = document.getElementById('login-account').value.trim();
    const password = document.getElementById('login-password').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(0[3|5|7|8|9])[0-9]{8}$/;
    let isValid = true;

    if (!account) {
        setFieldError('login-account', 'err-login-account', 'Vui lòng nhập email hoặc số điện thoại.');
        isValid = false;
    } else if (!emailRegex.test(account) && !phoneRegex.test(account)) {
        setFieldError('login-account', 'err-login-account', 'Vui lòng nhập đúng định dạng email hoặc SĐT 10 số.');
        isValid = false;
    } else {
        setFieldError('login-account', 'err-login-account', '');
    }

    if (!password) {
        setFieldError('login-password', 'err-login-password', 'Mật khẩu không được để trống.');
        isValid = false;
    } else {
        setFieldError('login-password', 'err-login-password', '');
    }

    if (!isValid) return;

    let users = JSON.parse(localStorage.getItem('hobby_users')) || [];
    const user = users.find(
        u => (u.email.toLowerCase() === account.toLowerCase() || u.phone === account) && u.password === password
    );

    if (!user) {
        showFormAlert('login-alert', 'Sai thông tin email/SĐT hoặc mật khẩu. Vui lòng thử lại!', 'error');
        return;
    }

    localStorage.setItem('hobby_current_user', JSON.stringify(user));
    showFormAlert('login-alert', `Chào mừng ${user.name} quay trở lại! Đang chuyển về trang chủ...`, 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 900);
}

// Xử lý Đăng Xuất
function handleLogout() {
    if (confirm('Bạn có chắc muốn đăng xuất khỏi Nguyen Minh Hobby?')) {
        localStorage.removeItem('hobby_current_user');
        updateHeaderAuth();
        if (window.location.pathname.endsWith('profile.html')) {
            window.location.href = 'index.html';
        }
    }
}

// Cập nhật thanh Header dùng chung cho cả 6 trang
function updateHeaderAuth() {
    const authArea = document.getElementById('auth-area');
    if (authArea) {
        const currentUser = JSON.parse(localStorage.getItem('hobby_current_user'));
        if (currentUser) {
            authArea.innerHTML = `
                <div class="user-badge">
                    <a href="profile.html" class="user-profile-link" title="Xem hồ sơ cá nhân">👤 <strong>${currentUser.name}</strong></a>
                    <button type="button" class="logout-btn" onclick="handleLogout()">Thoát</button>
                </div>
            `;
        } else {
            authArea.innerHTML = `
                <a href="login.html" class="auth-link-btn">Đăng nhập</a>
                <a href="register.html" class="auth-link-btn register">Đăng ký</a>
            `;
        }
    }

    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        const storedCart = JSON.parse(localStorage.getItem('hobby_cart')) || [];
        const totalQty = storedCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalQty;
    }
}

document.addEventListener('DOMContentLoaded', updateHeaderAuth);
