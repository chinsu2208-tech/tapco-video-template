import {v} from '../make';

// BDM30 · dòng 236 (sheet 'Kho y tuong'). Voice: public/voice/b236.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 24/12).
// Cột L ghi Scrapbook doodle, dòng là BDM30 nên dùng template bodymist. Template bodymist theme angel. Ảnh/clip: UGC Angel (u-*, k*), vì dòng nói Baby Angel; không có ảnh đám cưới thật; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('BM236R236', 'angel', 'voice/b236.mp3', 26.14,
  [
    {"s": 0.0, "e": 2.91, "t": "Đi đám cưới mà túi chỉ bé bằng bàn tay nhét gì vào đây?"},
    {"s": 2.91, "e": 5.45, "t": "Đừng hoảng chị họ cưới cuối năm thì mình cứ chọn"},
    {"s": 5.45, "e": 7.58, "t": "đúng vài món thôi nha Điện thoại, son"},
    {"s": 7.58, "e": 9.25, "t": "thẻ với ít tiền mặt là bộ khung"},
    {"s": 9.25, "e": 10.25, "t": "Còn món cuối cùng"},
    {"s": 10.25, "e": 11.83, "t": "nhỏ xíu mà là bước hoàn thiện"},
    {"s": 11.83, "e": 14.07, "t": "chính là chai Baby Angel mini kiểu tiểu thư"},
    {"s": 14.07, "e": 15.83, "t": "Trước khi lên chụp ảnh với cô dâu"},
    {"s": 15.83, "e": 17.8, "t": "xịt nhẹ đúng một phát thôi"},
    {"s": 17.8, "e": 19.09, "t": "đứng gần mà vẫn dịu dàng, tự tin hết cỡ"},
    {"s": 19.09, "e": 20.02, "t": "Váy điệu, tóc xinh"},
    {"s": 20.02, "e": 22.41, "t": "thêm mùi hương điệu đà là trọn bộ luôn"},
    {"s": 22.41, "e": 24.57, "t": "Vậy là túi bé xíu mà vẫn đủ đồ để tỏa sáng"},
    {"s": 24.57, "e": 26.14, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 2.91, "img": "bm/u-selfie-rap.jpg", "ty": 930, "tag": "đi đám cưới", "title": "Túi bé bằng\nbàn tay", "hi": "bàn tay"},
    {"kind": "full", "s": 2.91, "e": 5.45, "vid": "bmv/c016.mp4", "ty": 930, "tag": "đừng hoảng", "title": "Chọn vài món\nthôi nha", "hi": "vài món"},
    {"kind": "occasion", "s": 5.45, "e": 9.25, "title": "Bộ khung\ntrong túi", "hi": "bộ khung", "items": ["Điện thoại", "Son", "Thẻ", "Tiền mặt"]},
    {"kind": "hook", "s": 9.25, "e": 11.83, "img": "bm/sp-angel.jpg", "tag": "món cuối cùng", "title": "Nhỏ xíu mà\nhoàn thiện", "hi": "hoàn thiện"},
    {"kind": "scent", "s": 11.83, "e": 14.07, "title": "mini kiểu tiểu thư", "hi": "tiểu thư"},
    {"kind": "full", "s": 14.07, "e": 17.8, "vid": "bmv/k5.mp4", "ty": 930, "tag": "xịt nhẹ đúng một phát", "title": "Trước khi chụp\nvới cô dâu", "hi": "cô dâu"},
    {"kind": "full", "s": 17.8, "e": 20.02, "vid": "bmv/k1.mp4", "ty": 930, "tag": "đứng gần", "title": "Vẫn dịu dàng\ntự tin", "hi": "dịu dàng"},
    {"kind": "full", "s": 20.02, "e": 23.8, "img": "bm/u-da-ngoai.jpg", "ty": 930, "tag": "váy điệu, tóc xinh", "title": "Thêm mùi\nđiệu đà", "hi": "điệu đà"},
    {"kind": "end", "s": 23.8, "e": 26.14, "title": "Tiểu thư tỏa sáng", "hi": "tỏa sáng", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
