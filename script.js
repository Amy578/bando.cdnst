/* =====================================
   PASTEL DREAM - ACCOUNT SYSTEM
===================================== */

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

// Lấy danh sách tài khoản
function getAccounts() {
    return JSON.parse(
        localStorage.getItem("accounts") || "[]"
    );
}

// Lưu danh sách tài khoản
function saveAccounts(accounts) {
    localStorage.setItem(
        "accounts",
        JSON.stringify(accounts)
    );
}


/* =====================================
   ĐĂNG KÝ TÀI KHOẢN
===================================== */

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const user = document.getElementById("regUser").value.trim();
        const pass = document.getElementById("regPass").value;
        const confirm = document.getElementById("confirmPass").value;

        const message = document.getElementById("message");

        let accounts = getAccounts();

        // Kiểm tra tên đăng nhập
        if (!user) {
            message.style.color = "#e04478";
            message.textContent = "Vui lòng nhập tên tài khoản!";
            return;
        }

        // Kiểm tra mật khẩu
        if (pass !== confirm) {
            message.style.color = "#e04478";
            message.textContent = "Mật khẩu xác nhận không khớp!";
            return;
        }

        if (pass.length < 6) {
            message.style.color = "#e04478";
            message.textContent = "Mật khẩu cần ít nhất 6 ký tự!";
            return;
        }

        // Kiểm tra tài khoản trùng
        const exists = accounts.some(acc =>
            acc.username.toLowerCase() === user.toLowerCase()
        );

        if (exists) {
            message.style.color = "#e04478";
            message.textContent = "Tài khoản đã tồn tại! Vui lòng đăng nhập.";
            return;
        }

        // Tạo tài khoản mới
        accounts.push({
            username: user,
            password: pass
        });

        saveAccounts(accounts);

        message.style.color = "#398c70";
        message.textContent = "Đăng ký thành công! 💗";

        registerForm.reset();

        setTimeout(() => {
            window.location.href = "dangnhap.html";
        }, 1200);

    });

}


/* =====================================
   HIỂN THỊ DANH SÁCH TÀI KHOẢN
===================================== */

const accountList = document.getElementById("accountList");

if (accountList) {

    const accounts = getAccounts();

    accounts.forEach(acc => {

        const option = document.createElement("option");

        option.value = acc.username;
        option.textContent = "💗 " + acc.username;

        accountList.appendChild(option);

    });

    // Nếu chưa có tài khoản
    if (accounts.length === 0) {

        const option = document.createElement("option");

        option.value = "";
        option.textContent = "Chưa có tài khoản nào";

        accountList.appendChild(option);

    }

}


/* =====================================
   ĐĂNG NHẬP
===================================== */

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const user = accountList.value;

        const pass = document.getElementById("loginPass").value;

        const message = document.getElementById("loginMessage");

        const accounts = getAccounts();

        // Tìm tài khoản
        const account = accounts.find(acc =>
            acc.username === user &&
            acc.password === pass
        );

        // Kiểm tra đăng nhập
        if (!account) {

            message.style.color = "#e04478";

            message.textContent =
                "Sai mật khẩu! Vui lòng thử lại nhé 🥺";

            return;
        }

        // Đăng nhập thành công
        message.style.color = "#398c70";

        message.textContent =
            "Đăng nhập thành công! Chào mừng bạn 💗";

        sessionStorage.setItem("loggedIn", "true");

        sessionStorage.setItem(
            "currentUser",
            account.username
        );

        setTimeout(() => {

            window.location.href = "bandocdnst.html";

        }, 1000);

    });

}