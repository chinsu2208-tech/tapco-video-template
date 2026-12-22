import {v} from '../make';

// BDM30 · dòng 243 (sheet 'Kho y tuong'). Voice: public/voice/b243.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ, ca 23/12).
// Template: bodymist theme angel. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Ảnh/clip: kho chung + UGC Angel; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('BM243R243', 'angel', 'voice/b243.mp3', 26.11,
  [
    {"s": 0.0, "e": 2.06, "t": "Baby Angel là mùi gì mà ai ngửi cũng bảo tiểu thư ghê?"},
    {"s": 2.06, "e": 3.32, "t": "Bong bóng một mùi gì?"},
    {"s": 3.32, "e": 4.88, "t": "Là mùi tiểu thư sang chảnh"},
    {"s": 4.88, "e": 6.39, "t": "hơi điệu đà như chiếc nơ xinh"},
    {"s": 6.39, "e": 8.76, "t": "gắn lên outfit của bạn Bong bóng hai hợp dịp nào?"},
    {"s": 8.76, "e": 10.61, "t": "Tiệc lớp, chụp ảnh sống ảo"},
    {"s": 10.61, "e": 11.94, "t": "hay đi date với crush đều"},
    {"s": 11.94, "e": 13.6, "t": "lên hình lên hương luôn Bong bóng ba"},
    {"s": 13.6, "e": 14.71, "t": "xịt sao cho xinh?"},
    {"s": 14.71, "e": 15.73, "t": "Chỉ một đến hai phát"},
    {"s": 15.73, "e": 17.39, "t": "cách người khoảng một gang tay"},
    {"s": 17.39, "e": 18.65, "t": "điệu vừa đủ chứ không nồng"},
    {"s": 18.65, "e": 20.63, "t": "Chai mini bỏ túi mang đi học hay đi chơi"},
    {"s": 20.63, "e": 22.55, "t": "với bạn thân đều tiện Vậy là biết rồi nhé"},
    {"s": 22.55, "e": 24.53, "t": "Baby Angel chính là mùi tiểu thư ghê đó"},
    {"s": 24.53, "e": 26.06, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "hook", "s": 0, "e": 3.32, "tag": "ai ngửi cũng bảo", "title": "Baby Angel\nmùi gì vậy?", "hi": "mùi gì"},
    {"kind": "scent", "s": 3.32, "e": 7.31, "title": "tiểu thư sang chảnh", "hi": "sang chảnh"},
    {"kind": "full", "s": 7.31, "e": 10.61, "img": "bm/u-selfie-rap.jpg", "ty": 1030, "title": "Tiệc lớp\nsống ảo", "hi": "sống ảo"},
    {"kind": "occasion", "s": 10.61, "e": 13.6, "title": "Hợp dịp nào?", "hi": "dịp nào", "items": ["Tiệc lớp", "Sống ảo", "Đi date", "Crush"]},
    {"kind": "full", "s": 13.6, "e": 17.39, "vid": "bmv/k5.mp4", "ty": 1030, "title": "Xịt 1–2 phát\ncách một gang tay", "hi": "1–2 phát"},
    {"kind": "full", "s": 17.39, "e": 20.63, "img": "bm/u-ca-phe.jpg", "ty": 1030, "title": "Điệu vừa đủ\nchai mini bỏ túi", "hi": "bỏ túi"},
    {"kind": "full", "s": 20.63, "e": 22.55, "vid": "bmv/k1.mp4", "ty": 1030, "title": "Đi học, đi chơi\ncùng bạn thân", "hi": "bạn thân"},
    {"kind": "end", "s": 22.55, "e": 26.11, "title": "Tiểu thư điệu đà", "hi": "điệu đà", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
