import {v} from '../make';

// BDM30 · dòng 294 (CM-432 Baby Puffy, xịt 1-2 phát đi học). Voice: public/voice/b294.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ).
// Template: bodymist theme puffy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM432R294', 'puffy', 'voice/b294.mp3', 26.22,
  [
    {"s": 0.0, "e": 1.29, "t": "Đi học mà xịt body"},
    {"s": 1.29, "e": 2.77, "t": "bao nhiêu phát thì không bị lố?"},
    {"s": 2.77, "e": 4.79, "t": "Đáp án là một hoặc hai phát thôi nha"},
    {"s": 4.79, "e": 6.21, "t": "Một phát lúc ra khỏi nhà"},
    {"s": 6.21, "e": 7.69, "t": "nếu thích thì thêm một phát nữa"},
    {"s": 7.69, "e": 8.67, "t": "vậy là đủ nhẹ nhàng ngồi cạnh bạn"},
    {"s": 8.67, "e": 9.63, "t": "cùng bàn mà không ai thấy nồng"},
    {"s": 9.63, "e": 11.8, "t": "Khách của shop kể Baby Puffy thơm"},
    {"s": 11.8, "e": 12.97, "t": "kiểu phấn em bé mềm mềm"},
    {"s": 12.97, "e": 13.84, "t": "dễ chịu"},
    {"s": 13.84, "e": 14.43, "t": "mang đi học cực hợp"},
    {"s": 14.43, "e": 15.47, "t": "Chai thì bé xíu"},
    {"s": 15.47, "e": 16.55, "t": "nhét vào cặp cạnh hộp bút"},
    {"s": 16.55, "e": 17.68, "t": "cuốn sổ"},
    {"s": 17.68, "e": 18.26, "t": "gói kẹo là vừa xinh"},
    {"s": 18.26, "e": 20.21, "t": "Cần thơm lại thì lôi ra xịt một phát"},
    {"s": 20.21, "e": 21.31, "t": "gọn lẹ"},
    {"s": 21.31, "e": 22.73, "t": "Vậy nên đi học đừng xịt nhiều"},
    {"s": 22.73, "e": 24.53, "t": "một hai phát với chai bỏ túi là đủ rồi"},
    {"s": 24.53, "e": 25.72, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 2.77, "vid": "kho/CLIP026.mp4", "tag": "đi học", "title": "Xịt body\nbao nhiêu là lố?", "hi": "bao nhiêu"},
    {"kind": "hook", "s": 2.77, "e": 6.21, "tag": "đáp án", "title": "Một hoặc hai\nphát thôi nha", "hi": "hai phát"},
    {"kind": "full", "s": 6.21, "e": 9.63, "vid": "kho/CLIP038.mp4", "title": "Nhẹ nhàng ngồi cạnh\nbạn cùng bàn", "hi": "nhẹ nhàng"},
    {"kind": "scent", "s": 9.63, "e": 14.43, "title": "phấn em bé mềm mềm, dễ chịu", "hi": "dễ chịu"},
    {"kind": "full", "s": 14.43, "e": 18.26, "img": "kho/IMG032.jpg", "title": "Chai bé xíu\nnhét vừa cặp", "hi": "nhét vừa cặp"},
    {"kind": "full", "s": 18.26, "e": 21.31, "vid": "kho/CLIP019.mp4", "title": "Cần thơm lại\nxịt một phát gọn lẹ", "hi": "một phát"},
    {"kind": "occasion", "s": 21.31, "e": 24.53, "title": "Đi học xịt 1-2 phát\nlà đủ rồi", "hi": "1-2 phát", "items": ["Đi học", "Bạn cùng bàn", "Bỏ túi", "Xịt lại"]},
    {"kind": "end", "s": 24.53, "e": 26.22, "title": "Một hai phát\nlà đủ xinh", "hi": "đủ xinh"},
  ]);
