import {v} from '../make';

// BDM30 · dòng 291 (CM-429 Angel/5 mùi). Voice: public/voice/b291.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ).
// Template: bodymist theme mix. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM429R291', 'mix', 'voice/b291.mp3', 29.0,
  [
    {"s": 0.41, "e": 1.6, "t": "Chụp ảnh Tết mà chỉ chọn mùi theo"},
    {"s": 1.6, "e": 2.93, "t": "cảm tính thì phí lắm nha"},
    {"s": 2.93, "e": 4.29, "t": "Hãy chọn mùi như chọn outfit"},
    {"s": 4.29, "e": 5.96, "t": "vì mỗi mùi là một tính cách riêng"},
    {"s": 5.96, "e": 7.54, "t": "Muốn vibe tiểu thư sang chảnh"},
    {"s": 7.54, "e": 9.41, "t": "hơi điệu đà thì có Baby Angel"},
    {"s": 9.41, "e": 10.87, "t": "cực hợp mặc váy xinh đi chụp"},
    {"s": 10.87, "e": 12.28, "t": "Thích dịu dàng nữ tính thì Baby Soft"},
    {"s": 12.28, "e": 13.06, "t": "Muốn ngọt sâu"},
    {"s": 13.06, "e": 15.11, "t": "quyến rũ để đi date thì Baby Night"},
    {"s": 15.11, "e": 16.13, "t": "Còn đáng yêu như kẹo nho"},
    {"s": 16.13, "e": 18.57, "t": "đi chơi với best friend thì Baby Joy"},
    {"s": 18.57, "e": 20.94, "t": "Nhẹ nhàng kiểu phấn em bé thì Baby Puffy"},
    {"s": 20.94, "e": 21.35, "t": "Chai nhỏ xinh"},
    {"s": 21.35, "e": 22.05, "t": "bỏ túi"},
    {"s": 22.05, "e": 23.46, "t": "còn lọt vào khung ảnh được luôn"},
    {"s": 23.46, "e": 25.54, "t": "Nên chốt vibe trước rồi mới chọn mùi nha"},
    {"s": 25.54, "e": 26.74, "t": "ảnh Tết sẽ không còn chọn bừa nữa"},
    {"s": 26.74, "e": 28.31, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 2.93, "vid": "kho/CLIP019.mp4", "tag": "ảnh Tết", "title": "Chụp ảnh Tết\nchọn mùi theo gì?", "hi": "chọn mùi"},
    {"kind": "hook", "s": 2.93, "e": 5.96, "tag": "mỗi mùi một tính cách", "title": "Chọn mùi\nnhư chọn outfit", "hi": "outfit"},
    {"kind": "scent", "s": 5.96, "e": 10.87, "scent": "angel", "title": "tiểu thư sang chảnh, hơi điệu đà", "hi": "sang chảnh"},
    {"kind": "scent", "s": 10.87, "e": 13.06, "scent": "soft", "title": "dịu dàng, nữ tính", "hi": "dịu dàng"},
    {"kind": "scent", "s": 13.06, "e": 15.11, "scent": "night", "title": "ngọt sâu, quyến rũ", "hi": "ngọt sâu"},
    {"kind": "scent", "s": 15.11, "e": 18.57, "scent": "joy", "title": "đáng yêu như kẹo nho", "hi": "kẹo nho"},
    {"kind": "scent", "s": 18.57, "e": 20.94, "scent": "puffy", "title": "nhẹ nhàng như phấn em bé", "hi": "phấn em bé"},
    {"kind": "full", "s": 20.94, "e": 23.46, "vid": "kho/CLIP026.mp4", "title": "Chai nhỏ xinh bỏ túi\nlọt khung ảnh", "hi": "bỏ túi"},
    {"kind": "hook", "s": 23.46, "e": 26.74, "tag": "ảnh Tết không chọn bừa", "title": "Chốt vibe trước\nrồi chọn mùi", "hi": "chốt vibe"},
    {"kind": "end", "s": 26.74, "e": 29.0, "title": "Ảnh Tết\nthơm đúng vibe", "hi": "đúng vibe"},
  ]);
