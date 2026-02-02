# Hướng dẫn Làm việc nhóm (Team Collaboration) với BMAD

Sử dụng BMAD một mình đã mạnh, dùng với Team còn mạnh hơn. Nhưng để không "dẫm chân" nhau, Team cần tuân thủ các quy tắc sau.

## 1. Quy tắc "Vàng" với Git (Version Control)

BMAD tạo ra rất nhiều file văn bản (Markdown), nên **Git** là công cụ cộng tác chính.

### Những gì CẦN commit lên Git:
*   ✅ **`_bmad-output/`**: Cần commit để cả team thấy tài liệu (PRD, Brief) của nhau.
*   ✅ **`_bmad/_config/`**: Nếu team bạn có tùy chỉnh cấu hình chung (ví dụ: đổi ngôn ngữ sang Tiếng Việt).
*   ✅ **`_bmad/bmm/teams/`**: Nếu bạn định nghĩa Team mới.

### Những gì KHÔNG nên commit (thêm vào .gitignore):
*   ❌ Các file tạm, cache (nếu có).

### Workflow đề xuất cho Team:
1.  **BA (Bạn)**: Chạy `create-prd` -> Tạo ra `prd-v1.md` -> Commit lên Git.
2.  **Dev**: Pull code về -> Đọc `prd-v1.md` -> Chạy `create-story` dựa trên PRD đó.
3.  **Conflict**: Vì là file Markdown, Git merge rất dễ. Nếu 2 người cùng sửa 1 file PRD, hãy dùng cơ chế merge bình thường của Git.

---

## 2. Phân chia vai trò (Role-Based Usage)

Đừng để ai cũng chạy mọi lệnh. Hãy chuyên môn hóa:

| Vai trò | Lệnh "Ruột" | Nhiệm vụ chính |
| :--- | :--- | :--- |
| **Business Analyst (BA)** | `create-brief`, `research`, `create-prd` | Tạo đầu bài, chốt yêu cầu. |
| **Product Manager (PM)** | `create-epics-and-stories`, `sprint-planning` | Chia nhỏ việc, quản lý tiến độ. |
| **Developer** | `create-story`, `code-review` | Code và kiểm tra code. |
| **UX Designer** | `create-ux-design`, `create-diagram` | Vẽ vời. |

**Lưu ý:**
*   **BA là người "Phát bóng"**: Dev không nên chạy lệnh code nếu chưa có PRD hoặc Epic từ BA.
*   **Thống nhất Output**: Quy định rõ ai là người chịu trách nhiệm "Move" file từ `_bmad-output` ra thư mục chính thức (`/docs`).

---

## 3. Checklist "Pre-flight" (Trước khi triển khai cho Team)

Trước khi rủ đồng đội dùng BMAD, hãy làm các bước này:

1.  [ ] **Cài đặt môi trường chung**: Đảm bảo máy ai cũng cài BMAD giống nhau (cùng version).
2.  [ ] **Họp thống nhất quy trình**:
    *   "Chúng ta sẽ lưu PRD ở đâu? `_bmad-output` hay `/docs`?"
    *   "Khi nào thì Dev được bắt đầu code?"
3.  [ ] **Dùng chung Config**:
    *   Vào `_bmad/_config/config.yaml`.
    *   Đặt `project_name` giống nhau.
    *   (Tùy chọn) Tạo file Team riêng trong `_bmad/bmm/teams/my-team.yaml` nếu muốn custom agent.

## 4. Mẹo giao tiếp
*   Dùng **Party Mode** (`bmad-party-mode` trong `core`): Khi team bí ý tưởng, hãy rủ vài thành viên thật và bật Party Mode để các AI Agents cùng tham gia brainstorm với con người.

---
**Tóm lại:**
BMAD hỗ trợ làm việc nhóm thông qua **Files**. Chỉ cần team bạn quản lý tốt file (bằng Git) và quy trình (ai làm việc nấy), mọi thứ sẽ rất mượt mà.
