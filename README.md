# Ôn thi trắc nghiệm môn Toán THPT

Bản thử nghiệm (V1): giáo viên đăng nhập để nạp, sửa, xem và xóa đề thi; học sinh không cần đăng nhập, có đồng hồ đếm ngược, chấm điểm và xem đáp án. Hỗ trợ 3 dạng: nhiều lựa chọn, đúng sai, trả lời ngắn. Hiển thị LaTeX bằng MathJax.

## Chạy thử trên máy tính
Yêu cầu Python 3.10+.

Windows PowerShell:
```powershell
$env:TEACHER_PASSWORD="mat-khau-manh"
python server.py
```
Linux/macOS:
```bash
export TEACHER_PASSWORD="mat-khau-manh"
python3 server.py
```
Mở http://localhost:8000. Cấu trúc đề lưu ở exams.json; nạp/xuất JSON trong giao diện giáo viên.

**Chú ý:** Phiên bản thử nghiệm, chưa được kiểm thử và gia cố an ninh cho môi trường công khai. Không đưa mật khẩu lên GitHub. Để sử dụng Internet cần máy chủ chạy Python, HTTPS, HTTPS_COOKIE=1, chống dò mật khẩu, lưu trữ bền vững, sao lưu, kiểm thử và bảo vệ dữ liệu. GitHub Pages không chạy được API Python. Đáp án chuyển xuống trình duyệt phục vụ luyện tập, không phù hợp cho thi cần bảo mật đề.
