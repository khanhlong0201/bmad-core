# Hướng dẫn Solo Developer (One-Man Army) với BMAD

Nếu bạn làm một mình (Freelancer, Indie Hacker), bạn không cần quy trình rườm rà của Team lớn. BMAD có chế độ "Quick Flow" dành riêng cho bạn.

Mục tiêu của bạn: **Nhanh - Gọn - Lẹ**.

## Quy trình "Tốc hành" (Quick Flow)

Thay vì đi qua 4 giai đoạn, bạn chỉ cần 2 bước chính:

### Bước 1: 💡 Lên ý tưởng nhanh (Quick Spec)
Khi bạn có ý tưởng, đừng viết PRD dài dòng. Dùng lệnh này:

> `bmad-bmm-quick-spec`

*   **Nó làm gì?**: AI sẽ hỏi bạn muốn làm gì, rồi viết ra một bản "Tech Spec" (Đặc tả kỹ thuật) ngắn gọn gồm: Chức năng chính, Database Schema, Tech Stack.
*   **Đầu ra**: `planning_artifacts/quick-spec...md`

### Bước 2: ⚡ Code luôn (Quick Dev)
Có Spec rồi, bạn muốn code luôn mà không cần chia nhỏ story/sprint.

> `bmad-bmm-quick-dev`

*   **Nó làm gì?**: Nó đọc file Spec ở bước 1, rồi tự động gen code cho bạn.
*   **Phù hợp**: Làm MVP, làm Tool nhỏ, Test tính năng mới.

---

## Khi nào nên dùng quy trình "Full"? (Kể cả khi Solo)

Dù làm một mình, có những lúc bạn *nên* sống chậm lại và dùng quy trình Analysis/Planning chuẩn:

1.  **Dự án lớn, làm lâu dài**: Nếu không có PRD chuẩn, 1 tháng sau bạn sẽ quên mình định làm gì -> Hãy dùng `bmad-bmm-prd`.
2.  **Bí ý tưởng**: Không biết nên làm tính năng gì tiếp theo -> Hãy dùng `bmad-bmm-research` để AI gợi ý.
3.  **Vẽ kiến trúc**: Khi hệ thống phức tạp -> Dùng `bmad-bmm-create-architecture`.

## Chiến thuật "Người khổng lồ" (Leverage AI)

Khi làm một mình, hãy coi BMAD là nhân viên của bạn.

*   **Bạn là Boss**: Bạn chỉ cần ra quyết định (Yes/No cho các gợi ý của AI).
*   **AI là Thợ**: Để AI viết tài liệu, AI vẽ hình, AI viết test.

**Ví dụ một buổi làm việc của Solo Dev:**
1.  Sáng: Dùng `bmad-bmm-research` để đọc tin tức thị trường và tìm trend.
2.  Trưa: Chốt ý tưởng tool mới, chạy `bmad-bmm-quick-spec`.
3.  Chiều: Chạy `bmad-bmm-quick-dev` để AI code MVP.
4.  Tối: Review code và push lên Git.

---
**Lời khuyên:** Đừng cố làm mọi thứ hoàn hảo ngay từ đầu. Hãy dùng **Quick Flow** để ra sản phẩm chạy được trước, sau đó dùng các agent Review (trong `_bmad/core`) để tối ưu lại sau.
