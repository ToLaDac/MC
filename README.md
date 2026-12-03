# Website MC Huyền Trang

Website giới thiệu MC/VJ Nguyễn Huyền Trang, gồm các phần: giới thiệu, lĩnh vực dẫn chương trình, thành tích, chương trình đã dẫn (có lọc theo danh mục), thư viện ảnh (xem phóng to), video, báo chí và form đặt lịch MC.

Nội dung nằm trong thư mục `content/*.json` và sửa được qua **trang quản trị `/admin`**, không cần biết code.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html`, `style.css`, `script.js` | Giao diện website |
| `content/` | Toàn bộ chữ, danh sách sự kiện, ảnh, video (JSON) |
| `images/uploads/` | Ảnh |
| `admin/` | Trang quản trị (Sveltia CMS) |
| `netlify.toml` | Cấu hình Netlify |

## 1. Đưa website lên Netlify (làm 1 lần)

1. Đăng nhập https://app.netlify.com bằng GitHub.
2. **Add new project → Import an existing project → GitHub** → chọn repo **MC**.
3. Để trống *Build command*, *Publish directory* để `.` → **Deploy**.
4. Đổi tên miền con: **Project configuration → Change project name** (ví dụ `mc-huyentrang` → `https://mc-huyentrang.netlify.app`).

Form **Đặt lịch MC** dùng Netlify Forms: tin nhắn của khách nằm ở mục **Forms** trên Netlify. Muốn nhận email thông báo: **Project configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification**.

## 2. Dùng trang quản trị `/admin`

Vào `https://<ten-website>.netlify.app/admin/`.

**Đăng nhập bằng token (đơn giản nhất):**
1. Trên GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. *Repository access*: chọn **Only select repositories → MC**. *Permissions → Contents*: **Read and write**.
3. Copy token, vào `/admin`, bấm **Sign In with Token** và dán token vào.

**(Tuỳ chọn) Nút “Sign In with GitHub”:** tạo GitHub OAuth App với *Authorization callback URL* là `https://api.netlify.com/auth/done`, rồi vào Netlify **Project configuration → Access & security → OAuth → Install provider → GitHub**, dán Client ID và Client Secret.

Người sửa nội dung cần có quyền ghi vào repo (chủ repo, hoặc được mời trong **Settings → Collaborators**).

Mỗi lần bấm **Save**, nội dung được lưu vào GitHub và Netlify tự cập nhật website sau khoảng 1 phút.

## Chạy thử trên máy

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000. Không mở trực tiếp file `index.html`, vì trình duyệt sẽ chặn việc đọc `content/*.json`.
