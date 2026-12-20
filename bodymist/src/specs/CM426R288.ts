import {v} from '../make';

// BDM30 · CM-426 (sheet 'Kho y tuong' dòng 288). Voice: public/voice/b288.mp3. Phụ đề theo cụm câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme soft. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist (như các ca trước). Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM426R288', 'soft', 'voice/b288.mp3', 28.91,
  [
    {"s": 0.0, "e": 0.88, "t": "Ví mini mà vẫn thơm xinh"},
    {"s": 0.88, "e": 2.14, "t": "bí quyết là gì"},
    {"s": 2.14, "e": 4.5, "t": "Là một chai nhỏ xíu cho vừa ví nhỏ"},
    {"s": 4.5, "e": 5.0, "t": "nè"},
    {"s": 5.0, "e": 5.56, "t": "BDM30 bé tí"},
    {"s": 5.56, "e": 6.46, "t": "nhỏ gọn bỏ túi"},
    {"s": 6.46, "e": 8.59, "t": "nhét vào ví mini đi học thêm vẫn dư"},
    {"s": 8.59, "e": 9.74, "t": "chỗ cho thẻ với tiền lẻ"},
    {"s": 9.74, "e": 11.47, "t": "Mình thích mùi Baby Soft nhất"},
    {"s": 11.47, "e": 12.23, "t": "hoa ngọt mềm"},
    {"s": 12.23, "e": 13.0, "t": "nhẹ nhàng"},
    {"s": 13.0, "e": 13.73, "t": "nữ tính"},
    {"s": 13.73, "e": 15.87, "t": "kiểu thơm dịu mà bạn cùng bàn cũng"},
    {"s": 15.87, "e": 16.66, "t": "phải quay sang hỏi"},
    {"s": 16.66, "e": 17.78, "t": "Còn có mẹo nhỏ nữa"},
    {"s": 17.78, "e": 19.84, "t": "thử xịt thật nhẹ quanh ví"},
    {"s": 19.84, "e": 21.28, "t": "mở ra là thấy ngọt ngào liền"},
    {"s": 21.28, "e": 23.13, "t": "Nhớ thử nhẹ trước nha"},
    {"s": 23.13, "e": 24.49, "t": "Vậy là ví mini đã có món mini xứng"},
    {"s": 24.49, "e": 25.56, "t": "đôi"},
    {"s": 25.56, "e": 26.95, "t": "thơm xinh mà không cồng kềnh"},
    {"s": 26.95, "e": 28.51, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0.0, "e": 2.14, "vid": "kho/CLIP022.mp4", "tag": "đi học thêm", "title": "Ví mini mà vẫn\nthơm xinh?", "hi": "thơm xinh"},
    {"kind": "hook", "s": 2.14, "e": 4.67, "tag": "BDM30", "title": "Chai nhỏ xíu\nhợp ví nhỏ", "hi": "ví nhỏ"},
    {"kind": "full", "s": 4.67, "e": 9.74, "img": "kho/IMG030.jpg", "title": "Nhét vừa ví mini\ncòn dư chỗ cho thẻ", "hi": "ví mini"},
    {"kind": "scent", "s": 9.74, "e": 16.66, "title": "hoa ngọt mềm, nhẹ nhàng, nữ tính", "hi": "nhẹ nhàng"},
    {"kind": "full", "s": 16.66, "e": 21.28, "vid": "kho/CLIP025.mp4", "title": "Mẹo nhỏ: xịt thật nhẹ\nquanh ví", "hi": "thật nhẹ"},
    {"kind": "hook", "s": 21.28, "e": 23.13, "tag": "mẹo nhỏ", "title": "Nhớ thử nhẹ\ntrước nha", "hi": "thử nhẹ"},
    {"kind": "occasion", "s": 23.13, "e": 26.95, "title": "Ví mini có món\nmini xứng đôi", "hi": "xứng đôi", "items": ["Đi học thêm", "Ví mini", "Bạn cùng bàn", "Nhỏ gọn"]},
    {"kind": "end", "s": 26.95, "e": 28.91, "title": "Thơm xinh\nmà không cồng kềnh", "hi": "thơm xinh"},
  ]);
