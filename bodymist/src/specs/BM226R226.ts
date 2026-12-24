import {v} from '../make';

// BDM30 · dòng 226 (sheet 'Kho y tuong'). Voice: public/voice/b226.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 25/12).
// Cột L ghi Scrapbook doodle, dòng là BDM30 nên dùng template bodymist. Ảnh/clip: kho template (không có clip/ảnh Kho ảnh gắn riêng cho dòng này, không có clip đúng bối cảnh thật của kịch bản).
export default v('BM226R226', 'night', 'voice/b226.mp3', 24.17, 
  [
    {"s": 0.0, "e": 1.47, "t": "Lần đầu trượt băng với crush"},
    {"s": 1.47, "e": 2.46, "t": "té thì không sao"},
    {"s": 2.46, "e": 3.74, "t": "nhưng mùi phải xinh đã!"},
    {"s": 3.74, "e": 5.31, "t": "Mẹo nè: trước khi vào sân"},
    {"s": 5.31, "e": 6.48, "t": "xịt nhẹ một phát lên khăn quàng thôi"},
    {"s": 6.48, "e": 7.71, "t": "đừng xịt dồn lên người"},
    {"s": 7.71, "e": 9.38, "t": "Sân trượt đông người, vận động nhiều"},
    {"s": 9.38, "e": 11.42, "t": "mùi thoang thoảng mới duyên"},
    {"s": 11.42, "e": 13.84, "t": "Trời lạnh thì chọn mùi ngọt ấm như Baby Night, ngọt sâu"},
    {"s": 13.84, "e": 15.11, "t": "ấm áp, quyến rũ nhẹ"},
    {"s": 15.11, "e": 16.73, "t": "crush đứng gần là nhớ liền"},
    {"s": 16.73, "e": 18.81, "t": "Chai mini 30ml nhét gọn túi áo khoác"},
    {"s": 18.81, "e": 19.96, "t": "mang theo đi date quá tiện"},
    {"s": 19.96, "e": 22.93, "t": "Té có thể té, nhưng mùi thì mình chuẩn bị được rồi nha"},
    {"s": 22.93, "e": 24.17, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.74, "vid": "bmv/c010.mp4", "ty": 930, "tag": "lần đầu trượt băng", "title": "Đi date\nvới crush", "hi": "crush"},
    {"kind": "hook", "s": 3.74, "e": 7.71, "img": "bm/sp-night.jpg", "tag": "trước khi vào sân", "title": "Xịt nhẹ 1 phát\nlên khăn quàng", "hi": "khăn quàng"},
    {"kind": "full", "s": 7.71, "e": 11.42, "vid": "bmv/c011.mp4", "ty": 930, "tag": "sân trượt đông người", "title": "Mùi thoang thoảng\nmới duyên", "hi": "thoang thoảng"},
    {"kind": "scent", "s": 11.42, "e": 16.73, "scent": "night", "title": "ngọt sâu, ấm áp, quyến rũ nhẹ", "hi": "ấm áp", "line": "Trời lạnh hợp mùi ngọt ấm"},
    {"kind": "features", "s": 16.73, "e": 19.96, "title": "Nhét gọn túi áo", "hi": "túi áo", "items": ["Mini 30ml", "Nhét túi áo khoác", "Mang đi date tiện"]},
    {"kind": "full", "s": 19.96, "e": 22.6, "vid": "bmv/c014.mp4", "ty": 930, "tag": "té có thể té", "title": "Mùi thì\nchuẩn bị được", "hi": "chuẩn bị"},
    {"kind": "end", "s": 22.6, "e": 24.17, "title": "Mùi xinh đi date", "hi": "xinh", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
