import {v} from '../make';

// BDM30 · dòng 227 (sheet 'Kho y tuong'). Voice: public/voice/b227.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 25/12).
// Cột L ghi Scrapbook doodle, dòng là BDM30 nên dùng template bodymist. Ảnh/clip: kho template (không có clip/ảnh Kho ảnh gắn riêng cho dòng này, không có clip đúng bối cảnh thật của kịch bản).
export default v('BM227R227', 'joy', 'voice/b227.mp3', 26.42, 
  [
    {"s": 0.0, "e": 1.14, "t": "Phòng karaoke kín mít"},
    {"s": 1.14, "e": 2.2, "t": "crush ngồi sát bên"},
    {"s": 2.2, "e": 3.36, "t": "xịt sao cho khỏi ngộp?"},
    {"s": 3.36, "e": 4.66, "t": "Đáp án là đừng xịt trong phòng nha"},
    {"s": 4.66, "e": 6.42, "t": "Phòng bé xíu mà tám đứa chen nhau"},
    {"s": 6.42, "e": 8.06, "t": "xịt thêm tại chỗ là mùi đặc quánh liền"},
    {"s": 8.06, "e": 9.61, "t": "Mẹo nè: đứng trước cửa phòng"},
    {"s": 9.61, "e": 11.21, "t": "xịt đúng một phát Baby Joy kẹo nho"},
    {"s": 11.21, "e": 12.14, "t": "rồi hãy bước vào"},
    {"s": 12.14, "e": 13.76, "t": "Mùi theo bạn vào phòng nhẹ nhàng"},
    {"s": 13.76, "e": 14.66, "t": "ngồi sát crush vẫn dễ chịu"},
    {"s": 14.66, "e": 16.68, "t": "thơm kiểu kẹo ngọt đáng yêu chứ không"},
    {"s": 16.68, "e": 17.42, "t": "phải kiểu đập vào mặt"},
    {"s": 17.42, "e": 18.69, "t": "Chai tím mini bỏ túi"},
    {"s": 18.69, "e": 21.51, "t": "cứ nhớ một câu thôi: một phát, xịt ngoài cửa, rồi vào"},
    {"s": 21.51, "e": 23.72, "t": "Lần tới đi karaoke với hội bạn thân"},
    {"s": 23.72, "e": 24.72, "t": "thử liền để khỏi ngộp nha"},
    {"s": 24.72, "e": 26.42, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 4.66, "vid": "bmv/c014.mp4", "ty": 930, "tag": "phòng karaoke kín mít", "title": "Crush ngồi sát\nxịt sao khỏi ngộp?", "hi": "khỏi ngộp"},
    {"kind": "hook", "s": 4.66, "e": 8.06, "img": "bm/sp-joy.jpg", "tag": "tám đứa chen nhau", "title": "Đừng xịt\ntrong phòng", "hi": "đừng xịt"},
    {"kind": "scent", "s": 8.06, "e": 12.14, "scent": "joy", "title": "kẹo nho đáng yêu", "hi": "kẹo nho", "line": "Một phát trước cửa, rồi vào"},
    {"kind": "full", "s": 12.14, "e": 17.42, "vid": "bmv/c011.mp4", "ty": 930, "tag": "thơm kiểu kẹo ngọt", "title": "Ngồi sát crush\nvẫn dễ chịu", "hi": "dễ chịu"},
    {"kind": "features", "s": 17.42, "e": 21.51, "title": "Nhớ một câu thôi", "hi": "một câu", "items": ["Một phát", "Xịt ngoài cửa", "Rồi vào"]},
    {"kind": "full", "s": 21.51, "e": 24.2, "vid": "bmv/c016.mp4", "ty": 930, "tag": "lần tới đi karaoke", "title": "Thử với\nhội bạn thân", "hi": "hội bạn thân"},
    {"kind": "end", "s": 24.2, "e": 26.42, "title": "Khỏi ngộp nha", "hi": "khỏi ngộp", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
