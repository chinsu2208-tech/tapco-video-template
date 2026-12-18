import {v} from '../make';

// BDM30 · CM424 (sheet 'Kho y tuong' dòng 300). Voice: public/voice/b300.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme night. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm). Ghi chú sheet: cần Sếp xác nhận công dụng phụ (xịt lên khăn).
export default v('CM424', 'night', 'voice/b300.mp3', 22.32, [
    {"s": 0.05, "e": 1.33, "t": "Khăn len ấm tay rồi, còn ấm mũi thì sao?"},
    {"s": 1.33, "e": 3.93, "t": "Đêm cuối năm đi dạo với crush hay bạn thân,"},
    {"s": 3.93, "e": 5.82, "t": "bạn quàng khăn là có cái ấm của len rồi."},
    {"s": 5.82, "e": 7.76, "t": "Giờ thêm cái ấm của mùi hương nữa nha."},
    {"s": 7.76, "e": 9.47, "t": "Thử xịt nhẹ Baby Night lên khăn,"},
    {"s": 9.47, "e": 11.13, "t": "ngọt sâu, ấm áp, quyến rũ,"},
    {"s": 11.13, "e": 12.27, "t": "như ôm cả đêm lạnh vào một góc nhỏ."},
    {"s": 12.27, "e": 14.09, "t": "Chai bé xíu bỏ túi, đi date hay"},
    {"s": 14.09, "e": 16.18, "t": "đi chơi lễ đều mang theo được."},
    {"s": 16.18, "e": 18.71, "t": "Khăn len ấm bằng tay, Baby Night ấm bằng mùi hương,"},
    {"s": 18.71, "e": 21.03, "t": "đủ bộ outfit mùi hương cho đêm cuối năm luôn."},
    {"s": 21.03, "e": 21.87, "t": "Nghía giỏ hàng bên dưới nha."},
  ],
  [
    {"kind": "full", "s": 0, "e": 2.91, "vid": "kho/CLIP026.mp4", "tag": "đêm cuối năm", "title": "Ấm tay rồi\ncòn ấm mũi?", "hi": "ấm mũi"},
    {"kind": "full", "s": 2.91, "e": 5.82, "vid": "kho/CLIP023.mp4", "title": "Ấm tay rồi\ncòn ấm mũi?", "hi": "ấm mũi"},
    {"kind": "hook", "s": 5.82, "e": 7.76, "tag": "Baby Night", "title": "Thêm ấm\nmùi hương", "hi": "mùi hương"},
    {"kind": "scent", "s": 7.76, "e": 12.27, "title": "ngọt sâu, ấm áp, quyến rũ", "hi": "ấm áp"},
    {"kind": "full", "s": 12.27, "e": 16.18, "vid": "kho/CLIP036.mp4", "title": "Chai bé xíu\nbỏ túi mang đi", "hi": "bỏ túi"},
    {"kind": "occasion", "s": 16.18, "e": 21.03, "title": "Đủ bộ outfit\nmùi hương", "hi": "mùi hương", "items": ["Đêm cuối năm", "Đi dạo", "Đi date", "Đi chơi lễ"]},
    {"kind": "end", "s": 21.03, "e": 22.32, "title": "Đêm cuối năm\nthơm ấm nha", "hi": "thơm ấm"},
  ]);
