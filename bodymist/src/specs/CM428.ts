import {v} from '../make';

// BDM30 · CM-428 (sheet 'Kho y tuong' dòng 304). Voice: public/voice/b304.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme puffy (Baby Puffy). Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung.
export default v('CM428', 'puffy', 'voice/b304.mp3', 29.21, [
    {"s": 0.05, "e": 2.03, "t": "Đi học mà xịt thơm nồng quá"},
    {"s": 2.03, "e": 3.66, "t": "bạn cùng bàn có bịt mũi không?"},
    {"s": 3.66, "e": 4.94, "t": "Shop nghĩ mùi đi học nên"},
    {"s": 4.94, "e": 6.69, "t": "là mùi không làm phiền ai"},
    {"s": 6.69, "e": 7.59, "t": "Lớp học thì chật"},
    {"s": 7.59, "e": 8.49, "t": "xe buýt thì đông"},
    {"s": 8.49, "e": 10.95, "t": "nên shop chọn hương phấn nhẹ cho Baby Puffy"},
    {"s": 10.95, "e": 11.85, "t": "ngọt dịu, dễ thương"},
    {"s": 11.85, "e": 13.21, "t": "thơm kiểu ai ngồi gần cũng thấy dễ chịu"},
    {"s": 13.21, "e": 15.22, "t": "Chai bé xíu bỏ vừa ngăn nhỏ trong cặp"},
    {"s": 15.22, "e": 16.48, "t": "mang theo cực tiện"},
    {"s": 16.48, "e": 17.61, "t": "Mẹo chọn mùi rất đơn giản:"},
    {"s": 17.61, "e": 19.2, "t": "đừng hỏi mùi nào nổi nhất"},
    {"s": 19.2, "e": 20.58, "t": "hãy hỏi mùi nào hợp chỗ mình ngồi"},
    {"s": 20.58, "e": 23.15, "t": "Với lớp học thì phấn nhẹ là đáp án an toàn nhất"},
    {"s": 23.15, "e": 24.93, "t": "Vậy nên bạn cùng bàn không bịt mũi"},
    {"s": 24.93, "e": 26.77, "t": "mà còn muốn hỏi bạn xịt gì đó"},
    {"s": 26.77, "e": 28.51, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.66, "vid": "kho/CLIP023.mp4", "tag": "đi học", "title": "Xịt nồng quá\nbạn bịt mũi?", "hi": "nồng quá"},
    {"kind": "full", "s": 3.66, "e": 6.69, "img": "kho/IMG032.jpg", "title": "Mùi đi học\nkhông làm phiền ai", "hi": "không làm phiền"},
    {"kind": "full", "s": 6.69, "e": 8.49, "vid": "kho/CLIP019.mp4", "title": "Lớp chật\nxe buýt đông", "hi": "đông"},
    {"kind": "scent", "s": 8.49, "e": 13.21, "title": "phấn nhẹ, ngọt dịu", "hi": "phấn nhẹ"},
    {"kind": "hook", "s": 13.21, "e": 16.48, "tag": "bỏ túi", "title": "Chai bé xíu\nbỏ ngăn nhỏ", "hi": "ngăn nhỏ"},
    {"kind": "occasion", "s": 16.48, "e": 20.58, "title": "Hỏi mùi nào\nhợp chỗ ngồi", "hi": "hợp", "items": ["Lớp học", "Xe buýt", "Phấn nhẹ", "Dễ chịu"]},
    {"kind": "full", "s": 20.58, "e": 24.93, "vid": "kho/CLIP026.mp4", "title": "Phấn nhẹ là đáp án\nan toàn nhất", "hi": "an toàn"},
    {"kind": "end", "s": 24.93, "e": 29.21, "title": "Bạn cùng bàn\nmuốn hỏi xịt gì", "hi": "xịt gì"},
  ]);
