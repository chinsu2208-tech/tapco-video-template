import {v} from '../make';

// Babyfresh · dòng 240 (sheet 'Kho y tuong'). Voice: public/voice/v240.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 23/12).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh. Clip/ảnh lăn nách trong kho template (không có clip GDQP/quân phục thật).
export default v('CM240R240', 'voice/v240.mp3', 30.89,
  [
    {"s": 0.0, "e": 1.99, "t": "Con trai chuẩn bị đi học 3 phút"},
    {"s": 1.99, "e": 3.1, "t": "con gái 30 phút"},
    {"s": 3.1, "e": 4.75, "t": "có một bước hai bên giống y chang"},
    {"s": 4.75, "e": 6.14, "t": "Đó là lăn nách bằng Babyfresh"},
    {"s": 6.14, "e": 7.4, "t": "Nhớ ba thao tác nha"},
    {"s": 7.4, "e": 9.13, "t": "Một, lau khô nách"},
    {"s": 9.13, "e": 10.6, "t": "Hai, lăn vừa đủ thôi"},
    {"s": 10.6, "e": 12.12, "t": "serum lá trầu không mỏng nhẹ"},
    {"s": 12.12, "e": 14.16, "t": "thấm nhanh, không bết dính"},
    {"s": 14.16, "e": 15.73, "t": "Ba, chờ khô rồi hẵng mặc áo"},
    {"s": 15.73, "e": 17.27, "t": "Xong là ngừa mùi tới 1 đến 3 ngày"},
    {"s": 17.27, "e": 18.84, "t": "ngồi cạnh bạn cùng bàn hay chạy"},
    {"s": 18.84, "e": 20.63, "t": "tiết thể dục đều tự tin hết nấc"},
    {"s": 20.63, "e": 22.07, "t": "Bạn nam vội cỡ nào"},
    {"s": 22.07, "e": 23.44, "t": "bạn nữ kỹ cỡ nào cũng kịp"},
    {"s": 23.44, "e": 24.85, "t": "Đúng là khác nhau mọi thứ"},
    {"s": 24.85, "e": 27.05, "t": "chỉ bước lăn nách là giống y chang"},
    {"s": 27.05, "e": 28.35, "t": "Combo bé thơm đi học đang"},
    {"s": 28.35, "e": 29.67, "t": "tặng kèm chai xịt thơm quần áo"},
    {"s": 29.67, "e": 30.84, "t": "ưu đãi có hạn đó"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.1, "vid": "bfv/c16.mp4", "tag": "chuẩn bị đi học", "title": "Nam 3 phút\nnữ 30 phút", "hi": "30 phút", "fx": ["dry"], "fxl": ["khô ráo"], "brand": true},
    {"kind": "full", "s": 3.1, "e": 6.14, "vid": "bfv/c13.mp4", "tag": "lăn nách Babyfresh", "title": "Một bước\ny chang nhau", "hi": "y chang", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "tip", "s": 6.14, "e": 9.13, "n": 1, "title": "Lau khô\nnách", "hi": "lau khô", "img": "bf/buoi-sang.jpg", "note": "nhớ ba thao tác nha", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "tip", "s": 9.13, "e": 12.12, "n": 2, "title": "Lăn vừa đủ\nthôi nha", "hi": "vừa đủ", "img": "bf/mo-hop.jpg", "note": "serum lá trầu không mỏng nhẹ", "fx": ["serum"], "fxl": ["mỏng nhẹ"]},
    {"kind": "full", "s": 12.12, "e": 14.16, "vid": "bfv/c01.mp4", "tag": "serum", "title": "Thấm nhanh\nkhông bết dính", "hi": "không bết dính", "fx": ["serum"], "fxl": ["không bết"]},
    {"kind": "tip", "s": 14.16, "e": 17.27, "n": 3, "title": "Chờ khô rồi\nhẵng mặc áo", "hi": "chờ khô", "img": "bf/nhat-ky-b.jpg", "note": "đừng vội nha", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 17.27, "e": 20.63, "vid": "bfv/c14.mp4", "tag": "ngừa mùi 1–3 ngày", "title": "Ngồi cạnh bạn\ntự tin hết nấc", "hi": "tự tin", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 20.63, "e": 24.85, "vid": "bfv/c12.mp4", "tag": "nam vội, nữ kỹ", "title": "Vội cỡ nào\nvẫn kịp", "hi": "vẫn kịp", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 24.85, "e": 27.05, "vid": "bfv/c15.mp4", "tag": "lau khô, lăn, chờ khô", "title": "Chỉ bước lăn nách\ngiống y chang", "hi": "y chang", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "end", "s": 27.05, "e": 30.89, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
