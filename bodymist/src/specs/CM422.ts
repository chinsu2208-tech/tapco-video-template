import {v} from '../make';

// BDM30 · CM422 (sheet 'Kho y tuong' dòng 298). Voice: public/voice/b298.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme angel. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm). Cảnh k1/u-ca-phe là clip/ảnh UGC Baby Angel (đúng mùi). Cảnh vẽ polaroid/scrapbook dùng ảnh UGC thay vì minh hoạ vẽ tay.
export default v('CM422', 'angel', 'voice/b298.mp3', 29.5, [
    {"s": 0.05, "e": 1.46, "t": "Ảnh lớp chỉ lưu được hình,"},
    {"s": 1.46, "e": 4.25, "t": "còn cô chủ nhiệm đi ngang bàn thì nhớ cả mùi đó nha."},
    {"s": 4.25, "e": 6.78, "t": "Nên chọn mùi như chọn outfit cho ngày chụp ảnh vậy."},
    {"s": 6.78, "e": 9.46, "t": "Muốn được nhớ là cô nàng điệu đà, chỉn chu, dễ mến"},
    {"s": 9.46, "e": 12.93, "t": "thì chọn Baby Angel, mùi của tiểu thư sang chảnh luôn."},
    {"s": 12.93, "e": 14.16, "t": "Mẹo nhỏ là xịt vừa vừa thôi,"},
    {"s": 14.16, "e": 16.85, "t": "để bạn cùng bàn đứng sát cũng thấy dễ chịu."},
    {"s": 16.85, "e": 18.84, "t": "Chai nhỏ xíu bỏ túi áo là mang theo thoải mái."},
    {"s": 18.84, "e": 20.58, "t": "Cuối năm rồi, vẽ khung polaroid,"},
    {"s": 20.58, "e": 23.04, "t": "vẽ thêm chai xinh vào scrapbook luôn cho nhớ."},
    {"s": 23.04, "e": 26.13, "t": "Nên ngày chụp ảnh lớp, đừng chỉ đẹp trong hình,"},
    {"s": 26.13, "e": 27.95, "t": "hãy thơm đúng chất mình muốn được nhớ."},
    {"s": 27.95, "e": 29.05, "t": "Nghía giỏ hàng bên dưới nha."},
  ],
  [
    {"kind": "full", "s": 0, "e": 4.25, "vid": "kho/CLIP038.mp4", "tag": "ngày chụp ảnh lớp", "title": "Ảnh chỉ lưu hình\ncô nhớ cả mùi", "hi": "cô nhớ cả mùi"},
    {"kind": "full", "s": 4.25, "e": 6.78, "img": "kho/IMG032.jpg", "title": "Chọn mùi như\nchọn outfit", "hi": "outfit"},
    {"kind": "full", "s": 6.78, "e": 9.46, "img": "kho/IMG030.jpg", "title": "Điệu đà, chỉn chu\ndễ mến", "hi": "dễ mến"},
    {"kind": "scent", "s": 9.46, "e": 12.93, "title": "tiểu thư sang chảnh", "hi": "sang chảnh"},
    {"kind": "full", "s": 12.93, "e": 16.85, "vid": "bmv/k1.mp4", "title": "Xịt vừa vừa thôi\nbạn cùng bàn dễ chịu", "hi": "vừa vừa"},
    {"kind": "hook", "s": 16.85, "e": 18.84, "tag": "bỏ túi áo", "title": "Chai nhỏ xíu\nmang theo thoải mái", "hi": "thoải mái"},
    {"kind": "full", "s": 18.84, "e": 23.04, "img": "bm/u-ca-phe.jpg", "title": "Vẽ khung polaroid\nvẽ thêm chai xinh", "hi": "chai xinh"},
    {"kind": "occasion", "s": 23.04, "e": 27.95, "title": "Thơm đúng chất\nđược nhớ", "hi": "được nhớ", "items": ["Ngày chụp ảnh", "Điệu đà", "Chỉn chu", "Dễ mến"]},
    {"kind": "end", "s": 27.95, "e": 29.5, "title": "Đẹp trong hình\nthơm trong trí nhớ", "hi": "thơm"},
  ]);
