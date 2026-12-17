
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const backToTop = document.getElementById("backToTop");

// MENU ĐIỆN THOẠI
menuBtn.addEventListener("click", function () {
    menu.classList.toggle("active");

    menuBtn.innerHTML = menu.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

// ĐÓNG MENU KHI CHỌN LIÊN KẾT
document.querySelectorAll("#menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// NÚT LÊN ĐẦU TRANG
window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
