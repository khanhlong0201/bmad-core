# Hướng dẫn BMAD cho Business Analyst (Giai đoạn Analysis & Planning)

Tài liệu này hướng dẫn cách sử dụng BMAD chuyên sâu cho công việc BA, tập trung vào hai giai đoạn đầu quan trọng nhất: **Analysis** (Phân tích) và **Planning** (Lập kế hoạch).

## Tổng quan quy trình cho BA

1.  **Analysis**: Từ ý tưởng sơ khai -> Product Brief (Tóm tắt sản phẩm).
2.  **Planning**: Từ Product Brief -> PRD (Tài liệu yêu cầu) & UX Design.

---

## Giai đoạn 1: Analysis (Phân tích & Nghiên cứu)

Giai đoạn này giúp bạn làm rõ "Chúng ta đang xây dựng cái gì và tại sao?".

### 1. Product Brief (Tạo Tóm tắt sản phẩm)
Đây là bước đầu tiên để định hình sản phẩm.
*   **Lệnh:** `bmad-bmm-create-brief`
*   **Đầu vào:** Ý tưởng thô của bạn.
*   **Đầu ra:** File Markdown chứa:
    *   Tầm nhìn sản phẩm (Vision).
    *   Đối tượng người dùng (Target Audience).
    *   Vấn đề cốt lõi & Giải pháp.
    *   Phạm vi sơ bộ (Scope).
*   **Best Practice:**
    *   Hãy trả lời AI ngắn gọn nhưng rõ ràng.
    *   Tập trung vào "Vấn đề" (Problem) trước khi nhảy sang "Tính năng" (Feature).

### 2. Research (Nghiên cứu thị trường/Công nghệ)
Dùng khi bạn cần số liệu thực tế hoặc tìm hiểu đối thủ.
*   **Lệnh:** `bmad-bmm-research`
*   **Cách dùng:**
    *   AI sẽ hỏi bạn muốn nghiên cứu gì (Thị trường, Đối thủ, hay Công nghệ).
    *   Nó sẽ tự động search web để lấy dữ liệu **thực tế** (có dẫn nguồn).
*   **Best Practice:**
    *   Yêu cầu AI so sánh cụ thể (Ví dụ: "So sánh tính năng của GrabFood và ShopeeFood").
    *   Dùng để validate giả định của bạn trong Product Brief.

---

## Giai đoạn 2: Planning (Lập kế hoạch chi tiết)

Giai đoạn này biến ý tưởng thành tài liệu kỹ thuật chi tiết để Dev có thể code.

### 1. Product Requirements Document (PRD)
Đây là tài liệu quan trọng nhất của BA.
*   **Lệnh:** `bmad-bmm-prd`
*   **Quy trình:**
    *   **Create Mode** (`-c`): Tạo mới PRD. AI (đóng vai PM) sẽ phỏng vấn bạn để khơi gợi yêu cầu.
    *   **Validate Mode** (`-v`): Kiểm tra PRD có đủ chuẩn chưa.
    *   **Edit Mode** (`-e`): Chỉnh sửa/Cập nhật PRD.
*   **Nội dung PRD tạo ra:**
    *   User Personas & User Stories.
    *   Functional Requirements (Yêu cầu chức năng).
    *   Non-Functional Requirements (Hiệu năng, Bảo mật...).
    *   Acceptance Criteria.
*   **Best Practice:**
    *   Đừng để AI tự viết tất cả. Hãy cung cấp chi tiết nghiệp vụ khó.
    *   Review kỹ phần "Logic nghiệp vụ" (Business Logic/Rules).

### 2. UX Design (Thiết kế trải nghiệm)
Làm rõ luồng đi của người dùng.
*   **Lệnh:** `bmad-bmm-create-ux-design`
*   **Đầu ra:** UX Specification (Đặc tả UX), Sitemaps, User Flows.
*   **Kết hợp:**
    *   Dùng lệnh `bmad-bmm-create-excalidraw-flowchart` để vẽ Flowchart.
    *   Dùng lệnh `bmad-bmm-create-excalidraw-wireframe` để vẽ Wireframe sơ bộ.

---

## Check-list thực hành cho bạn (BA Roadmap)

Hãy thử làm theo trình tự này cho ý tưởng tiếp theo của bạn:

1.  [ ] **Chạy `bmad-bmm-create-brief`**: Để chốt ý tưởng.
2.  [ ] **Review file Brief**: Đảm bảo đúng ý bạn.
3.  [ ] **Chạy `bmad-bmm-prd`**: Dùng file Brief làm đầu vào để tạo PRD chi tiết.
4.  [ ] **Chạy `bmad-bmm-create-excalidraw-flowchart`**: Vẽ một quy trình nghiệp vụ chính (VD: Quy trình Đặt hàng).
5.  [ ] **Kết quả**: Bạn sẽ có bộ tài liệu (Brief + PRD + Flowchart) chuyên nghiệp để gửi cho Dev/Stakeholder.
