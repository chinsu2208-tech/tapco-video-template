import {v} from '../make';

// BDM30 · dòng 242 (sheet 'Kho y tuong'). Voice: public/voice/b242.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ, ca 23/12).
// Template: bodymist theme puffy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Ảnh/clip: kho chung + UGC Angel; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('BM242R242', 'puffy', 'voice/b242.mp3', 30.89,
  [
    {"s": 0.0, "e": 1.87, "t": "Chai thơm bé xíu của bạn đang nằm ở đâu?"},
    {"s": 1.87, "e": 3.1, "t": "Đừng là chỗ này nha"},
    {"s": 3.1, "e": 5.67, "t": "Chai mini chỉ sợ đúng hai thứ nóng và bị ép"},
    {"s": 5.67, "e": 7.43, "t": "Nên cốp xe máy giữa trưa là no"},
    {"s": 7.43, "e": 9.1, "t": "bậu cửa sổ nắng gắt cũng no luôn"},
    {"s": 9.1, "e": 11.08, "t": "Còn túi quần sau khi ngồi cả buổi á"},
    {"s": 11.08, "e": 12.87, "t": "chai bị ép bẹp dí tội lắm luôn"},
    {"s": 12.87, "e": 14.89, "t": "Muốn bé Baby Puffy thơm phức"},
    {"s": 14.89, "e": 17.02, "t": "ngọt ngào đi học đi date với bạn cả ngày thì"},
    {"s": 17.02, "e": 18.73, "t": "cho bé một chỗ ở riêng nha"},
    {"s": 18.73, "e": 19.96, "t": "Ngăn nhỏ trong balo hoặc"},
    {"s": 19.96, "e": 22.17, "t": "túi áo khoác là nhà xịn nhất mát mẻ, êm ái"},
    {"s": 22.17, "e": 24.07, "t": "lại lấy ra xịt cái là thơm liền"},
    {"s": 24.07, "e": 26.58, "t": "Nhớ nhé, tránh nóng tránh ép là bé xinh mãi"},
    {"s": 26.58, "e": 28.0, "t": "Giờ thì chai thơm bé xíu"},
    {"s": 28.0, "e": 29.28, "t": "của bạn đã có nhà mới rồi đó"},
    {"s": 29.28, "e": 30.84, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.1, "img": "kho/IMG030.jpg", "ty": 1030, "title": "Chai bé xíu\nnằm ở đâu?", "hi": "nằm ở đâu?"},
    {"kind": "hook", "s": 3.1, "e": 5.67, "tag": "chỉ sợ 2 thứ", "title": "Chai mini sợ\nnóng và ép", "hi": "nóng và ép"},
    {"kind": "hook", "s": 5.67, "e": 7.43, "tag": "đừng để chai ở đây", "title": "Cốp xe máy\ngiữa trưa: no", "hi": "no"},
    {"kind": "hook", "s": 7.43, "e": 9.1, "tag": "đừng để chai ở đây", "title": "Bậu cửa sổ\nnắng gắt: no", "hi": "no"},
    {"kind": "hook", "s": 9.1, "e": 12.87, "tag": "đừng để chai ở đây", "title": "Túi quần sau\nkhi ngồi: no", "hi": "no"},
    {"kind": "scent", "s": 12.87, "e": 17.02, "title": "thơm phức, ngọt ngào", "hi": "thơm phức"},
    {"kind": "hook", "s": 17.02, "e": 19.96, "tag": "Baby Puffy", "title": "Cho bé một\nchỗ ở riêng", "hi": "chỗ ở riêng"},
    {"kind": "full", "s": 19.96, "e": 22.17, "img": "kho/IMG031.jpg", "ty": 1030, "title": "Ngăn nhỏ balo\nhoặc túi áo", "hi": "ngăn nhỏ"},
    {"kind": "full", "s": 22.17, "e": 26.58, "vid": "kho/CLIP020.mp4", "ty": 1030, "title": "Lấy ra xịt cái\nlà thơm liền", "hi": "thơm liền"},
    {"kind": "end", "s": 26.58, "e": 30.89, "title": "Chai bé có nhà mới", "hi": "nhà mới", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
