# Giải phẫu code nguồn BMAD (Source Code Anatomy)

Để hiểu sâu về "cỗ máy" BMAD, chúng ta sẽ mổ xẻ cấu trúc của 3 loại file cốt lõi: **Workflow**, **Step**, và **Task**.

## 1. Workflow File (`workflow.md`/`.yaml`)
Đây là **Tổng công trình sư**. Nó định nghĩa toàn bộ luồng đi của một công việc lớn.

**Ví dụ:** `_bmad/bmm/workflows/1-analysis/create-product-brief/workflow.md`

### Cấu trúc giải phẫu:
1.  **Frontmatter (Metadata)**:
    ```yaml
    ---
    name: create-product-brief  # Tên định danh
    description: ...            # Mô tả cho AI Agent biết khi nào dùng
    web_bundle: true            # Có cần nối mạng không?
    ---
    ```
2.  **Architecture**:
    *   Khai báo phương pháp thực thi (ví dụ: `Micro-file architecture`).
    *   Quy định nguyên tắc: "Không được đọc trước file bước sau", "Phải đợi user input".
3.  **Initialization**:
    *   Load file cấu hình (`config.yaml`).
    *   Định nghĩa các biến môi trường (`project_name`, `date`).
4.  **Routing logic**:
    *   "Bắt đầu bằng việc đọc file `steps/step-01-init.md`."

👉 **Ý nghĩa**: File này không chứa hướng dẫn chi tiết từng bước, nó chỉ là "Bản đồ chỉ đường" để Agent biết phải load file nào tiếp theo.

---

## 2. Step File (`steps/step-xx-name.md`)
Đây là **Tờ hướng dẫn thi công**. Mỗi file này tương ứng với một hành động cụ thể.

**Ví dụ:** `step-01-init.md`

### Cấu trúc giải phẫu:
1.  **File References**:
    *   `nextStepFile`: Báo cho Agent biết bước sau là file nào (`step-02-vision.md`).
    *   `outputFile`: Kết quả sẽ ghi vào đâu.
2.  **Mandatory Execution Rules**:
    *   Những luật "thép" Agent không được vi phạm (ví dụ: "Không được tự bịa nội dung").
3.  **Sequence of Instructions** (Phần quan trọng nhất):
    *   Liệt kê trình tự 1-2-3 Agent phải làm.
    *   Ví dụ: "Kiểm tra xem file output có tồn tại chưa? Nếu có thì chuyển sang mode Continue".
    *   Ví dụ: "Hỏi user câu hỏi này...".
4.  **System Success/Failure Metrics**:
    *   Định nghĩa thế nào là thành công (để Agent tự đánh giá).

👉 **Ý nghĩa**: Đây là nơi chứa "trí thông minh" thực sự. Các prompt engineering xịn nhất nằm ở đây.

---

## 3. Task File (`tasks/name.md` hoặc `.xml`)
Đây là **Công cụ chuyên biệt** (Utility). Nó làm một việc nhỏ, cụ thể và có thể được gọi từ nhiều workflow khác nhau.

**Ví dụ:** `_bmad/core/tasks/help.md`

### Cấu trúc giải phẫu:
1.  **Standalone Config**:
    *   `standalone: true` -> Có thể chạy độc lập không cần Workflow lớn.
2.  **Logic Logic**:
    *   Chứa thuật toán logic (viết bằng ngôn ngữ tự nhiên).
    *   Ví dụ trong `help.md`: "Scan toàn bộ folder, đọc file CSV, so sánh với input của user để đoán họ cần giúp gì".

👉 **Ý nghĩa**: Giống như các hàm (function) trong lập trình (`utils.js`).

---

## Tóm tắt sự khác biệt

| Loại file | Vai trò | So sánh với Code |
| :--- | :--- | :--- |
| **Workflow** | Quản lý luồng, định tuyến | `main.js` hoặc `AppRouter` |
| **Step** | Thực thi chi tiết từng bước | `Component.js` hoặc `Page.js` |
| **Task** | Công cụ hỗ trợ dùng chung | `utils.js` hoặc `Helper.js` |

Hiểu cấu trúc này, bạn hoàn toàn có thể **tự viết Workflow riêng** cho mình (Custom Workflow) bằng cách copy cấu trúc của họ và thay đổi phần Instruction.
