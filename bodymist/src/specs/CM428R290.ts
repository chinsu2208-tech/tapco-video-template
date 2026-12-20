import {v} from '../make';

// BDM30 · CM-428 (sheet 'Kho y tuong' dòng 290). Voice: public/voice/b290.mp3. Phụ đề theo cụm câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme joy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist (như các ca trước). Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM428R290', 'joy', 'voice/b290.mp3', 26.63,
  [
    {"s": 0.0, "e": 1.66, "t": "Đừng chọn quà Noel theo mùi"},
    {"s": 1.66, "e": 3.15, "t": "hãy chọn theo tính cách người nhận"},
    {"s": 3.15, "e": 4.78, "t": "Thay vì hỏi bạn thân thích mùi gì"},
    {"s": 4.78, "e": 6.36, "t": "hãy hỏi nó giống kiểu người nào"},
    {"s": 6.36, "e": 7.49, "t": "Nếu nó là đứa hay cười"},
    {"s": 7.49, "e": 8.23, "t": "đáng yêu"},
    {"s": 8.23, "e": 9.62, "t": "đi đâu cũng làm cả nhóm vui"},
    {"s": 9.62, "e": 10.87, "t": "thì Baby Joy kẹo nho sinh ra là để"},
    {"s": 10.87, "e": 11.37, "t": "dành cho nó"},
    {"s": 11.37, "e": 12.12, "t": "Chai tím xinh xỉu"},
    {"s": 12.12, "e": 13.17, "t": "nhỏ xíu bỏ túi"},
    {"s": 13.17, "e": 14.99, "t": "đi học hay đi date đều mang theo"},
    {"s": 14.99, "e": 15.49, "t": "được"},
    {"s": 15.49, "e": 17.58, "t": "Xịt một cái là ngọt ngào như kẹo"},
    {"s": 17.58, "e": 19.07, "t": "ai ngửi cũng muốn xin tên mùi"},
    {"s": 19.07, "e": 20.65, "t": "Gói thêm cái hộp quà nữa là xong"},
    {"s": 20.65, "e": 21.48, "t": "khỏi nghĩ nhiều"},
    {"s": 21.48, "e": 23.21, "t": "Nên là đừng đau đầu chọn mùi nữa"},
    {"s": 23.21, "e": 24.9, "t": "chọn theo tính cách là trúng liền"},
    {"s": 24.9, "e": 26.23, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "hook", "s": 0.0, "e": 3.15, "tag": "quà Noel", "title": "Chọn quà Noel\ntheo tính cách", "hi": "tính cách"},
    {"kind": "full", "s": 3.15, "e": 6.36, "vid": "kho/CLIP038.mp4", "title": "Bạn thân giống\nkiểu người nào?", "hi": "kiểu người"},
    {"kind": "scent", "s": 6.36, "e": 11.37, "title": "hay cười, đáng yêu, vui cả nhóm", "hi": "đáng yêu"},
    {"kind": "full", "s": 11.37, "e": 15.22, "vid": "kho/CLIP030.mp4", "title": "Chai tím nhỏ xíu\nbỏ túi mang đi", "hi": "bỏ túi"},
    {"kind": "occasion", "s": 15.22, "e": 19.07, "title": "Đi học hay\nđi date đều hợp", "hi": "đều hợp", "items": ["Đi học", "Đi date", "Quà Noel", "Bạn thân"]},
    {"kind": "hook", "s": 19.07, "e": 21.48, "tag": "quà Noel", "title": "Gói hộp quà\nlà xong", "hi": "hộp quà"},
    {"kind": "hook", "s": 21.48, "e": 24.9, "tag": "đừng đau đầu", "title": "Chọn theo tính cách\nlà trúng liền", "hi": "trúng liền"},
    {"kind": "end", "s": 24.9, "e": 26.63, "title": "Chọn theo\ntính cách nha", "hi": "tính cách"},
  ]);
