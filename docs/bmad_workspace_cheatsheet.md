# Cheatsheet: Sử dụng không gian làm việc BMAD

Dưới đây là các nguyên tắc "Vàng" để làm việc hiệu quả và không làm hỏng cấu trúc dự án.

## 1. Nơi bạn làm việc (Product Space)
👉 **Thư mục gốc (Root)**: `e:/PROJECT_BMAD/bmad-core/`

*   **Nên làm**:
    *   Tạo file ghi chú thô của bạn (ví dụ: `my_notes.txt`, `ideas.md`).
    *   Tạo file code nguồn của dự án (nếu bạn tự code thêm).
*   **Không nên**:
    *   Tự ý sửa file trong `_bmad/` (Đây là mã nguồn của AI Agent).

## 2. Nơi lấy kết quả (Delivery Space)
👉 **Thư mục Output**: `e:/PROJECT_BMAD/bmad-core/_bmad-output/`

*   **Quy tắc bất di bất dịch**:
    1.  **AI chỉ ghi vào đây**: Mọi tài liệu (Brief, PRD, Code) do BMAD tạo ra đều nằm trong này.
    2.  **Bạn hãy Move (Di chuyển)**: Nếu bạn thấy một file PRD đã chuẩn, hãy **COPY** hoặc **MOVE** nó ra thư mục gốc hoặc thư mục docs riêng của bạn.
    *   *Tại sao?* Để lần sau AI chạy lại, nó không ghi đè mất các chỉnh sửa thủ công của bạn.

## 3. Quy trình chuẩn (Workflow)

**Bước 1: Input (Bạn ra lệnh)**
Gõ lệnh vào terminal.
> `bmad-bmm-create-brief`

**Bước 2: Process (AI làm việc)**
AI sẽ tạo file nháp trong `_bmad-output`.

**Bước 3: Review & Finalize (Chốt)**
*   Mở file trong `_bmad-output`.
*   Nếu chưa ưng: Chạy lệnh edit (`bmad-bmm-prd -e`) hoặc yêu cầu AI sửa.
*   Nếu đã ưng: **Di chuyển file đó ra ngoài** (ví dụ: tạo folder `/docs/prd-v1.md`).

## 4. Các thư mục cần tránh ⛔
*   `_bmad/core`: Đừng sửa gì ở đây.
*   `_bmad/bmm`: Đừng sửa gì ở đây (trừ khi bạn muốn đổi quy trình làm việc).

## Tóm lại
*   **Nhập lệnh** -> Terminal.
*   **Xem kết quả** -> `_bmad-output`.
*   **Lưu trữ lâu dài** -> Di chuyển file ra khỏi `_bmad-output`.
