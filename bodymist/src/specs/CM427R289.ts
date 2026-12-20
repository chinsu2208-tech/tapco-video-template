import {v} from '../make';

// BDM30 · CM-427 (sheet 'Kho y tuong' dòng 289). Voice: public/voice/b289.mp3. Phụ đề theo cụm câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme joy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist (như các ca trước). Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM427R289', 'joy', 'voice/b289.mp3', 28.16,
  [
    {"s": 0.0, "e": 1.45, "t": "Set đồ đi chơi của bạn còn thiếu một"},
    {"s": 1.45, "e": 3.03, "t": "món mà mắt không nhìn thấy được"},
    {"s": 3.03, "e": 3.75, "t": "Thử nhé"},
    {"s": 3.75, "e": 4.92, "t": "mũ len tím đội lên"},
    {"s": 4.92, "e": 6.16, "t": "đã đáng yêu rồi đúng không"},
    {"s": 6.16, "e": 7.95, "t": "Giờ thêm chai tím nhỏ xíu bỏ túi"},
    {"s": 7.95, "e": 9.44, "t": "Baby Joy mùi kẹo nho"},
    {"s": 9.44, "e": 10.87, "t": "Chỉ cần xịt nhẹ một chút thôi"},
    {"s": 10.87, "e": 12.44, "t": "cả set bỗng ngọt như vừa bước ra từ"},
    {"s": 12.44, "e": 13.15, "t": "hộp kẹo"},
    {"s": 13.15, "e": 14.75, "t": "Đi chơi Tết Dương lịch với bạn thân"},
    {"s": 14.75, "e": 15.77, "t": "hay đi date với crush"},
    {"s": 15.77, "e": 17.23, "t": "kiểu gì cũng nổi bật hơn hẳn"},
    {"s": 17.23, "e": 18.74, "t": "Mũ len là phụ kiện để nhìn"},
    {"s": 18.74, "e": 21.21, "t": "Baby Joy là phụ kiện để ngửi"},
    {"s": 21.21, "e": 21.71, "t": "đủ bộ luôn"},
    {"s": 21.71, "e": 23.01, "t": "Nên checklist nhớ ghi thêm một dòng"},
    {"s": 23.01, "e": 24.33, "t": "xịt nhẹ Baby Joy"},
    {"s": 24.33, "e": 26.43, "t": "Món còn thiếu đó chính là mùi kẹo"},
    {"s": 26.43, "e": 26.93, "t": "nho"},
    {"s": 26.93, "e": 27.73, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0.0, "e": 3.03, "vid": "kho/CLIP021.mp4", "tag": "đi chơi", "title": "Set đồ đi chơi\nthiếu món gì?", "hi": "thiếu món"},
    {"kind": "hook", "s": 3.03, "e": 6.16, "tag": "mũ len tím", "title": "Mũ len tím\nđã đáng yêu", "hi": "đáng yêu"},
    {"kind": "scent", "s": 6.16, "e": 9.44, "title": "mùi kẹo nho, chai tím bỏ túi", "hi": "kẹo nho"},
    {"kind": "full", "s": 9.44, "e": 13.15, "vid": "kho/CLIP020.mp4", "title": "Chỉ xịt nhẹ\nmột chút thôi", "hi": "xịt nhẹ"},
    {"kind": "full", "s": 13.15, "e": 17.23, "vid": "kho/CLIP023.mp4", "title": "Đi chơi Tết Dương lịch\ncùng bạn thân", "hi": "bạn thân"},
    {"kind": "occasion", "s": 17.23, "e": 21.21, "title": "Để nhìn, để ngửi\nđủ bộ luôn", "hi": "đủ bộ", "items": ["Tết Dương lịch", "Đi date", "Bạn thân", "Mũ len"]},
    {"kind": "hook", "s": 21.21, "e": 24.33, "tag": "checklist", "title": "Thêm 1 dòng\nxịt nhẹ Baby Joy", "hi": "Baby Joy"},
    {"kind": "end", "s": 24.33, "e": 28.16, "title": "Món còn thiếu\nmùi kẹo nho", "hi": "kẹo nho"},
  ]);
