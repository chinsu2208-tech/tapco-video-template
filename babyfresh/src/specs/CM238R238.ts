import {v} from '../make';

// Babyfresh · dòng 238 (sheet 'Kho y tuong'). Voice: public/voice/v238.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 24/12).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh. Clip/ảnh lăn nách trong kho template; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('CM238R238', 'voice/v238.mp3', 27.24,
  [
    {"s": 0.0, "e": 1.65, "t": "Ở nội trú 6 đứa một phòng"},
    {"s": 1.65, "e": 3.16, "t": "góc tủ của bạn có món này chưa?"},
    {"s": 3.16, "e": 4.91, "t": "Đó là chai Babyfresh của riêng bạn"},
    {"s": 4.91, "e": 6.67, "t": "chiết xuất lá trầu không, lành tính"},
    {"s": 6.67, "e": 9.84, "t": "Sáng dậy vội mấy cũng chỉ cần 3 bước Một, lau khô nách"},
    {"s": 9.84, "e": 11.28, "t": "Hai, lăn vừa đủ thôi"},
    {"s": 11.28, "e": 13.31, "t": "serum mỏng nhẹ thấm nhanh, không bết dính"},
    {"s": 13.31, "e": 15.64, "t": "Ba, chờ khô rồi hãy mặc áo Thế là đi học"},
    {"s": 15.64, "e": 18.07, "t": "ra tiết thể dục hay ngồi cạnh bạn cùng"},
    {"s": 18.07, "e": 19.13, "t": "bàn cũng tự tin cả ngày"},
    {"s": 19.13, "e": 20.69, "t": "ngừa mùi tới 1 đến 3 ngày"},
    {"s": 20.69, "e": 21.82, "t": "Nên mỗi người một chai"},
    {"s": 21.82, "e": 23.03, "t": "cất gọn một góc tủ nhé"},
    {"s": 23.03, "e": 24.78, "t": "Chốt đơn combo bé thơm đi học"},
    {"s": 24.78, "e": 26.33, "t": "tặng kèm chai xịt thơm quần áo"},
    {"s": 26.33, "e": 27.24, "t": "ưu đãi có hạn!"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.16, "vid": "bfv/c16.mp4", "tag": "nội trú 6 đứa một phòng", "title": "Góc tủ của bạn\ncó món này chưa?", "hi": "món này", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "cover", "s": 3.16, "e": 6.67, "img": "bf/mo-hop.jpg", "tag": "chiết xuất lá trầu không", "title": "Babyfresh\ncủa riêng bạn", "hi": "riêng bạn", "sub": "lành tính"},
    {"kind": "tip", "s": 6.67, "e": 9.84, "n": 1, "title": "Lau khô\nnách", "hi": "lau khô", "img": "bf/buoi-sang.jpg", "note": "sáng dậy vội cũng chỉ 3 bước", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "full", "s": 9.84, "e": 13.31, "vid": "bfv/c01.mp4", "tag": "bước 2", "title": "Lăn vừa đủ\nthôi nha", "hi": "vừa đủ", "fx": ["serum"], "fxl": ["mỏng nhẹ"]},
    {"kind": "tip", "s": 13.31, "e": 15.64, "n": 3, "title": "Chờ khô\nrồi mặc áo", "hi": "chờ khô", "img": "bf/nhat-ky-b.jpg", "note": "thế là đi học", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 15.64, "e": 19.13, "vid": "bfv/c13.mp4", "tag": "tiết thể dục, ngồi cạnh bạn", "title": "Tự tin\ncả ngày", "hi": "cả ngày", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 19.13, "e": 23.03, "vid": "bfv/c15.mp4", "tag": "ngừa mùi 1–3 ngày", "title": "Mỗi người\nmột chai", "hi": "một chai", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "end", "s": 23.03, "e": 27.24, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
