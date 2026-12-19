import {v} from '../make';

// BDM30 · dòng 293 (CM-431 Baby Night, date Tết Dương lịch). Voice: public/voice/b293.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ).
// Template: bodymist theme night. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM431R293', 'night', 'voice/b293.mp3', 23.51,
  [
    {"s": 0.0, "e": 1.13, "t": "Đi date đêm Tết Dương lịch mà"},
    {"s": 1.13, "e": 2.34, "t": "bạn chọn outfit kỹ vậy"},
    {"s": 2.34, "e": 3.6, "t": "còn mùi thì xịt đại hả?"},
    {"s": 3.6, "e": 5.53, "t": "Mùi hương cũng là outfit vô hình đó nha"},
    {"s": 5.53, "e": 6.73, "t": "Buổi tối pháo hoa thì mình"},
    {"s": 6.73, "e": 7.75, "t": "mặc cho nó ngọt sâu"},
    {"s": 7.75, "e": 8.13, "t": "ấm áp"},
    {"s": 8.13, "e": 9.46, "t": "quyến rũ với Baby Night"},
    {"s": 9.46, "e": 10.33, "t": "Mẹo nhỏ nè:"},
    {"s": 10.33, "e": 11.8, "t": "xịt trước khi ra khỏi nhà một chút"},
    {"s": 11.8, "e": 12.75, "t": "đừng xịt quá tay"},
    {"s": 12.75, "e": 13.89, "t": "vì mùi ngọt ấm thơm vừa đủ"},
    {"s": 13.89, "e": 15.2, "t": "là crush đã nhớ rồi"},
    {"s": 15.2, "e": 16.21, "t": "Chai nhỏ xíu bỏ túi xách là"},
    {"s": 16.21, "e": 17.43, "t": "mang theo thoải mái"},
    {"s": 17.43, "e": 18.4, "t": "Chuẩn bị mùi xong là outfit vô"},
    {"s": 18.4, "e": 19.95, "t": "hình của bạn hoàn chỉnh"},
    {"s": 19.95, "e": 21.6, "t": "đêm pháo hoa chỉ việc tỏa sáng"},
    {"s": 21.6, "e": 22.99, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.6, "vid": "kho/CLIP030.mp4", "tag": "Tết Dương lịch", "title": "Chọn outfit kỹ\nmùi xịt đại?", "hi": "xịt đại"},
    {"kind": "hook", "s": 3.6, "e": 6.73, "tag": "outfit vô hình", "title": "Mùi hương cũng\nlà outfit vô hình", "hi": "vô hình"},
    {"kind": "scent", "s": 6.73, "e": 9.46, "title": "ngọt sâu, ấm áp, quyến rũ", "hi": "ấm áp"},
    {"kind": "full", "s": 9.46, "e": 13.89, "vid": "kho/CLIP020.mp4", "title": "Xịt trước khi ra\nkhỏi nhà một chút", "hi": "một chút"},
    {"kind": "full", "s": 13.89, "e": 17.43, "vid": "kho/CLIP025.mp4", "title": "Chai nhỏ xíu\nbỏ túi xách", "hi": "bỏ túi xách"},
    {"kind": "occasion", "s": 17.43, "e": 21.6, "title": "Đêm pháo hoa\nchỉ việc tỏa sáng", "hi": "tỏa sáng", "items": ["Đi date", "Pháo hoa", "Tết Dương lịch", "Crush"]},
    {"kind": "end", "s": 21.6, "e": 23.51, "title": "Pháo hoa đêm nay\nthơm ngọt ấm", "hi": "ngọt ấm"},
  ]);
