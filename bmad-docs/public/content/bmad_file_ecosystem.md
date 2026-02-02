# Hệ sinh thái File trong BMAD (Phần mở rộng)

Bạn rất tinh ý! Ngoài 3 loại file "điều khiển" (Workflow, Step, Task), BMAD còn sử dụng một hệ thống các file "nguyên liệu" (Templates & Data) rất quan trọng để tạo ra sản phẩm.

Dưới đây là các loại file còn lại mà bạn thấy:

## 4. Template File (`*.template.md`)
Đây là **Khuôn mẫu**. Khi AI viết tài liệu cho bạn, nó không viết từ trang trắng, mà nó điền vào các mẫu này.

**Vị trí:** Thường nằm cạnh workflow hoặc trong folder `templates`.
**Ví dụ:**
*   `product-brief.template.md`: Mẫu hồ sơ sản phẩm.
*   `research.template.md`: Mẫu báo cáo nghiên cứu.
*   `prd-template.md`: Mẫu PRD chuẩn (gồm các mục User Stories, Functional Req...).

👉 **Tại sao quan trọng?**: Chất lượng tài liệu đầu ra đẹp hay xấu là do cái Form này. Bạn có thể sửa file Template để AI xuất ra format đúng ý công ty bạn (ví dụ: thêm Logo, đổi tiêu đề).

## 5. Data/Context File
Đây là **Bộ nhớ đệm** hoặc **Dữ liệu mẫu**.

**Ví dụ:** `_bmad/bmm/data/project-context-template.md`
*   File này chứa thông tin bối cảnh chung của dự án (Tên dự án, Tech stack đang dùng, Quy tắc code).
*   Mọi Agent khi chạy đều sẽ đọc file này để "hiểu" dự án của bạn mà không cần bạn nhắc lại.

## 6. Config File (`*.yaml`, `*.csv`)
Tuy không phải Markdown, nhưng chúng là xương sống.
*   `agent-manifest.csv`: Danh sách nhân viên (Ai tên là Analyst, ai là Dev...).
*   `module-help.csv`: Danh sách lệnh (Command) mà tôi vừa liệt kê cho bạn.

---

## TỔNG KẾT: Sơ đồ luồng dữ liệu (Data Flow)

Để bạn hình dung cách các file này phối hợp với nhau:

1.  **Workflow** (`.md`) điều phối.
2.  **Step** (`.md`) ra lệnh cho AI.
3.  AI lấy **Template** (`.template.md`) làm khung.
4.  AI đọc **Data** (`data/*.md`) lấy thông tin.
5.  AI bơm nội dung vào -> Tạo ra **Output** (`_bmad-output/*.md`).

Tất cả là một dây chuyền lắp ráp (Assembly Line) hoàn chỉnh bằng văn bản!
