import {v} from '../make';

// BDM30 · CM-427 (sheet 'Kho y tuong' dòng 303). Voice: public/voice/b303.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme joy (Baby Joy). Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Chưa có ảnh túi quà/doodle thật trong Kho ảnh nên dùng chai thật + clip kho chung. Ghi chú sheet: cần Sếp xác nhận công dụng phụ.
export default v('CM427', 'joy', 'voice/b303.mp3', 25.42, [
    {"s": 0.05, "e": 1.48, "t": "Tặng bạn thân túi quà Noel mà"},
    {"s": 1.48, "e": 2.86, "t": "chỉ nhìn thôi thì chưa đủ đâu"},
    {"s": 2.86, "e": 4.86, "t": "phải ngửi nữa! Mẹo này làm cực nhanh"},
    {"s": 4.86, "e": 6.18, "t": "Đầu tiên, vẽ doodle một chiếc"},
    {"s": 6.18, "e": 7.84, "t": "túi quà thật xinh lên túi giấy"},
    {"s": 7.84, "e": 9.63, "t": "thêm chai tím nho nhỏ cho có điểm nhấn"},
    {"s": 9.63, "e": 10.93, "t": "Tiếp theo, xịt nhẹ một chút"},
    {"s": 10.93, "e": 12.68, "t": "Baby Joy hương kẹo nho lên túi"},
    {"s": 12.68, "e": 14.69, "t": "Thế là xong! Lúc bạn thân mở túi ra"},
    {"s": 14.69, "e": 16.07, "t": "mùi kẹo nho ngọt lịm bay lên"},
    {"s": 16.07, "e": 18.15, "t": "đáng yêu đến mức cô nàng sẽ la lên cho coi"},
    {"s": 18.15, "e": 19.42, "t": "Không cần giấy gói đắt tiền"},
    {"s": 19.42, "e": 20.39, "t": "chỉ cần một chút mùi là best friend"},
    {"s": 20.39, "e": 22.64, "t": "nhớ món quà của bạn cả mùa Noel"},
    {"s": 22.64, "e": 24.72, "t": "Thử ngay nha, nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {"kind": "hook", "s": 0, "e": 2.86, "tag": "quà Noel", "title": "Túi quà Noel\ntặng bạn thân", "hi": "Noel"},
    {"kind": "full", "s": 2.86, "e": 6.18, "vid": "kho/CLIP020.mp4", "title": "Không chỉ nhìn\nphải ngửi nữa", "hi": "ngửi"},
    {"kind": "occasion", "s": 6.18, "e": 9.63, "title": "Vẽ doodle\ntúi quà xinh", "hi": "doodle", "items": ["Túi giấy", "Túi quà", "Chai tím", "Điểm nhấn"]},
    {"kind": "hook", "s": 9.63, "e": 12.68, "tag": "Baby Joy", "title": "Xịt nhẹ một chút\nhương kẹo nho", "hi": "kẹo nho"},
    {"kind": "full", "s": 12.68, "e": 16.07, "vid": "kho/CLIP036.mp4", "title": "Mở túi ra\nkẹo nho bay lên", "hi": "kẹo nho"},
    {"kind": "scent", "s": 16.07, "e": 19.42, "title": "kẹo nho đáng yêu", "hi": "đáng yêu"},
    {"kind": "full", "s": 19.42, "e": 22.64, "vid": "kho/CLIP030.mp4", "title": "Một chút mùi\nbạn nhớ cả Noel", "hi": "cả Noel"},
    {"kind": "end", "s": 22.64, "e": 25.42, "title": "Thử ngay nha\nbạn thân sẽ la", "hi": "Thử ngay"},
  ]);
