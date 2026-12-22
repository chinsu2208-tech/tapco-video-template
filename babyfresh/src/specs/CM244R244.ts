import {v} from '../make';

// Babyfresh · dòng 244 (sheet 'Kho y tuong'). Voice: public/voice/v244.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 23/12).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh. Clip/ảnh lăn nách trong kho template (không có clip GDQP/quân phục thật).
export default v('CM244R244', 'voice/v244.mp3', 32.21,
  [
    {"s": 0.0, "e": 1.67, "t": "Hô nghiêm, chào giơ tay cả buổi sáng"},
    {"s": 1.67, "e": 3.5, "t": "bạn tự tin chưa? Sáng ngày học GDQP"},
    {"s": 3.5, "e": 5.74, "t": "nhớ ba bước thôi nha Một, lau khô vùng nách"},
    {"s": 5.74, "e": 7.51, "t": "Hai, lăn Babyfresh vừa đủ"},
    {"s": 7.51, "e": 8.88, "t": "serum lá trầu không mỏng nhẹ"},
    {"s": 8.88, "e": 10.34, "t": "thấm nhanh, không bết dính"},
    {"s": 10.34, "e": 11.38, "t": "ngừa mùi tới 1 đến 3 ngày"},
    {"s": 11.38, "e": 12.88, "t": "lành tính cho da dưới cánh tay"},
    {"s": 12.88, "e": 14.88, "t": "Ba, chờ khô rồi mới mặc quân phục"},
    {"s": 14.88, "e": 16.61, "t": "Bước này hay bị bỏ quên nhất đó"},
    {"s": 16.61, "e": 18.67, "t": "vì sáng nào cũng cuống cho kịp giờ tập trung"},
    {"s": 18.67, "e": 20.2, "t": "Chỉ chưa đến một phút thôi"},
    {"s": 20.2, "e": 21.37, "t": "mà đứng nghiêm"},
    {"s": 21.37, "e": 22.69, "t": "chào, tập đội ngũ dưới sân cả"},
    {"s": 22.69, "e": 23.99, "t": "buổi bạn vẫn thoải mái"},
    {"s": 23.99, "e": 25.4, "t": "tự tin như có best friend bên cạnh"},
    {"s": 25.4, "e": 26.79, "t": "Nhớ ba bước này"},
    {"s": 26.79, "e": 27.81, "t": "tự tin hô nghiêm chào nhé"},
    {"s": 27.81, "e": 29.36, "t": "Combo bé thơm đi học tặng"},
    {"s": 29.36, "e": 32.16, "t": "kèm chai xịt thơm quần áo ưu đãi có hạn"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.5, "vid": "bfv/c13.mp4", "tag": "sáng ngày học GDQP", "title": "Hô nghiêm chào\ncả buổi sáng", "hi": "cả buổi sáng", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "tip", "s": 3.5, "e": 5.74, "n": 1, "title": "Lau khô\nvùng nách", "hi": "lau khô", "img": "bf/buoi-sang.jpg", "note": "nhớ ba bước thôi nha", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "tip", "s": 5.74, "e": 8.88, "n": 2, "title": "Lăn Babyfresh\nvừa đủ", "hi": "vừa đủ", "img": "bf/mo-hop.jpg", "note": "serum lá trầu không mỏng nhẹ", "fx": ["serum"], "fxl": ["mỏng nhẹ"]},
    {"kind": "full", "s": 8.88, "e": 12.88, "vid": "bfv/c01.mp4", "tag": "ngừa mùi 1–3 ngày", "title": "Thấm nhanh\nkhông bết dính", "hi": "không bết dính", "fx": ["leaf"], "fxl": ["lành tính"]},
    {"kind": "tip", "s": 12.88, "e": 16.61, "n": 3, "title": "Chờ khô rồi\nmới mặc đồ", "hi": "chờ khô", "img": "bf/nhat-ky-b.jpg", "note": "bước hay bị bỏ quên nhất", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 16.61, "e": 20.2, "vid": "bfv/c10.mp4", "tag": "sáng nào cũng cuống", "title": "Chỉ chưa đến\nmột phút thôi", "hi": "một phút", "fx": ["dry"], "fxl": ["gọn nhanh"]},
    {"kind": "full", "s": 20.2, "e": 25.4, "img": "bf/hanh-lang.jpg", "tag": "đứng nghiêm, tập đội ngũ", "title": "Cả buổi dưới sân\nvẫn thoải mái", "hi": "thoải mái", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 25.4, "e": 27.81, "vid": "bfv/c15.mp4", "tag": "3 bước trước khi mặc", "title": "Nhớ ba bước\nnày nhé", "hi": "ba bước", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "end", "s": 27.81, "e": 32.21, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
