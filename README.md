# Locket Seller Web

## Chạy trên Windows
1. Cài Node.js 20 trở lên.
2. Giải nén project, mở thư mục bằng VS Code.
3. Mở Terminal:
   ```bash
   npm install
   ```
4. Sao chép `.env.example` thành `.env`.
5. Điền API key MỚI vào `LOCKET_API_KEY` trong `.env`.
6. Chạy:
   ```bash
   npm run dev
   ```
7. Mở địa chỉ Vite hiện trong terminal (thường là http://localhost:5173).

## Build / chạy production
```bash
npm run build
npm start
```
Đưa lên hosting Node.js có hỗ trợ biến môi trường. Không dùng hosting static-only nếu muốn giữ API key an toàn.

## Bảo mật và giới hạn bản mẫu
- API key chỉ nằm ở backend `.env`, tuyệt đối không đưa vào `src/`.
- Key đã từng gửi nguyên văn trong chat nên hãy thu hồi và tạo key mới.
- API docs tại `/docs` trả 401 khi kiểm tra không có quyền; vì vậy giao diện dùng các endpoint và trường dữ liệu theo tài liệu bạn đã cung cấp. Có thể cần chỉnh mapping khi nhận schema JSON chính thức.
- Đăng nhập/phân quyền Admin, lưu dữ liệu người dùng, VietQR webhook và DNS/mobileconfig chưa được triển khai đầy đủ; cần xác nhận schema API và cơ chế xác thực Admin trước khi đưa vào vận hành thật.
- Không có thông tin đăng nhập mặc định. Không công khai website trước khi thêm authentication và phân quyền server-side.
