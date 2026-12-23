import {v} from '../make';

// BDM30 · dòng 235 (sheet 'Kho y tuong'). Voice: public/voice/b235.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 24/12).
// Cột L ghi Scrapbook doodle, dòng là BDM30 nên dùng template bodymist. Template bodymist theme soft. Ảnh/clip: clip đời thường kho chung (không dùng UGC Angel vì dòng nêu tên Baby Soft); không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('BM235R235', 'soft', 'voice/b235.mp3', 25.85,
  [
    {"s": 0.0, "e": 1.39, "t": "Thơm vừa hay thơm quá?"},
    {"s": 1.39, "e": 3.04, "t": "Thử bài test 1 bước chân này nè"},
    {"s": 3.04, "e": 4.35, "t": "Mũi mình quen mùi nhanh lắm"},
    {"s": 4.35, "e": 5.54, "t": "nên đừng tin mũi mình"},
    {"s": 5.54, "e": 7.84, "t": "Xịt Baby Soft hoa ngọt mềm đúng một phát thôi"},
    {"s": 7.84, "e": 8.91, "t": "rồi nhờ best friend đứng cách mình một"},
    {"s": 8.91, "e": 10.44, "t": "bước chân ngửi thử"},
    {"s": 10.44, "e": 12.12, "t": "Thoang thoảng dịu dàng là vừa đẹp"},
    {"s": 12.12, "e": 13.91, "t": "Còn xộc mũi là quá tay rồi nha"},
    {"s": 13.91, "e": 15.55, "t": "đi học hay đi date đều dễ làm người ta ngợp"},
    {"s": 15.55, "e": 17.61, "t": "Chai mini 30ml bỏ túi sẵn đó, xịt vừa phải"},
    {"s": 17.61, "e": 19.14, "t": "cần thì dặm thêm, không lo thiếu thơm"},
    {"s": 19.14, "e": 21.11, "t": "Vậy nên thơm hay không"},
    {"s": 21.11, "e": 22.27, "t": "để người đứng gần chấm điểm cho chuẩn"},
    {"s": 22.27, "e": 23.8, "t": "Một bước chân là biết ngay vừa hay quá"},
    {"s": 23.8, "e": 25.85, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "hook", "s": 0, "e": 3.04, "tag": "thơm vừa hay thơm quá?", "title": "Thử bài test\n1 bước chân", "hi": "1 bước chân"},
    {"kind": "full", "s": 3.04, "e": 5.54, "vid": "kho/CLIP020.mp4", "ty": 930, "tag": "mũi mình quen mùi nhanh", "title": "Đừng tin\nmũi mình", "hi": "mũi mình"},
    {"kind": "scent", "s": 5.54, "e": 7.84, "title": "hoa ngọt mềm", "hi": "ngọt mềm"},
    {"kind": "full", "s": 7.84, "e": 10.44, "vid": "bmv/c017.mp4", "ty": 930, "tag": "nhờ best friend", "title": "Đứng cách\nmột bước chân", "hi": "một bước chân"},
    {"kind": "full", "s": 10.44, "e": 13.91, "vid": "kho/CLIP030.mp4", "ty": 930, "tag": "xộc mũi là quá tay", "title": "Thoang thoảng\nlà vừa đẹp", "hi": "vừa đẹp"},
    {"kind": "full", "s": 13.91, "e": 17.61, "vid": "kho/CLIP023.mp4", "ty": 930, "tag": "đi học hay đi date", "title": "Đừng làm\nngười ta ngợp", "hi": "ngợp"},
    {"kind": "hook", "s": 17.61, "e": 21.11, "img": "bm/sp-soft.jpg", "tag": "chai mini 30ml bỏ túi", "title": "Xịt vừa phải\ncần thì dặm thêm", "hi": "vừa phải"},
    {"kind": "full", "s": 21.11, "e": 23.8, "vid": "kho/CLIP036.mp4", "ty": 930, "tag": "một bước chân là biết", "title": "Bạn đứng gần\nchấm điểm", "hi": "chấm điểm"},
    {"kind": "end", "s": 23.8, "e": 25.85, "title": "Vừa hay quá tay", "hi": "vừa", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
