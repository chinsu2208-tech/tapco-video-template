import {v} from '../make';

// BDM30 · CM-426 (sheet 'Kho y tuong' dòng 302). Voice: public/voice/b302.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme soft (Baby Soft). Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Không có ảnh bao tay/khăn thật trong Kho ảnh nên cảnh checklist dùng sticker chữ. Ghi chú sheet: cần Sếp xác nhận công dụng phụ.
export default v('CM426', 'soft', 'voice/b302.mp3', 27.82, [
    {"s": 0.05, "e": 2.2, "t": "Checklist đi học sáng nay thiếu đúng một món nè"},
    {"s": 2.2, "e": 4.22, "t": "Bao tay len có rồi"},
    {"s": 4.22, "e": 5.12, "t": "khăn quàng có rồi"},
    {"s": 5.12, "e": 6.02, "t": "còn thiếu chai Baby Soft bỏ túi"},
    {"s": 6.02, "e": 7.68, "t": "Hoa ngọt mềm, nhẹ nhàng"},
    {"s": 7.68, "e": 8.87, "t": "nữ tính, hợp đúng kiểu buổi sáng lạnh"},
    {"s": 8.87, "e": 10.43, "t": "mà bạn chỉ muốn dịu dàng một chút"},
    {"s": 10.43, "e": 13.22, "t": "Mẹo nhỏ thôi: cất chai nhỏ xíu vào túi áo hay cặp"},
    {"s": 13.22, "e": 14.3, "t": "ngay cạnh đôi bao tay"},
    {"s": 14.3, "e": 16.06, "t": "Mỗi lần xỏ bao tay là nhớ liền"},
    {"s": 16.06, "e": 17.6, "t": "thêm một chút hoa ngọt cho ngày đi học"},
    {"s": 17.6, "e": 18.85, "t": "từ bạn cùng bàn tới lớp trưởng"},
    {"s": 18.85, "e": 20.2, "t": "cũng muốn hỏi bạn xài mùi gì"},
    {"s": 20.2, "e": 21.16, "t": "Nhỏ gọn thế này"},
    {"s": 21.16, "e": 22.29, "t": "bỏ túi đi đâu cũng tiện"},
    {"s": 22.29, "e": 23.65, "t": "cả đi date cuối tuần cũng hợp"},
    {"s": 23.65, "e": 25.34, "t": "Vậy là checklist đủ món rồi nha"},
    {"s": 25.34, "e": 27.12, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 4.22, "vid": "kho/CLIP019.mp4", "tag": "checklist đi học", "title": "Sáng nay\nthiếu đúng một món", "hi": "một món"},
    {"kind": "occasion", "s": 4.22, "e": 6.02, "title": "Đã có rồi", "hi": "có rồi", "items": ["Bao tay len", "Khăn quàng", "Đi học", "Sáng lạnh"]},
    {"kind": "scent", "s": 6.02, "e": 10.43, "title": "hoa ngọt mềm, nữ tính", "hi": "hoa ngọt mềm"},
    {"kind": "hook", "s": 10.43, "e": 14.3, "tag": "mẹo nhỏ", "title": "Chai nhỏ xíu\ncạnh đôi bao tay", "hi": "bao tay"},
    {"kind": "full", "s": 14.3, "e": 18.85, "vid": "kho/CLIP026.mp4", "title": "Xỏ bao tay\nlà nhớ liền", "hi": "nhớ liền"},
    {"kind": "full", "s": 18.85, "e": 21.16, "img": "kho/IMG030.jpg", "title": "Bạn cùng bàn\nhỏi xài mùi gì", "hi": "mùi gì"},
    {"kind": "features", "s": 21.16, "e": 23.65, "title": "Nhỏ gọn\nđi đâu cũng tiện", "hi": "Nhỏ gọn", "items": ["Nhỏ gọn bỏ túi", "Hợp đi học", "Hợp đi date"]},
    {"kind": "end", "s": 23.65, "e": 27.82, "title": "Checklist\nđủ món rồi nha", "hi": "đủ món"},
  ]);
