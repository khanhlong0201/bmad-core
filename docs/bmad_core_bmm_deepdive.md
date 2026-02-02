# Phẫu thuật chi tiết: CORE vs BMM

Bạn muốn biết chính xác "ruột gan" của 2 thư mục quan trọng nhất này có gì? Đây là bản đồ chi tiết.

## 1. `_bmad/core` (Hộp dụng cụ đa năng)
Đây là nơi chứa các công cụ hỗ trợ chung, không phụ thuộc vào quy trình phần mềm (SDLC). Dù bạn làm dự án gì (viết sách, làm marketing, hay code phần mềm), bạn đều có thể dùng các tool này.

**Bên trong có gì?**
*   **`workflows/brainstorming`**: Quy trình bão não, tìm ý tưởng.
*   **`workflows/party-mode`**: Chế độ "hội nghị bàn tròn" nơi các AI tự thảo luận với nhau.
*   **`tasks/editorial-review`**: Các tool kiểm tra văn phong, lỗi chính tả.
*   **`tasks/index-docs`**: Tool đánh mục lục tự động cho tài liệu.

👉 **Ví von**: Đây là hộp bút chì, tẩy, thước kẻ. Ai cũng cần dùng.

## 2. `_bmad/bmm` (Quy trình sản xuất phần mềm)
**BMM = Business Method for BMad.**
Đây là nơi chứa quy trình sản xuất phần mềm chuyên nghiệp, được chia theo các "Dây chuyền sản xuất" (Phase).

**Bên trong có gì? (Chia theo thư mục)**

### 🔍 `1-analysis` (Giai đoạn Phân tích - Của BA/Analyst)
*   `research`: Nghiên cứu thị trường/công nghệ.
*   `create-product-brief`: Lập hồ sơ định hướng sản phẩm.

### 📝 `2-plan-workflows` (Giai đoạn Lập kế hoạch - Của PM/Product Owner)
*   `create-prd`: Tạo tài liệu yêu cầu (Product Requirements Document).
*   `create-ux-design`: Thiết kế trải nghiệm người dùng.

### 🏗️ `3-solutioning` (Giai đoạn Giải pháp - Của Architect)
*   `create-architecture`: Thiết kế kiến trúc hệ thống.
*   `create-epics-and-stories`: Chia nhỏ yêu cầu thành các nhiệm vụ (Jira ticket).

### 💻 `4-implementation` (Giai đoạn thi công - Của Dev/Scrum Master)
*   `sprint-planning`: Lập kế hoạch Sprint.
*   `create-story`: Code từng Story cụ thể.
*   `code-review`: Review code.

### ⚡ `bmad-quick-flow` (Quy trình tắt)
*   Dành cho lúc bạn muốn làm nhanh, bỏ qua các bước rườm rà (ví dụ: `quick-spec`, `quick-dev`).

### 🎨 `excalidraw-diagrams` (Vẽ vời)
*   Chứa các quy trình vẽ tự động: `create-flowchart`, `create-wireframe`.

👉 **Ví von**: Đây là dây chuyền nhà máy. Bạn phải đi từ Thiết kế -> Khuôn mẫu -> Đúc -> Lắp ráp.

## Tại sao lại chia như vậy?

1.  **Tái sử dụng (Reusability)**: `core` có thể mang sang dự án khác (kể cả không phải phần mềm). `bmm` chỉ dành cho phần mềm.
2.  **Chuyên môn hóa (Specialization)**: Mỗi thư mục con trong `bmm` tương ứng với một vai trò (Role) ngoài đời thật (Analyst, PM, Dev). Điều này giúp AI "nhập vai" sâu sắc hơn.
3.  **Dễ nâng cấp**: Nếu BMAD muốn cập nhật quy trình Scrum mới, họ chỉ cần update folder `4-implementation` mà không ảnh hưởng đến phần Research.
