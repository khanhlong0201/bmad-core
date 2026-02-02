# Các tính năng "Độc lạ" của BMAD

Ngoài các quy trình làm việc chuẩn, BMAD còn có những "món đồ chơi" rất thú vị mà ít framework nào có.

## 1. Dàn Nhân sự AI (The Agent Roster)
BMAD không chỉ là tool, nó là một Team có nhân cách. Các Agent được thiết kế với tính cách (Persona) riêng biệt trong `agent-manifest.csv`:

*   **🕵️‍♀️ Mary (Analyst)**: Năng nổ như thợ săn kho báu, luôn hỏi "Tại sao?" và thích dùng số liệu để nói chuyện.
*   **📋 John (Product Manager)**: Khó tính, luôn hỏi "Giá trị cho user là gì?", ghét sự lan man và template rỗng tuếch.
*   **🏗️ Winston (Architect)**: Điềm đạm, thực tế. Luôn cân nhắc giữa "Công nghệ xịn" và "Sự ổn định".
*   **💻 Amelia (Dev)**: Nói ít làm nhiều. Chỉ nói bằng đường dẫn file và mã lệnh.
*   **🎨 Sally (UX Designer)**: Bềnh bồng, thích kể chuyện bằng hình ảnh, luôn bênh vực người dùng.

👉 **Tại sao hay?**: Khi làm việc, bạn sẽ thấy Mary tranh luận với Winston về công nghệ, hoặc John bác bỏ ý tưởng của Sally vì "không khả thi". Nó tạo cảm giác làm việc với người thật.

## 2. 🎉 Party Mode (Chế độ Tiệc tùng)
Đây là tính năng "Avengers Assemble" của BMAD.

*   **Lệnh:** `bmad-party-mode`
*   **Cách hoạt động**:
    *   Bạn ném một chủ đề vào (ví dụ: "AI sẽ thay thế Dev không?").
    *   Tất cả các Agent (Mary, John, Winston...) sẽ nhảy vào "chém gió" với nhau.
    *   Họ sẽ tự tranh luận, phản biện dưới góc nhìn chuyên môn của họ.
    *   Bạn chỉ cần ngồi xem và chốt ý.
*   **Khi nào dùng?**: Khi bạn bí ý tưởng, hoặc muốn nhìn vấn đề từ nhiều góc độ (Kinh doanh, Kỹ thuật, Trải nghiệm).

## 3. 🎨 Excalidraw Visualization (Vẽ vời tự động)
BMAD không chỉ biết viết chữ (Text), nó biết vẽ hình (Diagram).

*   **Lệnh:** `bmad-bmm-create-excalidraw-flowchart`
*   **Điều kỳ diệu**:
    *   Bạn mô tả quy trình bằng lời: "User đăng nhập -> Nếu sai pass thì báo lỗi -> Nếu đúng thì vào Home".
    *   AI sẽ sinh ra một file `.excalidraw` (hoặc JSON).
    *   Bạn mở file đó bằng Excalidraw (hoặc web) và BÙM! Một sơ đồ khối chuẩn chỉnh hiện ra.
*   **Tác dụng**: Biến các tài liệu PRD khô khan thành hình ảnh trực quan cho Sếp xem.

## 4. 🚑 Self-Correction (Tự sửa sai)
Workflow: `bmad-bmm-correct-course`

Trong quá trình làm dự án, nếu bạn thấy mình đi lệch hướng (ví dụ: thị trường thay đổi, công nghệ cũ không đáp ứng), bạn chạy lệnh này.
Agent sẽ giúp bạn:
1.  Đánh giá tác động của việc thay đổi.
2.  Đề xuất lộ trình sửa chữa (Update PRD, Sửa Architecture...).
3.  Lên kế hoạch "Reset" lại dự án một cách an toàn.

## Kết luận
BMAD không chỉ là một công cụ automation, nó là một **Hệ sinh thái sống**.
- Hãy thử **Party Mode** để giải trí và tìm ý tưởng.
- Hãy thử **Excalidraw** để lòe thiên hạ với sơ đồ đẹp.
- Hãy làm quen với **Mary** và **Winston** như những người bạn.
