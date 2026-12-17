// BẢNG GIÁ
const tourPrices = {
    ticket: 50000,
    childTicket: 30000,
    eco: 149000,
    stay: 800000
};

// LẤY CÁC PHẦN TỬ HTML
const tourSelect = document.getElementById("tourSelect");
const adultCount = document.getElementById("adultCount");
const childCount = document.getElementById("childCount");
const roomCount = document.getElementById("roomCount");

const adultGroup = document.getElementById("adultField");
const childGroup = document.getElementById("childField");
const roomGroup = document.getElementById("roomField");

const totalPrice = document.getElementById("totalPrice");
const priceNote = document.getElementById("priceNote");

// ĐỊNH DẠNG TIỀN
function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + "đ";
}

// TÍNH TIỀN
function calculateTotal() {
    const selectedTour = tourSelect.value;

    const adults = Math.max(1, Number(adultCount.value) || 1);
    const children = Math.max(0, Number(childCount.value) || 0);
    const rooms = Math.max(1, Number(roomCount.value) || 1);

    let total = 0;
    let note = "Vui lòng chọn dịch vụ.";

    if (selectedTour === "ticket") {
        total = adults * tourPrices.ticket
              + children * tourPrices.childTicket;

        note = `Người lớn: 50.000đ/người | Trẻ em: 30.000đ/người`;
    }

    else if (selectedTour === "eco") {
        total = (adults + children) * tourPrices.eco;

        note = `149.000đ/khách × ${adults + children} khách`;
    }

    else if (selectedTour === "stay") {
        total = rooms * tourPrices.stay;

        note = `800.000đ/phòng/đêm × ${rooms} phòng`;
    }

    totalPrice.textContent = formatMoney(total);
    priceNote.textContent = note;

    return total;
}

// HIỆN VÀ ẨN Ô NHẬP
function updateTourFields() {
    const selectedTour = tourSelect.value;

    adultGroup.classList.toggle("d-none", selectedTour === "stay");
    childGroup.classList.toggle("d-none", selectedTour === "stay");
    roomGroup.classList.toggle("d-none", selectedTour !== "stay");

    calculateTotal();
}

// CHỌN TOUR TỪ NÚT ĐẶT TOUR
document.querySelectorAll(".choose-tour").forEach(button => {
    button.addEventListener("click", function() {
        tourSelect.value = this.dataset.tour;
        updateTourFields();

        document.getElementById("dat-tour").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// THAY ĐỔI DỊCH VỤ VÀ SỐ LƯỢNG
tourSelect.addEventListener("change", updateTourFields);
adultCount.addEventListener("input", calculateTotal);
childCount.addEventListener("input", calculateTotal);
roomCount.addEventListener("input", calculateTotal);

// NGÀY KHÔNG ĐƯỢC CHỌN TRONG QUÁ KHỨ
const tourDate = document.getElementById("tourDate");

const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

tourDate.min = localToday;

// GỬI YÊU CẦU ĐẶT TOUR
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const date = tourDate.value;
    const selectedTour = tourSelect.value;

    if (!selectedTour) {
        alert("Vui lòng chọn dịch vụ!");
        return;
    }

    if (!/^[0-9]{10,11}$/.test(phone)) {
        alert("Số điện thoại phải có 10 hoặc 11 chữ số!");
        return;
    }

    if (!date || date < localToday) {
        alert("Vui lòng chọn ngày hợp lệ!");
        return;
    }

    const serviceNames = {
        ticket: "Vé tham quan Cồn Phụng",
        eco: "Tour khám phá Cồn Phụng",
        stay: "Dịch vụ lưu trú"
    };

    const total = calculateTotal();

    const summary = [
        "ĐÃ TẠO YÊU CẦU ĐĂNG KÝ DEMO",
        `Họ tên: ${name}`,
        `Số điện thoại: ${phone}`,
        `Dịch vụ: ${serviceNames[selectedTour]}`,
        `Ngày dự kiến: ${date}`,
        `Chi phí tham khảo: ${formatMoney(total)}`
    ];

    if (selectedTour === "stay") {
        summary.push(`Số phòng: ${roomCount.value}`);
    } else {
        summary.push(`Người lớn: ${adultCount.value}`);
        summary.push(`Trẻ em: ${childCount.value}`);
    }

    summary.push("Lưu ý: Đây chưa phải xác nhận đặt tour chính thức.");

    const result = document.getElementById("bookingResult");

    result.textContent = summary.join("\n");
    result.classList.remove("d-none");
    result.style.whiteSpace = "pre-line";

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// KHỞI TẠO
updateTourFields();