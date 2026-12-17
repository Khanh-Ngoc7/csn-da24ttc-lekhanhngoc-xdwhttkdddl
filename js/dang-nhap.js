
// ==========================================
// QUẢN LÝ TÀI KHOẢN - VĨNH LONG TRAVEL
// ==========================================

const ACCOUNT_KEY = "vinhlong_accounts";
const CURRENT_USER_KEY = "vinhlong_current_user";
const FAVORITE_KEY = "vinhlong_favorites";

// Lấy danh sách tài khoản
function getAccounts() {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "[]");
}

// Lưu danh sách tài khoản
function saveAccounts(accounts) {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
}

// Lấy tài khoản đang đăng nhập
function getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
}

// Lưu tài khoản đang đăng nhập
function setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

// Hiển thị thông báo
function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.className = "form-message " + type;
}

// ==========================================
// CHUYỂN ĐỔI ĐĂNG NHẬP / ĐĂNG KÝ
// ==========================================

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    authTitle.textContent = "Đăng nhập tài khoản";
    authDescription.textContent =
        "Đăng nhập để quản lý thông tin và lưu lại những địa điểm du lịch yêu thích.";
}

function showRegister() {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    loginTab.classList.remove("active");
    registerTab.classList.add("active");

    authTitle.textContent = "Tạo tài khoản mới";
    authDescription.textContent =
        "Đăng ký để trở thành thành viên của Vĩnh Long Travel.";
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

document.getElementById("goRegister").addEventListener("click", showRegister);
document.getElementById("goLogin").addEventListener("click", showLogin);

// ==========================================
// HIỆN / ẨN MẬT KHẨU
// ==========================================

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function() {
        const input = document.getElementById(this.dataset.target);
        const icon = this.querySelector("i");

        if (input.type === "password") {
            input.type = "text";
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");
        }
    });
});

// ==========================================
// ĐĂNG KÝ
// ==========================================

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (name.length < 2) {
        showMessage("registerMessage", "Vui lòng nhập họ tên hợp lệ.", "error");
        return;
    }

    if (password.length < 6) {
        showMessage("registerMessage", "Mật khẩu phải có ít nhất 6 ký tự.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("registerMessage", "Mật khẩu xác nhận không khớp.", "error");
        return;
    }

    const accounts = getAccounts();

    const emailExists = accounts.some(account => account.email === email);

    if (emailExists) {
        showMessage("registerMessage", "Email này đã được đăng ký.", "error");
        return;
    }

    const newAccount = {
        id: "user-" + Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password
    };

    accounts.push(newAccount);
    saveAccounts(accounts);

    setCurrentUser({
        id: newAccount.id,
        name: newAccount.name,
        email: newAccount.email,
        phone: newAccount.phone
    });

    registerForm.reset();

    showMessage("registerMessage", "Đăng ký thành công!", "success");

    renderAccount();
});

// ==========================================
// ĐĂNG NHẬP
// ==========================================

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const accounts = getAccounts();

    const account = accounts.find(user =>
        user.email === email && user.password === password
    );

    if (!account) {
        showMessage(
            "loginMessage",
            "Email hoặc mật khẩu không chính xác.",
            "error"
        );
        return;
    }

    setCurrentUser({
        id: account.id,
        name: account.name,
        email: account.email,
        phone: account.phone || ""
    });

    loginForm.reset();
    renderAccount();
});

// ==========================================
// HIỂN THỊ THÔNG TIN TÀI KHOẢN
// ==========================================

const authSection = document.getElementById("authSection");
const profileSection = document.getElementById("profileSection");

function renderAccount() {
    const user = getCurrentUser();

    if (!user) {
        authSection.classList.remove("hidden");
        profileSection.classList.add("hidden");
        return;
    }

    authSection.classList.add("hidden");
    profileSection.classList.remove("hidden");

    document.getElementById("welcomeName").textContent = user.name;
    document.getElementById("profileAvatar").textContent =
        user.name.trim().charAt(0).toUpperCase();

    document.getElementById("profileName").value = user.name;
    document.getElementById("profileEmail").value = user.email;
    document.getElementById("profilePhone").value = user.phone || "";

    updateFavoriteCount();
}

// ==========================================
// MENU THÔNG TIN TÀI KHOẢN
// ==========================================

const profileMenus = document.querySelectorAll(".profile-menu");
const profilePanels = document.querySelectorAll(".profile-panel");

profileMenus.forEach(button => {
    button.addEventListener("click", function() {
        const panelId = this.dataset.panel;

        if (!panelId) return;

        profileMenus.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        profilePanels.forEach(panel => panel.classList.add("hidden"));

        document.getElementById(panelId).classList.remove("hidden");

        if (panelId === "favoritePanel") {
            updateFavoriteCount();
        }
    });
});

// ==========================================
// CẬP NHẬT THÔNG TIN CÁ NHÂN
// ==========================================

document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const user = getCurrentUser();

    if (!user) return;

    const name = document.getElementById("profileName").value.trim();
    const phone = document.getElementById("profilePhone").value.trim();

    if (name.length < 2) {
        showMessage("profileMessage", "Vui lòng nhập họ tên hợp lệ.", "error");
        return;
    }

    const accounts = getAccounts();
    const accountIndex = accounts.findIndex(item => item.id === user.id);

    if (accountIndex === -1) return;

    accounts[accountIndex].name = name;
    accounts[accountIndex].phone = phone;

    saveAccounts(accounts);

    setCurrentUser({
        id: user.id,
        name: name,
        email: user.email,
        phone: phone
    });

    document.getElementById("welcomeName").textContent = name;
    document.getElementById("profileAvatar").textContent =
        name.trim().charAt(0).toUpperCase();

    showMessage("profileMessage", "Cập nhật thông tin thành công!", "success");
});

// ==========================================
// ĐỔI MẬT KHẨU
// ==========================================

document.getElementById("passwordForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const user = getCurrentUser();

    if (!user) return;

    const oldPassword = document.getElementById("oldPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmNewPassword = document.getElementById("confirmNewPassword").value;

    const accounts = getAccounts();
    const accountIndex = accounts.findIndex(item => item.id === user.id);

    if (accountIndex === -1) return;

    if (accounts[accountIndex].password !== oldPassword) {
        showMessage("passwordMessage", "Mật khẩu hiện tại không chính xác.", "error");
        return;
    }

    if (newPassword.length < 6) {
        showMessage("passwordMessage", "Mật khẩu mới phải có ít nhất 6 ký tự.", "error");
        return;
    }

    if (newPassword !== confirmNewPassword) {
        showMessage("passwordMessage", "Mật khẩu xác nhận không khớp.", "error");
        return;
    }

    accounts[accountIndex].password = newPassword;
    saveAccounts(accounts);

    this.reset();

    showMessage("passwordMessage", "Đổi mật khẩu thành công!", "success");
});

// ==========================================
// ĐĂNG XUẤT
// ==========================================

document.getElementById("logoutBtn").addEventListener("click", function() {
    const confirmLogout = confirm("Bạn có chắc chắn muốn đăng xuất không?");

    if (!confirmLogout) return;

    localStorage.removeItem(CURRENT_USER_KEY);

    profileMenus.forEach(item => item.classList.remove("active"));
    profilePanels.forEach(panel => panel.classList.add("hidden"));

    document.getElementById("personalPanel").classList.remove("hidden");
    document.querySelector('[data-panel="personalPanel"]').classList.add("active");

    renderAccount();
    showLogin();
});

// ==========================================
// MENU ĐIỆN THOẠI
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", function() {
    navbar.classList.toggle("show");
});

// ==========================================
// KHỞI TẠO TRANG
// ==========================================

renderAccount();
