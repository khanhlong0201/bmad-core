# Bộ Kit Thuyết Trình BMAD cho team BA (10 người)

Chúc mừng bạn! Việc giới thiệu công nghệ mới cho team là một bước đi của Leader.
Dưới đây là kịch bản chi tiết để bạn có một buổi trình bày "thần sầu".

---

## PHẦN 1: Kịch bản Thuyết trình (Slide Storyboard)
**Thời lượng:** 45-60 phút.

### 1. Mở đầu: "Chúng ta đang không làm việc một mình" (5 phút)
*   **Hook**: "Mất bao lâu để viết xong một cái PRD 20 trang? 3 ngày? 1 tuần?"
*   **Giới thiệu BMAD**: "Hôm nay tôi giới thiệu với mọi người 5 đồng nghiệp mới. Họ không bao giờ ngủ, gõ phím nhanh hơn tôi và bạn cộng lại."
*   **Showcase**: Chiếu slide giới thiệu 5 Agent (Mary, John, Winston...) - Dùng thông tin trong file `bmad_cool_features.md`.

### 2. Nỗi đau của BA & Giải pháp BMAD (10 phút)
*   **Vấn đề**:
    *   Nghiên cứu thị trường rời rạc (Google loạn xạ).
    *   Template PRD mỗi người một kiểu.
    *   Vẽ Flowchart mất thời gian chỉnh ô, chỉnh dòng.
*   **Giải pháp**:
    *   BMAD chuẩn hóa quy trình bằng **Workflow**.
    *   Input: Ý tưởng thô -> Output: PRD chuẩn chỉnh.

### 3. Live Demo: "Từ Ý tưởng đến Tài liệu trong 10 phút" (15 phút - QUAN TRỌNG NHẤT)
*Hãy mở Terminal lên và demo trực tiếp. Đừng dùng slide đoạn này.*

*   **Kịch bản Demo**: Lấy ví dụ vui: *"Làm app Tinder cho Thú cưng"*.
*   **Bước 1 - Nghiên cứu**:
    *   Gõ: `bmad-bmm-research`
    *   Chọn: Market Research.
    *   Chỉ cho team thấy AI tự search Google tìm đối thủ cạnh tranh như thế nào.
*   **Bước 2 - Lên Brief**:
    *   Gõ: `bmad-bmm-create-brief`
    *   Trả lời vài câu hỏi của Agent Mary.
    *   Mở file kết quả trong `_bmad-output`. **WOW moment** là ở đây: Một file Brief định dạng đẹp, văn phong chuyên nghiệp hiện ra.
*   **Bước 3 - Vẽ hình (Excalidraw)**:
    *   Gõ: `bmad-bmm-create-excalidraw-flowchart`
    *   Mô tả: "User đăng ký -> Chụp ảnh chó mèo -> Quẹt trái/phải -> Match".
    *   Mở file kết quả lên cho mọi người thấy sơ đồ khối tự động.

### 4. Hướng dẫn sử dụng cho Team (10 phút)
*   Giải thích quy tắc thư mục (Dùng file `bmad_workspace_cheatsheet.md` tôi đã làm).
*   Nhấn mạnh: **"AI làm nháp, BA là người duyệt"**. Đừng phó mặc tất cả cho AI.

### 5. Q&A (Hỏi đáp)

---

## PHẦN 2: Handout (Tài liệu phát tay cho Team)

*Copy đoạn dưới này gửi email/Slack cho team sau buổi họp.*

***

### 🚀 BMAD Guideline for BA Team

Chào mọi người, đây là hướng dẫn nhanh để bắt đầu với BMAD.

#### 1. Cài đặt tư duy (Mindset)
BMAD là **Trợ lý**, không phải người thay thế.
*   Nó giúp: Viết nháp, Research số liệu, Format văn bản, Vẽ sơ đồ.
*   Bạn giúp: Thẩm định nghiệp vụ, Sáng tạo, Ra quyết định.

#### 2. Top 04 Lệnh "Kiếm cơm" cho BA
Chỉ cần nhớ 4 lệnh này là đủ làm việc:

| Mục đích | Lệnh (Command) | Khi nào dùng? |
| :--- | :--- | :--- |
| **Bí ý tưởng / Tìm thông tin** | `bmad-bmm-research` | Đầu dự án. Cần số liệu thị trường để chém gió với khách hàng. |
| **Chốt phạm vi dự án** | `bmad-bmm-create-brief` | Khi sếp đưa một ý tưởng mơ hồ "Em làm cái gì giống Grab nhé". |
| **Viết tài liệu chi tiết** | `bmad-bmm-prd` | Khi cần tài liệu để bàn giao cho Dev. |
| **Vẽ quy trình** | `bmad-bmm-create-excalidraw-flowchart` | Thay vì hì hục vẽ Visio/Draw.io. |

#### 3. Quy tắc "Sống còn"
1.  **Output ở đâu?**: Tất cả file AI đẻ ra nằm trong `_bmad-output`.
2.  **Lưu trữ**: Thấy file ngon -> **MOVE** ngay sang folder `/docs` của dự án trên Git. Đừng để nó nằm mãi trong Output.
3.  **Review**: Luôn đọc lại file AI viết. Check kỹ các Logic nghiệp vụ (Business Rules).

#### 4. Kênh hỗ trợ
*   Bí quá thì gõ: `bmad-help`
*   Hoặc rủ nhau vào `bmad-party-mode` để xả stress.

Chúc team mình năng suất x10! 🚀

---
