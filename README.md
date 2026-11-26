# Fishing World MMO v0.2

Game câu cá MMO 2D phong cách hoạt hình, React + TypeScript + Node.js + Express + Socket.IO + PostgreSQL + Prisma.

## Tính năng trong bản này
- Đăng ký/đăng nhập bằng tài khoản và mật khẩu; mật khẩu băm bcrypt; JWT 7 ngày.
- Bốn hồ câu có cấp mở khóa và danh sách cá riêng: Hồ Rừng Xanh, Biển San Hô, Hồ Băng Giá, Hồ Nguyệt Ảnh.
- Hai loại tiền: vàng và kim cương. Cá huyền thoại/thần thoại có thể thưởng kim cương.
- Câu cá được xử lý ở server; tiêu hao mồi và độ bền; XP, cấp độ và nhiệm vụ cập nhật.
- Cần câu, sửa độ bền, cửa hàng và ghép nâng cấp mồi theo bậc, kho cá, bán cá, chợ người chơi.
- Mua bán chợ trong transaction và khóa tin đăng bằng updateMany để tránh mua trùng.
- Thời tiết tự đổi riêng từng hồ mỗi 30 phút.
- BXH vàng, kim cương, số cá, cá nặng nhất.
- Socket.IO xác thực JWT; thông báo câu cá và thay đổi thời tiết.
- Nhận thưởng nhiệm vụ hằng ngày.

## Yêu cầu
- Node.js 20+
- PostgreSQL 14+

## Chạy local
1. Tạo database PostgreSQL tên `fishing_mmo`.
2. Backend:
   ```bash
   cd server
   cp .env.example .env
   # Sửa DATABASE_URL và đặt JWT_SECRET ngẫu nhiên >= 32 ký tự
   npm install
   npx prisma generate
   npx prisma db push
   npm run dev
   ```
3. Frontend ở terminal khác:
   ```bash
   cd client
   npm install
   npm run dev
   ```
4. (Tuỳ chọn) Tạo `client/.env` với `VITE_API_URL=http://localhost:3001` nếu API chạy ở địa chỉ khác.
5. Mở `http://localhost:5173`.

## API chính
- `POST /api/auth/register` `{ username, password }`
- `POST /api/auth/login` `{ username, password }`
- Các API người chơi yêu cầu `Authorization: Bearer <token>`.
- `GET /api/state`, `GET /api/lakes`
- `POST /api/fish/cast` `{ lakeId, baitType }`
- `GET /api/fish/inventory`, `POST /api/fish/sell` `{ id }`
- `POST /api/rod/upgrade`, `POST /api/rod/repair`, `POST /api/bait/buy`, `POST /api/bait/upgrade`
- `GET /api/market`, `POST /api/market/list`, `POST /api/market/:id/buy`
- `GET /api/leaderboard?type=weight|count|gold|diamonds`
- `GET /api/quests`, `POST /api/quests/:key/claim`

## Lưu ý triển khai production
Đây là bản phát triển tiếp theo (MVP), chưa phải hệ thống sẵn sàng public. Trước khi phát hành cần bổ sung HTTPS, rate limit cho đăng nhập/câu cá, xác minh email hoặc khôi phục mật khẩu, refresh-token/session revoke, log kiểm toán, migration có kiểm soát, test tích hợp, chống bot, chính sách giao dịch/chống lạm phát và giám sát vận hành. Cấu hình CORS `CLIENT_ORIGIN` chính xác. Không đưa JWT secret hoặc DATABASE_URL lên client. Socket.IO hiện phát sự kiện câu cá công khai tới tất cả người đang kết nối; có thể chuyển sang room theo hồ khi triển khai nhiều shard.
