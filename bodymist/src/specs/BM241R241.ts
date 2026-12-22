import {v} from '../make';

// BDM30 · dòng 241 (sheet 'Kho y tuong'). Voice: public/voice/b241.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ, ca 23/12).
// Template: bodymist theme joy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Ảnh/clip: kho chung + UGC Angel; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('BM241R241', 'joy', 'voice/b241.mp3', 29.21,
  [
    {"s": 0.0, "e": 1.64, "t": "Đứng chen giữa 5.000 người xem concert"},
    {"s": 1.64, "e": 3.64, "t": "mùi kẹo nho này là bí mật nhỏ của mình"},
    {"s": 3.64, "e": 4.84, "t": "Bí mật nằm ở đúng một"},
    {"s": 4.84, "e": 6.66, "t": "phát xịt trước khi vào cổng thế thôi"},
    {"s": 6.66, "e": 8.31, "t": "Đừng xịt giữa đám đông nha"},
    {"s": 8.31, "e": 9.51, "t": "mình thơm kiểu nhẹ nhàng"},
    {"s": 9.51, "e": 11.56, "t": "người bên cạnh cũng thoải mái"},
    {"s": 11.56, "e": 12.79, "t": "Baby Joy mùi kẹo nho ngọt xỉu"},
    {"s": 12.79, "e": 14.36, "t": "vừa đáng yêu vừa hợp với cả hội"},
    {"s": 14.36, "e": 15.72, "t": "bạn thân đang cầm lightstick tím"},
    {"s": 15.72, "e": 17.95, "t": "Chai mini 30ml nhét vừa túi đeo chéo"},
    {"s": 17.95, "e": 19.29, "t": "nằm ngay cạnh lightstick"},
    {"s": 19.29, "e": 20.7, "t": "lấy ra cũng không vướng"},
    {"s": 20.7, "e": 22.36, "t": "Nên thêm nó vào checklist đi"},
    {"s": 22.36, "e": 24.16, "t": "concert cùng vé với sạc dự phòng đi"},
    {"s": 24.16, "e": 25.86, "t": "Vậy là đứng cả tối vẫn có bí"},
    {"s": 25.86, "e": 27.27, "t": "mật ngọt ngào của riêng mình"},
    {"s": 27.27, "e": 29.16, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.64, "vid": "bmv/c011.mp4", "ty": 1030, "tag": "đi concert", "title": "Chen giữa\n5.000 người", "hi": "5.000 người"},
    {"kind": "hook", "s": 3.64, "e": 8.31, "tag": "trước khi vào cổng", "title": "Bí mật nhỏ\nmột phát xịt", "hi": "một phát"},
    {"kind": "full", "s": 8.31, "e": 11.56, "vid": "bmv/c010.mp4", "ty": 1030, "title": "Đừng xịt\ngiữa đám đông", "hi": "đám đông"},
    {"kind": "scent", "s": 11.56, "e": 15.72, "title": "kẹo nho ngọt xỉu", "hi": "ngọt xỉu"},
    {"kind": "hook", "s": 15.72, "e": 20.7, "img": "bm/sp-joy.jpg", "tag": "cạnh lightstick", "title": "Chai mini 30ml\nvừa túi đeo chéo", "hi": "30ml"},
    {"kind": "occasion", "s": 20.7, "e": 24.16, "title": "Checklist\nđi concert", "hi": "concert", "items": ["Vé", "Sạc dự phòng", "Chai mini", "Lightstick"]},
    {"kind": "full", "s": 24.16, "e": 26.58, "vid": "bmv/c008.mp4", "ty": 1030, "title": "Bí mật ngọt\nriêng mình", "hi": "riêng mình"},
    {"kind": "end", "s": 26.58, "e": 29.21, "title": "Bí mật ngọt ngào", "hi": "ngọt ngào", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
