# 🎮 Game Vui Học

Game giáo dục giúp trẻ em học và giải toán với nhiều độ khó khác nhau.

## ✨ Tính năng

### **4 Độ khó:**

| Độ khó | Phép toán | Phạm vi | Thời gian | Kiểu câu hỏi |
|--------|-----------|---------|-----------|--------------|
| **Easy** | +, - | 0-30 | 10 phút (60s/câu) | Điền kết quả |
| **Medium** | +, - | 0-30 | 8 phút (48s/câu) | Điền kết quả/toán tử/toán hạng |
| **High** | +, -, *, / | 0-50 | 10 phút (60s/câu) | Điền kết quả |
| **Advance** | +, -, *, / | 0-50 | 8 phút (48s/câu) | Điền kết quả/toán tử/toán hạng |

### **Tính năng chính:**
- ⏱️ Đồng hồ đếm ngược tổng thể
- ⏰ Timer riêng cho từng câu hỏi (tự động chuyển câu khi hết giờ)
- 🏆 Hệ thống chấm điểm và lời khen cá nhân hóa
- 🎨 Giao diện đẹp mắt với gradient backgrounds
- 📱 Responsive design, hoạt động tốt trên mobile
- ⌨️ Auto focus vào ô input
- 🔄 Điều hướng giữa các câu hỏi

## 🚀 Development

### Cài đặt

```bash
npm install
```

### Chạy ứng dụng

```bash
npm start
```

Mở [http://localhost:3000](http://localhost:3000) để xem trong trình duyệt.

### Build production

```bash
npm run build
```

## 🐳 Docker Deployment

### Quick Start (Recommended)

1. **Khởi động Docker Desktop**

2. **Chạy script tự động:**
```bash
chmod +x deploy.sh
./deploy.sh
```

3. **Truy cập ứng dụng:**
- Mở trình duyệt: http://gamevuihoc.dev

### Manual Docker Commands

```bash
# Build và chạy với Docker Compose
docker compose up -d --build

# Xem logs
docker compose logs -f

# Dừng ứng dụng
docker compose down

# Restart
docker compose restart
```

### Cấu hình domain (nếu chưa tự động)

Thêm dòng sau vào `/etc/hosts`:
```bash
sudo nano /etc/hosts
```

Thêm:
```
127.0.0.1 gamevuihoc.dev
```

**Xem hướng dẫn chi tiết tại:** [DOCKER_DEPLOY.md](./DOCKER_DEPLOY.md)

## 🛠 Công nghệ

- **Frontend:** React 18
- **Language:** TypeScript
- **Routing:** React Router v6
- **Styling:** CSS3 with animations
- **Build Tool:** Create React App
- **Deployment:** Docker + Nginx

## 📁 Cấu trúc Project

```
gamevuihoc/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── HomePage.tsx       # Trang chủ với menu chọn độ khó
│   │   ├── HomePage.css
│   │   ├── GamePage.tsx       # Trang game chính
│   │   └── GamePage.css
│   ├── App.tsx                # Main app với routing
│   ├── index.tsx              # Entry point
│   └── index.css              # Global styles
├── Dockerfile                 # Docker configuration
├── docker-compose.yml         # Docker Compose configuration
├── nginx.conf                 # Nginx server configuration
└── deploy.sh                  # Auto deployment script

## 📝 License

MIT

## 👨‍💻 Author

khoaha88
