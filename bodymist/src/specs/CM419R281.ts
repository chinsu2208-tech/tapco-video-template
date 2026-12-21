import {v} from '../make';

// BDM30 · CM-419 (sheet 'Kho y tuong' dòng 281, Baby Soft). Voice: public/voice/b281.mp3. Phụ đề căn theo mốc từng từ của voice (faster-whisper + ffmpeg silencedetect).
// Voice KHÔNG đọc câu CTA cuối kịch bản (file voice bị cụt) nên CTA 'Nghía giỏ hàng bên dưới nha' chỉ hiện dạng chữ ở cảnh end.
// Template: bodymist theme soft (cột L ghi Scrapbook doodle nhưng dòng là BDM30). Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM419R281', 'soft', 'voice/b281.mp3', 26.06,
  [
    {"s": 0.0, "e": 1.88, "t": "Ngồi sát bạn cùng bàn buổi thi mà"},
    {"s": 1.88, "e": 3.64, "t": "xịt nồng nặc là toang đó nha"},
    {"s": 3.64, "e": 5.18, "t": "Ở khoảng cách một khuỷu tay"},
    {"s": 5.18, "e": 6.34, "t": "thơm không cần nổi bật"},
    {"s": 6.34, "e": 7.76, "t": "chỉ cần dễ chịu thôi"},
    {"s": 7.76, "e": 8.7, "t": "Nên mình chọn hương hoa"},
    {"s": 8.7, "e": 10.34, "t": "ngọt mềm như Baby Soft"},
    {"s": 10.34, "e": 11.64, "t": "nhẹ nhàng nữ tính"},
    {"s": 11.64, "e": 12.96, "t": "kiểu bạn bên cạnh hít vào là"},
    {"s": 12.96, "e": 13.64, "t": "thấy dễ thương liền"},
    {"s": 13.64, "e": 14.64, "t": "Mẹo nhỏ nè"},
    {"s": 14.64, "e": 16.86, "t": "xịt ít thôi một hai lần là đủ"},
    {"s": 16.86, "e": 18.15, "t": "Chai bỏ túi nhỏ xíu nên"},
    {"s": 18.15, "e": 19.48, "t": "đi học cứ nhét vào cặp"},
    {"s": 19.48, "e": 21.38, "t": "lúc nào cần thì dặm lại một chút"},
    {"s": 21.38, "e": 23.14, "t": "Nhớ xem quy định phòng thi nữa nha"},
    {"s": 23.14, "e": 24.62, "t": "Thơm vừa đủ là bạn cùng bàn"},
    {"s": 24.62, "e": 25.6, "t": "cũng quý mình hơn đó"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.64, "vid": "kho/CLIP038.mp4", "tag": "buổi thi", "title": "Ngồi sát bạn\nxịt nồng nặc?", "hi": "nồng nặc"},
    {"kind": "hook", "s": 3.64, "e": 7.76, "tag": "một khuỷu tay", "title": "Thơm không\ncần nổi bật", "hi": "nổi bật"},
    {"kind": "scent", "s": 7.76, "e": 11.64, "title": "hoa ngọt mềm, nhẹ nhàng, nữ tính", "hi": "nhẹ nhàng"},
    {"kind": "full", "s": 11.64, "e": 13.64, "vid": "kho/CLIP023.mp4", "title": "Bạn bên cạnh\nthấy dễ thương", "hi": "dễ thương"},
    {"kind": "full", "s": 13.64, "e": 16.86, "vid": "kho/CLIP021.mp4", "tag": "mẹo nhỏ nè", "title": "Xịt ít thôi\n1–2 lần là đủ", "hi": "1–2 lần"},
    {"kind": "occasion", "s": 16.86, "e": 21.38, "title": "Chai nhỏ xíu\nnhét vào cặp", "hi": "nhét vào cặp", "items": ["Đi học", "Bỏ túi", "Dặm lại"]},
    {"kind": "full", "s": 21.38, "e": 23.5, "vid": "kho/CLIP022.mp4", "title": "Nhớ xem quy định\nphòng thi nha", "hi": "quy định"},
    {"kind": "end", "s": 23.5, "e": 26.06, "title": "Thơm vừa đủ", "hi": "vừa đủ", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
