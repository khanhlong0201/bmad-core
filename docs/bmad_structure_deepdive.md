# Cấu trúc Dự án BMAD: Cái gì & Tại sao?

Bạn đã hỏi một câu rất hay: *Tại sao BMAD lại cấu hình các thư mục như vậy?*

Đây không phải là ngẫu nhiên. Cấu trúc của BMAD đi theo triết lý kiến trúc **"Separation of Concerns"** (Tách biệt các mối quan tâm) để đảm bảo AI và Con người không "giẫm chân" lên nhau.

Dưới đây là giải phẫu chi tiết:

## 1. `_bmad` (The Engine - Bộ máy)
Đây là "vùng cấm" (Read-only) chứa toàn bộ trí tuệ của hệ thống. Bạn không nên sửa file trong này trừ khi bạn muốn thay đổi cách AI hoạt động.

*   **Tại sao lại có `_` ở đầu?**: Để báo hiệu đây là thư mục hệ thống (giống như `_next` trong Next.js hay `.git`). Các công cụ tìm kiếm code thường sẽ bỏ qua thư mục này.
*   **`_bmad/core`**: Chứa các công cụ nền tảng (Brainstorming, Help, Indexing). Đây là các năng lực cơ bản mà dự án nào cũng cần.
*   **`_bmad/bmm`**: Chứa "Bộ não quản lý" (Business Method). Tại sao tách riêng? Vì phương pháp quản lý (Agile/Waterfall) có thể thay đổi tùy dự án, tách ra giúp BMAD linh hoạt hơn.
*   **`_bmad/_config`**: Chứa file cấu hình tập trung (`agent-manifest.csv`, `workflow-manifest.csv`). AI sẽ đọc các file này để biết nó có quyền năng gì.

## 2. `_bmad-output` (The Output - Kho thành phẩm)
Đây là nơi AI "trả hàng" cho bạn.

*   **Tại sao tách riêng Output?**:
    1.  Để tránh việc AI ghi đè nhầm lên code nguồn của bạn.
    2.  Để dễ dàng quản lý phiên bản tài liệu (Documentation Versioning).
*   **Cấu trúc bên trong**:
    *   `planning_artifacts`: Chứa Brief, PRD, Diagrams. (Dành cho BA/PM).
    *   `implementation_artifacts`: Chứa Code, Test plans. (Dành cho Dev).

## 3. Thư mục gốc (Root Directory)
Đây là không gian làm việc của bạn.

*   Các file `.md` (Markdown): BMAD ưu tiên dùng Markdown làm ngôn ngữ giao tiếp chính giữa Người và AI vì nó nhẹ, dễ đọc, và kiểm soát phiên bản (Git) tốt.
*   **Tại sao không dùng Word/Excel?**: Vì AI (LLM) đọc/hiểu văn bản thuần (text) tốt hơn nhiều so với binary file. Markdown giúp AI hiểu ngữ cảnh dự án chính xác nhất.

## Tóm lại: Triết lý "Code-First Management"

BMAD được thiết kế để biến **Quản lý dự án** thành **Code**:
1.  Quy trình (Workflow) là Code (`.yaml`/`.md` trong `_bmad`).
2.  Yêu cầu (Requirements) là Code (Markdown trong `_bmad-output`).
3.  Nhân sự (Agents) là Code (Config trong `_config`).

Điều này giúp bạn quản lý dự án phần mềm bằng chính tư duy của dân kỹ thuật: **Modular**, **Version Control**, và **Automated**.
