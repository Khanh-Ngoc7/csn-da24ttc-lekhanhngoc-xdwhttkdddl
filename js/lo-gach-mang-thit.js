// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// ĐÓNG MENU KHI CHỌN LIÊN KẾT
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});

// NÚT LÊN ĐẦU TRANG
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 350) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// XỬ LÝ GỬI ĐÁNH GIÁ
const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
    reviewForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("reviewName").value.trim();
        const rating = Number(document.getElementById("reviewRating").value);
        const content = document.getElementById("reviewContent").value.trim();

        if (!name || !content) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        const reviewList = document.getElementById("reviewList");

        const reviewItem = document.createElement("div");
        reviewItem.className = "review-item";

        const reviewName = document.createElement("h4");
        reviewName.textContent = name;

        const reviewStars = document.createElement("span");
        reviewStars.className = "review-stars";
        reviewStars.textContent = "★".repeat(rating);

        const reviewText = document.createElement("p");
        reviewText.textContent = content;

        reviewItem.appendChild(reviewName);
        reviewItem.appendChild(reviewStars);
        reviewItem.appendChild(reviewText);

        reviewList.prepend(reviewItem);

        reviewForm.reset();

        alert("Cảm ơn bạn đã gửi đánh giá!");
    });
}

// ========================================
// ĐẶT TOUR THAM QUAN LÀNG GỐM MANG THÍT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("tourBookingForm");

    if (!bookingForm) return;

    // Lấy các phần tử HTML
    const customerName = document.getElementById("customerName");
    const customerPhone = document.getElementById("customerPhone");
    const customerEmail = document.getElementById("customerEmail");

    const tourDate = document.getElementById("tourDate");
    const tourTime = document.getElementById("tourTime");
    const tourType = document.getElementById("tourType");

    const peopleCount = document.getElementById("adultCount");
    const tourNote = document.getElementById("tourNote");

    const bookingTotal = document.getElementById("bookingTotal");
    const bookingNote = document.getElementById("bookingNote");
    const bookingMessage = document.getElementById("bookingMessage");

    // Giá trải nghiệm làm gốm minh họa
    const POTTERY_PRICE = 100000;

    // Lấy ngày hiện tại theo múi giờ máy
    const now = new Date();

    const today = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    // Không cho chọn ngày trong quá khứ
    tourDate.min = today;

    // Định dạng tiền Việt Nam
    function formatMoney(amount) {
        return amount.toLocaleString("vi-VN") + "đ";
    }

    // ========================================
    // TÍNH TỔNG CHI PHÍ
    // ========================================

    function calculateBookingTotal() {

        const type = tourType.value;
        const people = Number(peopleCount.value) || 0;

        if (type === "visit") {

            bookingTotal.textContent = "Miễn phí";

            bookingNote.textContent =
                "Tham quan khu vực lò gạch công cộng không thu vé vào cổng.";

        } else if (type === "pottery") {

            if (people < 1) {
                bookingTotal.textContent = "0đ";
                bookingNote.textContent =
                    "Vui lòng nhập số lượng khách từ 1 người.";
                return;
            }

            const total = people * POTTERY_PRICE;

            bookingTotal.textContent = formatMoney(total);

            bookingNote.textContent =
                formatMoney(POTTERY_PRICE) +
                " / người × " + people + " người.";

        } else if (type === "package") {

            bookingTotal.textContent = "Liên hệ báo giá";

            bookingNote.textContent =
                "Giá tour trọn gói sẽ được đơn vị tổ chức tư vấn.";

        } else {

            bookingTotal.textContent = "Chưa chọn dịch vụ";

            bookingNote.textContent =
                "Vui lòng chọn loại hình tham quan.";
        }
    }

    // Cập nhật chi phí khi thay đổi lựa chọn
    tourType.addEventListener("change", calculateBookingTotal);
    peopleCount.addEventListener("input", calculateBookingTotal);

    // Hiển thị ban đầu
    calculateBookingTotal();

    // ========================================
    // XỬ LÝ GỬI FORM ĐĂNG KÝ
    // ========================================

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = customerName.value.trim();
        const phone = customerPhone.value.trim();
        const email = customerEmail.value.trim();

        const date = tourDate.value;
        const time = tourTime.value;
        const type = tourType.value;

        const people = Number(peopleCount.value);
        const note = tourNote.value.trim();

        // Kiểm tra thông tin bắt buộc
        if (
            !name ||
            !phone ||
            !date ||
            !time ||
            !type
        ) {
            alert("Vui lòng nhập đầy đủ thông tin đăng ký!");
            return;
        }

        // Kiểm tra số điện thoại
        if (!/^[0-9]{9,11}$/.test(phone)) {
            alert("Số điện thoại phải có từ 9 đến 11 chữ số!");
            return;
        }

        // Kiểm tra số lượng khách
        if (!Number.isInteger(people) || people < 1) {
            alert("Số lượng khách phải từ 1 người trở lên!");
            return;
        }

        // Kiểm tra ngày
        if (date < today) {
            alert("Ngày tham quan không được ở trong quá khứ!");
            return;
        }

        // Xác định dịch vụ và chi phí
        let serviceName = "";
        let totalCost = "";

        if (type === "visit") {

            serviceName = "Tham quan lò gạch";
            totalCost = "Miễn phí";

        } else if (type === "pottery") {

            serviceName = "Tham quan và trải nghiệm làm gốm";

            const total = people * POTTERY_PRICE;

            totalCost = formatMoney(total);

        } else if (type === "package") {

            serviceName = "Tour tham quan trọn gói";
            totalCost = "Liên hệ báo giá";
        }

        // Hiển thị thông tin đăng ký
        alert(
            "ĐĂNG KÝ THAM QUAN THÀNH CÔNG!\n\n" +
            "Họ và tên: " + name + "\n" +
            "Số điện thoại: " + phone + "\n" +
            "Email: " + (email || "Không cung cấp") + "\n" +
            "Ngày tham quan: " + date + "\n" +
            "Thời gian: " + time + "\n" +
            "Dịch vụ: " + serviceName + "\n" +
            "Số lượng khách: " + people + " người\n" +
            "Tổng chi phí: " + totalCost +
            (note ? "\nGhi chú: " + note : "") +
            "\n\nThông tin đã được ghi nhận trên trình duyệt. " +
            "Đây chưa phải xác nhận đặt tour."
        );

        bookingMessage.textContent =
            "Đã ghi nhận thông tin đăng ký trên trình duyệt!";

        // Làm mới form
        bookingForm.reset();

        peopleCount.value = 1;

        calculateBookingTotal();
    });

});
