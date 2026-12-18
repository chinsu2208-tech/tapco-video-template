import {v} from '../make';

// BDM30 · CM423 (sheet 'Kho y tuong' dòng 299). Voice: public/voice/b299.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme joy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm). Video nhắc 3 mùi (Soft, Angel, Joy) nên cảnh scent đổi màu theo từng mùi, theme chính theo ghi chú sheet là Baby Joy.
export default v('CM423', 'joy', 'voice/b299.mp3', 25.7, [
    {"s": 0.05, "e": 2.01, "t": "Bữa cơm đoàn viên mà em họ ngồi kế bên"},
    {"s": 2.01, "e": 2.65, "t": "thì xịt mùi gì cho đỡ sai?"},
    {"s": 2.65, "e": 4.33, "t": "Mẹo nhỏ nè: đừng chọn mùi cho đỡ sai,"},
    {"s": 4.33, "e": 6.87, "t": "hãy chọn tính cách mình muốn mang đến mâm cơm."},
    {"s": 6.87, "e": 8.91, "t": "Muốn nhẹ nhàng nữ tính thì có Baby Soft."},
    {"s": 8.91, "e": 11.25, "t": "Muốn tiểu thư điệu đà thì có Baby Angel."},
    {"s": 11.25, "e": 13.51, "t": "Còn muốn cả bàn ăn vui như được mở hộp kẹo"},
    {"s": 13.51, "e": 15.86, "t": "thì chọn Baby Joy, kẹo nho đáng yêu xỉu luôn."},
    {"s": 15.86, "e": 17.99, "t": "Chai tím bé xíu bỏ túi xách là mang theo được,"},
    {"s": 17.99, "e": 18.85, "t": "đi ăn cơm Tết cũng gọn."},
    {"s": 18.85, "e": 21.01, "t": "Vậy nên bữa cơm đoàn viên năm nay,"},
    {"s": 21.01, "e": 22.66, "t": "đừng chỉ chọn mùi cho đỡ sai nha,"},
    {"s": 22.66, "e": 24.23, "t": "chọn tính cách đáng yêu luôn."},
    {"s": 24.23, "e": 25.25, "t": "Nghía giỏ hàng bên dưới nha."},
  ],
  [
    {"kind": "full", "s": 0, "e": 2.65, "vid": "kho/CLIP023.mp4", "tag": "cơm đoàn viên", "title": "Em họ ngồi kế\nxịt mùi gì đây?", "hi": "mùi gì"},
    {"kind": "hook", "s": 2.65, "e": 6.87, "tag": "mẹo nhỏ", "title": "Chọn tính cách\nđừng chọn cho đỡ sai", "hi": "tính cách"},
    {"kind": "scent", "s": 6.87, "e": 8.91, "scent": "soft", "title": "hoa ngọt mềm, nữ tính", "hi": "nữ tính"},
    {"kind": "scent", "s": 8.91, "e": 11.25, "scent": "angel", "title": "tiểu thư điệu đà", "hi": "điệu đà"},
    {"kind": "scent", "s": 11.25, "e": 15.86, "scent": "joy", "title": "kẹo nho đáng yêu", "hi": "kẹo nho"},
    {"kind": "full", "s": 15.86, "e": 18.85, "vid": "kho/CLIP038.mp4", "title": "Chai bé xíu\nbỏ túi xách", "hi": "bỏ túi xách"},
    {"kind": "occasion", "s": 18.85, "e": 24.23, "title": "Chọn tính cách\nđáng yêu luôn", "hi": "đáng yêu", "items": ["Cơm đoàn viên", "Cơm Tết", "Bỏ túi xách", "Đáng yêu"]},
    {"kind": "end", "s": 24.23, "e": 25.7, "title": "Chọn tính cách\nđáng yêu nha", "hi": "đáng yêu"},
  ]);
