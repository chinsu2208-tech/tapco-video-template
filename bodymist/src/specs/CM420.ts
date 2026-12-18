import {v} from '../make';

// BDM30 · CM420 (sheet 'Kho y tuong' dòng 296). Voice: public/voice/b296.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme soft. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM420', 'soft', 'voice/b296.mp3', 24.96, [
    {"s": 0.05, "e": 1.7, "t": "Outfit chuẩn rồi, makeup xong rồi,"},
    {"s": 1.7, "e": 3.95, "t": "mà quên món này thì ảnh chung với chị gái thiếu thiếu đó!"},
    {"s": 3.95, "e": 5.45, "t": "Món bị quên chính là mùi hương."},
    {"s": 5.45, "e": 7.23, "t": "Chuẩn bị mùi hương cũng như chọn outfit thôi,"},
    {"s": 7.23, "e": 8.98, "t": "và hôm đó mình chọn Baby Soft,"},
    {"s": 8.98, "e": 11.09, "t": "hoa ngọt mềm, nhẹ nhàng, nữ tính cực kỳ."},
    {"s": 11.09, "e": 11.92, "t": "Chai nhỏ xíu, bỏ túi một phát"},
    {"s": 11.92, "e": 13.52, "t": "là mang đi khắp nơi."},
    {"s": 13.52, "e": 14.58, "t": "Trước khi chụp, xịt một cái,"},
    {"s": 14.58, "e": 16.89, "t": "thấy mình dịu dàng hẳn, cười tự nhiên hơn,"},
    {"s": 16.89, "e": 19.05, "t": "đứng cạnh chị gái là ra liền vibe chị em ngọt lịm."},
    {"s": 19.05, "e": 21.15, "t": "Săn sale Black Friday mệt mấy cũng nhớ nha,"},
    {"s": 21.15, "e": 23.36, "t": "outfit có rồi thì mùi hương cũng phải có luôn."},
    {"s": 23.36, "e": 24.51, "t": "Nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.95, "vid": "kho/CLIP019.mp4", "tag": "ảnh chung với chị gái", "title": "Outfit xong\nmakeup xong", "hi": "makeup xong"},
    {"kind": "hook", "s": 3.95, "e": 7.23, "tag": "món bị quên", "title": "Quên món\nmùi hương", "hi": "mùi hương"},
    {"kind": "scent", "s": 7.23, "e": 11.09, "title": "hoa ngọt mềm, nữ tính", "hi": "nữ tính"},
    {"kind": "full", "s": 11.09, "e": 13.52, "vid": "kho/CLIP036.mp4", "title": "Chai nhỏ xíu\nbỏ túi mang đi", "hi": "bỏ túi"},
    {"kind": "full", "s": 13.52, "e": 16.29, "vid": "kho/CLIP021.mp4", "title": "Xịt một cái\ndịu dàng cười tự nhiên", "hi": "dịu dàng"},
    {"kind": "full", "s": 16.29, "e": 19.05, "vid": "kho/CLIP023.mp4", "title": "Xịt một cái\ndịu dàng cười tự nhiên", "hi": "dịu dàng"},
    {"kind": "occasion", "s": 19.05, "e": 23.36, "title": "Outfit có rồi\nmùi hương cũng phải có", "hi": "mùi hương", "items": ["Chụp ảnh", "Chị em", "Black Friday", "Ngọt lịm"]},
    {"kind": "end", "s": 23.36, "e": 24.96, "title": "Vibe chị em\nngọt lịm", "hi": "ngọt lịm"},
  ]);
