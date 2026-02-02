# Giới thiệu về BMAD (BMad Method)

Chào mừng bạn đến với **BMAD**! Dưới đây là tổng quan về hệ thống để bạn có thể bắt đầu ngay lập tức.

## 1. BMAD là gì?

**BMAD** (Business Method for Agentic Development) là một **Framework phát triển phần mềm toàn diện dựa trên AI Agent**.

Thay vì bạn phải tự làm mọi thứ, BMAD cung cấp một đội ngũ "nhân viên ảo" (AI Agents) chuyên nghiệp để phối hợp cùng bạn trong từng giai đoạn của dự án, từ lúc lên ý tưởng sơ khai cho đến khi viết code và kiểm thử.

Là một **cựu Fullstack Dev** và hiện là **BA**, bạn sẽ thấy BMAD cực kỳ mạnh mẽ vì nó kết nối được cả hai thế giới: tư duy nghiệp vụ (BA) và thực thi kỹ thuật (Dev).

## 2. Các thành phần Core (Cốt lõi)

Hệ thống BMAD được chia thành các module chính trong thư mục `_bmad`:

### 🛠️ CORE (`_bmad/core`)
Đây là bộ công cụ nền tảng hỗ trợ chung cho mọi hoạt động:
*   **Brainstorming**: Giúp bạn tìm ý tưởng mới, mở rộng tư duy.
*   **Documentation Tools**: Tự động đánh chỉ mục (Index), chia nhỏ tài liệu (Shard), và review văn phong (Editorial Review).
*   **Help**: Hướng dẫn bạn khi bị kẹt.

### 🚀 BMM (`_bmad/bmm`)
Đây là "trái tim" của quy trình phát triển, chứa các **Workflow** (quy trình làm việc) cho toàn bộ vòng đời dự án (SDLC). Nó được chia theo các giai đoạn mà một BA sẽ rất quen thuộc:

| Giai đoạn | Mục tiêu | Agent phụ trách | Workflow chính |
| :--- | :--- | :--- | :--- |
| **1-Analysis** | Nghiên cứu & Định hình | **Analyst** | `bmad-bmm-research` (Nghiên cứu thị trường/CN), `bmad-bmm-create-brief` (Tạo Brief) |
| **2-Planning** | Lên kế hoạch chi tiết | **PM**, **UX Designer** | `bmad-bmm-prd` (Viết PRD), `bmad-bmm-create-ux-design` (Thiết kế UX) |
| **3-Solutioning** | Giải pháp kỹ thuật | **Architect** | `bmad-bmm-create-architecture` (Kiến trúc), `bmad-bmm-create-epics-and-stories` (Epics & User Stories) |
| **4-Implementation** | Thực thi Code | **Scrum Master**, **Dev**, **QA** | `bmad-bmm-sprint-planning`, `bmad-bmm-dev-story` (Code từng story) |

## 3. Các AI Agent trong Team của bạn

Bạn sẽ làm việc với các "đồng nghiệp" AI này:

*   **Analyst**: Chuyên gia nghiên cứu, giúp bạn tìm hiểu thị trường, đối thủ và xác định vấn đề. (Rất hợp với vai trò BA của bạn!)
*   **Product Manager (PM)**: Giúp bạn viết tài liệu yêu cầu (PRD) chuẩn chỉnh.
*   **UX Designer**: Vẽ sơ đồ luồng dữ liệu (Dataflow), Wireframe và thiết kế trải nghiệm.
*   **Architect**: Đưa ra các quyết định về công nghệ, database, kiến trúc hệ thống.
*   **Developer**: Viết code, fix bug.
*   **Scrum Master**: Quản lý Sprint, tiến độ.
*   **Quinn (QA)**: Viết test tự động.

## 4. Hướng dẫn bắt đầu cho BA (Business Analyst)

Với background là BA, bạn nên bắt đầu ở **Giai đoạn 1 (Analysis)** và **Giai đoạn 2 (Planning)**. Đây là nơi bạn tỏa sáng nhất.

### Bước 1: Khởi động dự án & Nghiên cứu
Sử dụng các lệnh sau trong terminal (hoặc chat với AI để yêu cầu chạy):

1.  **Nghiên cứu thị trường**:
    ```bash
    bmad-bmm-research
    ```
    *Agent Analyst sẽ hỏi bạn muốn nghiên cứu về chủ đề gì (ví dụ: "Ứng dụng đặt món ăn healthy tại VN").*

2.  **Tạo Product Brief (Tóm tắt sản phẩm)**:
    ```bash
    bmad-bmm-create-brief
    ```
    *Giúp bạn định hình rõ ràng ý tưởng sản phẩm, mục tiêu và phạm vi.*

### Bước 2: Tài liệu hóa yêu cầu (Sở trường của BA)
Sau khi có Brief, hãy để AI giúp bạn viết PRD chi tiết:

1.  **Viết PRD**:
    ```bash
    bmad-bmm-prd
    ```
    *Agent PM sẽ phỏng vấn bạn và tạo ra một file PRD đầy đủ các mục (User Personas, Functional Requirements, Non-functional, v.v.).*

2.  **Vẽ quy trình (Diagrams)**:
    ```bash
    bmad-bmm-create-excalidraw-flowchart
    ```
    *Hỗ trợ vẽ Flowchart hoặc Dataflow diagram ngay trên Excalidraw.*

### Bước 3: Chuyển giao cho Dev (Khi bạn muốn code lại)
Khi tài liệu đã xong, bạn có thể chuyển sang vai trò Architect/Dev:

1.  **Tạo Epics & Stories**:
    ```bash
    bmad-bmm-create-epics-and-stories
    ```
    *Biến PRD thành danh sách việc cần làm (Backlog).*

2.  **Bắt đầu Code (Sprint Planning)**:
    ```bash
    bmad-bmm-sprint-planning
    ```

---
**Mẹo:** Bạn có thể xem toàn bộ các lệnh có sẵn trong file `_bmad/bmm/module-help.csv`.

Chúc bạn có trải nghiệm thú vị với BMAD! Hãy thử bắt đầu với `bmad-bmm-research` nhé.
