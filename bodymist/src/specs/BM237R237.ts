import {v} from '../make';

// BDM30 · dòng 237 (sheet 'Kho y tuong'). Voice: public/voice/b237.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 24/12).
// Cột L ghi Scrapbook doodle, dòng là BDM30 nên dùng template bodymist. Template bodymist theme night. Ảnh/clip: clip cặp đôi không sản phẩm (kho chung), không có clip lẩu thật; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('BM237R237', 'night', 'voice/b237.mp3', 26.4,
  [
    {"s": 0.0, "e": 2.55, "t": "Ăn lẩu xong mới nhớ ra còn đi dạo với crush?"},
    {"s": 2.55, "e": 3.93, "t": "Khoan xịt dồn trong quán nha"},
    {"s": 3.93, "e": 5.33, "t": "hương sẽ quện với mùi nồi lẩu"},
    {"s": 5.33, "e": 6.35, "t": "nặng và lẫn lắm"},
    {"s": 6.35, "e": 8.05, "t": "Bước ra cửa quán, tìm chỗ thoáng"},
    {"s": 8.05, "e": 9.75, "t": "rồi rút chai mini Baby Night ra"},
    {"s": 9.75, "e": 11.6, "t": "Xịt nhẹ đúng một phát lên áo khoác thôi"},
    {"s": 11.6, "e": 12.8, "t": "ngọt ấm quyến rũ liền"},
    {"s": 12.8, "e": 14.75, "t": "như bật công tắc mở màn hai của buổi hẹn"},
    {"s": 14.75, "e": 17.98, "t": "Chai nhỏ xíu bỏ túi nên rút ra kín đáo cực tự nhiên"},
    {"s": 17.98, "e": 19.25, "t": "Vậy là màn một lẩu nghi ngút"},
    {"s": 19.25, "e": 21.28, "t": "màn hai thơm tho đi dạo cùng crush"},
    {"s": 21.28, "e": 22.49, "t": "tự tin sánh bước luôn"},
    {"s": 22.49, "e": 24.91, "t": "Nhớ lần sau ăn lẩu xong là ra ngoài xịt nha"},
    {"s": 24.91, "e": 26.4, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.93, "vid": "bmv/c011.mp4", "ty": 930, "tag": "ăn lẩu xong", "title": "Còn đi dạo\nvới crush?", "hi": "crush"},
    {"kind": "hook", "s": 3.93, "e": 6.35, "tag": "khoan xịt trong quán", "title": "Đừng xịt dồn\ntrong quán", "hi": "đừng xịt"},
    {"kind": "full", "s": 6.35, "e": 9.75, "vid": "bmv/c013.mp4", "ty": 930, "tag": "bước ra cửa quán", "title": "Tìm chỗ\nthoáng", "hi": "thoáng"},
    {"kind": "scent", "s": 9.75, "e": 12.8, "title": "ngọt ấm quyến rũ", "hi": "quyến rũ"},
    {"kind": "full", "s": 12.8, "e": 15.0, "vid": "bmv/c008.mp4", "ty": 930, "tag": "xịt nhẹ một phát", "title": "Mở màn hai\ncủa buổi hẹn", "hi": "màn hai"},
    {"kind": "hook", "s": 15.0, "e": 17.98, "img": "bm/sp-night.jpg", "tag": "bỏ túi kín đáo", "title": "Chai mini\nrút ra tự nhiên", "hi": "chai mini"},
    {"kind": "full", "s": 17.98, "e": 21.28, "vid": "bmv/c010.mp4", "ty": 930, "tag": "màn hai", "title": "Thơm tho đi dạo\ncùng crush", "hi": "cùng crush"},
    {"kind": "full", "s": 21.28, "e": 23.9, "vid": "bmv/c014.mp4", "ty": 930, "tag": "nhớ nha", "title": "Ăn lẩu xong\nra ngoài xịt", "hi": "ra ngoài xịt"},
    {"kind": "end", "s": 23.9, "e": 26.4, "title": "Màn hai thơm tho", "hi": "thơm tho", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
