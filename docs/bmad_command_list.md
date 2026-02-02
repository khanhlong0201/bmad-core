# Danh sách Lệnh BMAD (Command Reference)

Dưới đây là bảng tổng hợp tất cả các lệnh có sẵn trong hệ thống BMAD, được phân loại theo nhóm chức năng.

## 1. 🛠️ CORE (Công cụ nền tảng)
Dùng chung cho mọi giai đoạn và mọi loại dự án.

| Mã (Code) | Lệnh (Command) | Tên chức năng | Mô tả ngắn |
| :--- | :--- | :--- | :--- |
| **BS** | `bmad-brainstorming` | Brainstorming | Tìm ý tưởng mới sáng tạo cùng AI. |
| **PM** | `bmad-party-mode` | Party Mode | Bật chế độ "Hội nghị bàn tròn" cho các AI tự thảo luận. |
| **BH** | `bmad-help` | BMad Help | Hỏi đáp khi bị kẹt, không biết làm gì tiếp. |
| **ID** | `bmad-index-docs` | Index Docs | Tạo mục lục tự động cho folder tài liệu. |
| **SD** | `bmad-shard-doc` | Shard Document | Chia nhỏ file Markdown dài thành các file nhỏ. |
| **EP** | `bmad-editorial-review-prose` | Review Prose | Biên tập viên kiểm tra văn phong, ngữ pháp. |
| **ES** | `bmad-editorial-review-structure` | Review Structure | Biên tập viên kiểm tra cấu trúc bài viết. |
| **AR** | `bmad-review-adversarial-general` | Adversarial Review | "Người khó tính" soi xét, phản biện tài liệu của bạn. |

---

## 2. 🚀 BMM (Business Method - Quy trình phần mềm)
Được sắp xếp theo thứ tự vòng đời dự án (SDLC).

### Giai đoạn: Analysis (Phân tích)
Dành cho Business Analyst (BA), Market Researcher.

| Mã | Lệnh | Tên chức năng | Mô tả |
| :--- | :--- | :--- | :--- |
| **MR** | `bmad-bmm-research` | Market Research | Nghiên cứu thị trường (Market, Domain, Tech). |
| **CB** | `bmad-bmm-create-brief` | Create Brief | Tạo Tóm tắt sản phẩm (Product Brief). |
| **VB** | `bmad-bmm-validate-brief` | Validate Brief | Kiểm tra Product Brief đã đủ tốt chưa. |
| **DP** | `bmad-bmm-document-project` | Document Project | Phân tích dự án có sẵn để tạo tài liệu. |

### Giai đoạn: Planning (Lập kế hoạch)
Dành cho Product Manager (PM), UX Designer.

| Mã | Lệnh | Tên chức năng | Mô tả |
| :--- | :--- | :--- | :--- |
| **CP** | `bmad-bmm-prd` | Create PRD | Tạo tài liệu yêu cầu (PRD) chi tiết. |
| **VP** | `bmad-bmm-prd -v` | Validate PRD | Kiểm tra chất lượng PRD. |
| **CU** | `bmad-bmm-create-ux-design` | Create UX Design | Thiết kế trải nghiệm người dùng (UX). |
| **VU** | `bmad-bmm-create-ux-design -v` | Validate UX | Kiểm tra thiết kế UX. |

### 🎨 Drawing Tools (Vẽ biểu đồ)
Công cụ hỗ trợ trực quan, dùng kèm giai đoạn Planning/Solution.

| Mã | Lệnh | Chức năng |
| :--- | :--- | :--- |
| **CFC** | `bmad-bmm-create-excalidraw-flowchart` | Vẽ Flowchart (Quy trình). |
| **CEW** | `bmad-bmm-create-excalidraw-wireframe` | Vẽ Wireframe (Giao diện). |
| **CDF** | `bmad-bmm-create-excalidraw-dataflow` | Vẽ Dataflow Diagram (Luồng dữ liệu). |
| **CED** | `bmad-bmm-create-excalidraw-diagram` | Vẽ Diagram tự do (System, Architecture...). |

### Giai đoạn: Solutioning (Giải pháp kỹ thuật)
Dành cho Solutions Architect.

| Mã | Lệnh | Tên chức năng | Mô tả |
| :--- | :--- | :--- | :--- |
| **CA** | `bmad-bmm-create-architecture` | Create Architecture | Thiết kế kiến trúc hệ thống, Tech Stack. |
| **VA** | `bmad-bmm-create-architecture -v` | Validate Architecture | Thẩm định kiến trúc. |
| **CE** | `bmad-bmm-create-epics-and-stories`| Create Epics/Stories | Chia nhỏ PRD thành các đầu việc (Jira/Trello). |
| **VE** | `bmad-bmm-create-epics-and-stories -v` | Validate Stories | Kiểm tra chất lượng Epics/Stories. |
| **IR** | `bmad-bmm-check-implementation-readiness` | Readiness Check | Kiểm tra tổng thể xem đã sẵn sàng code chưa. |

### Giai đoạn: Implementation (Thực thi)
Dành cho Developer, Scrum Master.

| Mã | Lệnh | Tên chức năng | Mô tả |
| :--- | :--- | :--- | :--- |
| **SP** | `bmad-bmm-sprint-planning` | Sprint Planning | Lập kế hoạch Sprint. |
| **SS** | `bmad-bmm-sprint-status` | Sprint Status | Kiểm tra trạng thái Sprint. |
| **CS** | `bmad-bmm-create-story` | Create Story | Chuẩn bị task để code. |
| **DS** | `bmad-bmm-dev-story` | Dev Story | Code thực tế cho task đó. |
| **CR** | `bmad-bmm-code-review` | Code Review | Review code trước khi merge. |
| **QA** | `bmad-bmm-automate` | Automate Test | Gen test tự động (API/E2E). |
| **ER** | `bmad-bmm-retrospective` | Retrospective | Họp rút kinh nghiệm sau đợt. |
| **CC** | `bmad-bmm-correct-course` | Correct Course | Điều chỉnh lại hướng đi khi gặp sự cố lớn. |

### ⚡ Quick Flow (Quy trình nhanh)
Dành cho Solo Dev hoặc task nhỏ.

| Mã | Lệnh | Tên chức năng | Mô tả |
| :--- | :--- | :--- | :--- |
| **TS** | `bmad-bmm-quick-spec` | Quick Spec | Viết Tech Spec nhanh (thay cho PRD). |
| **QD** | `bmad-bmm-quick-dev` | Quick Dev | Code nhanh dựa trên Spec. |
