import {v} from '../make';

// BDM30 · dòng 228 (sheet 'Kho y tuong'). Voice: public/voice/b228.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 25/12).
// Cột L ghi Scrapbook doodle, dòng là BDM30 nên dùng template bodymist. Ảnh/clip: kho template (không có clip/ảnh Kho ảnh gắn riêng cho dòng này, không có clip đúng bối cảnh thật của kịch bản).
export default v('BM228R228', 'mix', 'voice/b228.mp3', 30.22, 
  [
    {"s": 0.0, "e": 1.88, "t": "Bạn dùng 1 mùi cả tuần hay đổi mùi theo ngày?"},
    {"s": 1.88, "e": 3.41, "t": "Thử vẽ tờ lịch tuần ra nè"},
    {"s": 3.41, "e": 4.94, "t": "Thứ hai đến thứ sáu đi học"},
    {"s": 4.94, "e": 6.24, "t": "mình chọn Baby Puffy"},
    {"s": 6.24, "e": 7.06, "t": "phấn nhẹ nhàng"},
    {"s": 7.06, "e": 9.94, "t": "ngồi cạnh bạn cùng bàn hay lớp trưởng cũng dễ chịu"},
    {"s": 9.94, "e": 13.31, "t": "Cuối tuần đi date với crush thì đổi sang Baby Soft"},
    {"s": 13.31, "e": 14.86, "t": "hoa ngọt mềm, nữ tính"},
    {"s": 14.86, "e": 16.37, "t": "thơm tới mức crush phải ngoái lại"},
    {"s": 16.37, "e": 19.0, "t": "Nghe phải mang nhiều chai to đúng không?"},
    {"s": 19.0, "e": 20.91, "t": "Không đâu, chai mini 30ml nhỏ xíu"},
    {"s": 20.91, "e": 22.76, "t": "nhét hai chai vào túi vẫn nhẹ tênh"},
    {"s": 22.76, "e": 24.88, "t": "Vậy là cả tuần có hai vai, hai mùi, gọn gàng luôn"},
    {"s": 24.88, "e": 28.68, "t": "Giờ chọn đi, team một mùi hay team đổi mùi theo lịch?"},
    {"s": 28.68, "e": 30.22, "t": "Nghía giỏ hàng bên dưới nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 4.94, "vid": "bmv/c017.mp4", "ty": 930, "tag": "thử vẽ tờ lịch tuần", "title": "1 mùi cả tuần\nhay đổi mùi?", "hi": "đổi mùi"},
    {"kind": "scent", "s": 4.94, "e": 9.94, "scent": "puffy", "title": "phấn nhẹ nhàng", "hi": "phấn nhẹ", "line": "Thứ hai đến thứ sáu đi học"},
    {"kind": "scent", "s": 9.94, "e": 14.86, "scent": "soft", "title": "hoa ngọt mềm, nữ tính", "hi": "nữ tính", "line": "Cuối tuần đi date với crush"},
    {"kind": "full", "s": 14.86, "e": 19.0, "vid": "bmv/c008.mp4", "ty": 930, "tag": "cuối tuần đi date", "title": "Thơm tới mức\ncrush ngoái lại", "hi": "ngoái lại"},
    {"kind": "features", "s": 19.0, "e": 24.88, "title": "Chai mini nhỏ xíu", "hi": "nhỏ xíu", "items": ["Mini 30ml", "Nhét túi nhẹ tênh", "Hai chai gọn gàng"]},
    {"kind": "full", "s": 24.88, "e": 27.9, "vid": "bmv/c013.mp4", "ty": 930, "tag": "hai vai, hai mùi", "title": "Team 1 mùi\nhay đổi mùi?", "hi": "đổi mùi"},
    {"kind": "end", "s": 27.9, "e": 30.22, "title": "Team đổi mùi", "hi": "đổi mùi", "sub": "Nghía giỏ hàng bên dưới nha"}
  ]);
