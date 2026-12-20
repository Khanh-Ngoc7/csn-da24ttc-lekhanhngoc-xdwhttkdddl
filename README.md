# VĨNH LONG TRAVEL
### Đề tài: Xây dựng website hỗ trợ tìm kiếm địa điểm du lịch trên địa bàn tỉnh Vĩnh Long sau sáp nhập

---

## 1. THÔNG TIN TÁC GIẢ

- **Tên dự án:** Vĩnh Long Travel
- **Sinh viên thực hiện:** Lê Khánh Ngọc
- **Mã số sinh viên:** 110124130
- **Lớp:** DA24TTC
- **Giảng viên hướng dẫn:** Ths. Võ Thành C

---

## 2. GIỚI THIỆU ĐỒ ÁN & CHỨC NĂNG CHÍNH

### 2.1. Giới thiệu

Vĩnh Long Travel là website hỗ trợ người dùng tìm kiếm, khám phá và tìm hiểu thông tin về các địa điểm du lịch trên địa bàn tỉnh Vĩnh Long sau sáp nhập. Website cung cấp thông tin giới thiệu, hình ảnh và vị trí các điểm đến, góp phần giúp người dùng thuận tiện hơn trong việc lựa chọn địa điểm tham quan.

### 2.2. Các chức năng chính

| STT | Chức năng | Mô tả |
|---|---|---|
| 1 | Trang chủ | Giới thiệu website và các địa điểm du lịch nổi bật. |
| 2 | Tìm kiếm | Tìm kiếm địa điểm theo từ khóa và bộ lọc. |
| 3 | Khám phá | Hiển thị danh sách các địa điểm du lịch. |
| 4 | Chi tiết địa điểm | Cung cấp thông tin và hình ảnh từng địa điểm. |
| 5 | Bản đồ | Hiển thị vị trí các địa điểm du lịch. |
| 6 | Blog du lịch | Hiển thị bài viết và kinh nghiệm du lịch. |
| 7 | Giới thiệu | Giới thiệu thông tin và mục đích xây dựng website. |
| 8 | Đăng nhập | Cung cấp giao diện đăng nhập. |

### 2.3. Một số địa điểm du lịch

Website giới thiệu các địa điểm như Chùa Âng, Cù Lao An Bình, Nhà cổ Cai Cường, Biển Ba Động, Ao Bà Om, Cồn Phụng, Lò gạch Mang Thít, Văn Thánh Miếu và Khu lưu niệm Nguyễn Đình Chiểu.

---

## 3. CÔNG NGHỆ SỬ DỤNG

| Công nghệ | Vai trò |
|---|---|
| HTML5 | Xây dựng cấu trúc trang web. |
| CSS3 | Thiết kế và định dạng giao diện. |
| JavaScript | Xử lý tìm kiếm, lọc và tương tác. |
| Bootstrap | Hỗ trợ xây dựng giao diện tại các trang có sử dụng. |
| Leaflet | Hỗ trợ hiển thị bản đồ tương tác nếu được tích hợp trong mã nguồn. |
| LocalStorage | Lưu trữ dữ liệu phía trình duyệt tại các chức năng có sử dụng. |

### 3.1. Cấu trúc thư mục dự án

Vinh-Long-Travel/
│
├── css/                                  # Các tệp CSS
├── Images/                               # Hình ảnh website
│
├── js/                                   # Các tệp JavaScript
│   ├── ao-ba-om.js
│   ├── dang-nhap.js
│   ├── dat-tour.js
│   └── lo-gach-mang-thit.js
│
├── index.html                            # Trang chủ
├── tim-kiem.html                         # Trang tìm kiếm
├── kham-pha.html                         # Trang khám phá
├── ban-do.html                           # Trang bản đồ
├── blog-du-lich.html                     # Trang blog
├── gioi-thieu.html                       # Trang giới thiệu
├── dang-nhap.html                        # Trang đăng nhập
│
├── ao-ba-om.html                         # Trang Ao Bà Om
├── bien-ba-dong.html                     # Trang Biển Ba Động
├── chua-ang.html                         # Trang Chùa Âng
├── con-phung.html                        # Trang Cồn Phụng
├── cu-lao-an-binh.html                   # Trang Cù Lao An Bình
├── lo-gach-mang-thit.html                # Trang Lò gạch Mang Thít
├── nha-co-cai-cuong.html                 # Trang Nhà cổ Cai Cường
├── van-thanh-mieu.html                   # Trang Văn Thánh Miếu
├── khu-luu-niem-Nguyen-Dinh-Chieu.html   # Trang Khu lưu niệm Nguyễn Đình Chiểu
│
├── bai-viet.html                         # Trang bài viết
├── bai-viet-cu-lao-an-binh.html
├── bai-viet-nha-co-cai-cuong.html
├── huong-vi-mien-tay.html
├── kinh-nghiem-du-lich.html
├── kham-pha-net-dep-van-hoa-mtay.html
│
└── README.md                           

## 4. TIẾN ĐỘ THỰC HIỆN 📅
Tuần	Thời gian	Nội dung	Trạng thái
1	12/10/2026 – 18/10/2026	Khảo sát các địa điểm du lịch tại Vĩnh Long sau sáp nhập; thu thập thông tin, hình ảnh và xác định yêu cầu, chức năng chính của website.	✅ Hoàn thành
2	02/11/2026 – 08/11/2026	Xây dựng cấu trúc website; thiết kế giao diện các trang chính, chuẩn bị nội dung và dữ liệu địa điểm du lịch.	✅ Hoàn thành
3	23/11/2026 – 29/11/2026	Phát triển các trang nội dung, xây dựng chức năng tìm kiếm, lọc địa điểm và hoàn thiện giao diện website.	✅ Hoàn thành
4	14/12/2026 – 20/12/2026	Hoàn thiện các chức năng còn lại, kiểm thử, chỉnh sửa giao diện và hoàn thiện báo cáo đồ án.	🔄 Đang hoàn thiện
Kết quả tuần 1
- Khảo sát và tìm hiểu các địa điểm du lịch thuộc địa bàn tỉnh Vĩnh Long sau sáp nhập, bao gồm Vĩnh Long, Bến Tre và Trà Vinh trước đây.
- Thu thập thông tin, hình ảnh và nội dung giới thiệu các địa điểm du lịch để làm dữ liệu cho website.
- Phân loại địa điểm theo các nhóm như sinh thái – miệt vườn, văn hóa – lịch sử, làng nghề, tâm linh và du lịch cộng đồng.
- Xác định các chức năng chính của website gồm trang chủ, tìm kiếm địa điểm, khám phá, xem thông tin chi tiết và bản đồ.
- Xác định công nghệ dự kiến sử dụng gồm HTML, CSS và JavaScript.
Kết quả tuần 2
- Xây dựng cấu trúc website với các trang chính: Trang chủ, Tìm kiếm, Khám phá, Bản đồ, Blog du lịch và Giới thiệu.
- Tạo các trang HTML và bố trí nội dung cơ bản cho từng trang.
- Thiết kế giao diện website theo chủ đề du lịch miền Tây, lựa chọn màu sắc, hình ảnh và bố cục phù hợp.
- Chuẩn bị dữ liệu và nội dung giới thiệu cho các địa điểm như Chùa Âng, Cù Lao An Bình, Nhà cổ Cai Cường, Biển Ba Động và Văn Thánh Miếu.
- Xây dựng các trang chi tiết địa điểm để trình bày hình ảnh, địa chỉ và thông tin giới thiệu.
Kết quả tuần 3
- Hoàn thiện và bổ sung nội dung cho các trang giới thiệu địa điểm du lịch.
- Xây dựng chức năng tìm kiếm địa điểm theo từ khóa bằng JavaScript.
- Xây dựng chức năng lọc địa điểm theo loại hình du lịch và khu vực.
- Bổ sung chức năng hiển thị thông tin chi tiết của từng địa điểm.
- Xây dựng giao diện bản đồ nhằm hỗ trợ người dùng xác định vị trí các điểm du lịch.
- Tiếp tục chỉnh sửa giao diện, bố cục và cách hiển thị nội dung để website dễ sử dụng hơn.

## 5. HƯỚNG DẪN CÀI ĐẶT (INSTALLATION GUIDE)

### 5.1. Yêu cầu hệ thống

- Máy tính có trình duyệt web.
- Visual Studio Code hoặc trình soạn thảo mã nguồn tương đương.
- Có đầy đủ thư mục và tệp mã nguồn của dự án.
- Kết nối Internet đối với những tài nguyên được tải từ bên ngoài.

### 5.2. Các bước cài đặt và chạy website

**Bước 1: Tải mã nguồn**

Sao chép hoặc giải nén thư mục dự án Vĩnh Long Travel về máy tính.

**Bước 2: Mở dự án**

Khởi động Visual Studio Code, chọn File → Open Folder và mở thư mục chứa mã nguồn.

**Bước 3: Kiểm tra cấu trúc**

Đảm bảo các thư mục CSS, Images, JS và các tệp HTML được giữ nguyên vị trí.

**Bước 4: Chạy website**

Mở file `index.html`, nhấn chuột phải và chọn Open with Live Server nếu đã cài tiện ích Live Server. Ngoài ra, có thể mở trực tiếp file bằng trình duyệt.

**Bước 5: Sử dụng website**

Truy cập các chức năng thông qua thanh điều hướng trên trang chủ.

### 5.3. Lưu ý

- Không tự ý di chuyển các thư mục tài nguyên.
- Kiểm tra đường dẫn hình ảnh, CSS và JavaScript khi chỉnh sửa.
- Kiểm tra lại website trên trình duyệt sau khi cập nhật mã nguồn.

## 6. PHẠM VI VÀ HƯỚNG PHÁT TRIỂN

### 6.1. Phạm vi dự án

Website tập trung giới thiệu và hỗ trợ tìm kiếm các địa điểm du lịch trên địa bàn tỉnh Vĩnh Long sau sáp nhập. Các nội dung chính bao gồm trang chủ, tìm kiếm, khám phá, chi tiết địa điểm, bản đồ, blog và giới thiệu.

### 6.2. Hướng phát triển

- Bổ sung thêm các địa điểm du lịch mới.
- Cập nhật thông tin và hình ảnh các điểm đến.
- Cải thiện khả năng tìm kiếm và lọc địa điểm.
- Hoàn thiện giao diện trên điện thoại và máy tính bảng.
- Tiếp tục phát triển các chức năng tương tác và trải nghiệm người dùng.