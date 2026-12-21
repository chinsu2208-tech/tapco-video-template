import {v} from '../make';

// Babyfresh · CM-416 (sheet 'Kho y tuong' dòng 278). Voice: public/voice/v278.mp3. Phụ đề căn theo mốc từng từ của voice (faster-whisper + ffmpeg silencedetect).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh.
export default v('CM416R278', 'voice/v278.mp3', 32.14,
  [
    {"s": 0.0, "e": 1.45, "t": "Bạn cùng bàn bảo mình ra"},
    {"s": 1.45, "e": 2.94, "t": "tiết thể dục mà nách vẫn ráo thoáng"},
    {"s": 2.94, "e": 4.54, "t": "bí quyết nằm ở đúng ba bước này"},
    {"s": 4.54, "e": 6.28, "t": "Một lau khô nách thật kỹ"},
    {"s": 6.28, "e": 8.04, "t": "da còn ướt mồ hôi thì serum"},
    {"s": 8.04, "e": 8.96, "t": "khó thấm nhanh đâu nha"},
    {"s": 8.96, "e": 11.06, "t": "Hai thoa vừa đủ thôi"},
    {"s": 11.06, "e": 11.88, "t": "lăn vừa phải là serum"},
    {"s": 11.88, "e": 13.1, "t": "mỏng nhẹ thấm vèo"},
    {"s": 13.1, "e": 13.9, "t": "không bết dính"},
    {"s": 13.9, "e": 14.84, "t": "không cần lăn dày cho mệt"},
    {"s": 14.84, "e": 17.44, "t": "Ba chờ khô tự nhiên rồi hãy mặc áo"},
    {"s": 17.44, "e": 18.72, "t": "nhớ đừng vội vàng"},
    {"s": 18.72, "e": 19.74, "t": "Babyfresh làm từ lá"},
    {"s": 19.74, "e": 20.86, "t": "trầu không lành tính"},
    {"s": 20.86, "e": 22.12, "t": "ngừa mùi một đến ba ngày"},
    {"s": 22.12, "e": 23.35, "t": "đi học đeo balo cả ngày vẫn"},
    {"s": 23.35, "e": 24.56, "t": "tự tin sát cạnh best friend"},
    {"s": 24.56, "e": 26.32, "t": "Muốn ráo thoáng như bạn cùng bàn kể"},
    {"s": 26.32, "e": 28.1, "t": "thì làm đúng ba bước này nha"},
    {"s": 28.1, "e": 29.48, "t": "Combo bé thơm đi học tặng kèm"},
    {"s": 29.48, "e": 30.58, "t": "chai xịt thơm quần áo"},
    {"s": 30.58, "e": 32.09, "t": "ưu đãi có hạn chốt liền nhé"}
  ],
  [
    {"kind": "full", "s": 0, "e": 2.3, "vid": "bfv/c13.mp4", "tag": "ra tiết thể dục", "title": "Nách vẫn\nráo thoáng", "hi": "ráo thoáng", "fx": ["dry"], "fxl": ["ráo thoáng"], "brand": true},
    {"kind": "full", "s": 2.3, "e": 4.54, "vid": "bfv/c06.mp4", "tag": "bạn cùng bàn kể", "title": "Bí quyết nằm ở\nđúng 3 bước", "hi": "3 bước", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "tip", "s": 4.54, "e": 8.96, "n": 1, "title": "Lau khô\nnách thật kỹ", "hi": "thật kỹ", "img": "bf/buoi-sang.jpg", "note": "da ướt serum khó thấm", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "tip", "s": 8.96, "e": 11.9, "n": 2, "title": "Thoa vừa đủ\nlăn vừa phải", "hi": "vừa đủ", "img": "bf/mo-hop.jpg", "note": "không cần lăn dày", "fx": ["serum"], "fxl": ["mỏng nhẹ"]},
    {"kind": "full", "s": 11.9, "e": 14.84, "vid": "bfv/c01.mp4", "tag": "serum mỏng nhẹ", "title": "Thấm vèo\nkhông bết dính", "hi": "không bết dính", "fx": ["serum"], "fxl": ["không bết"]},
    {"kind": "tip", "s": 14.84, "e": 18.33, "n": 3, "title": "Chờ khô tự nhiên\nrồi mặc áo", "hi": "khô tự nhiên", "img": "bf/nhat-ky-b.jpg", "note": "nhớ đừng vội vàng", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 18.33, "e": 20.8, "vid": "bfv/c02.mp4", "tag": "Babyfresh", "title": "Lá trầu không\nlành tính", "hi": "lành tính", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 20.8, "e": 24.56, "vid": "bfv/c12.mp4", "tag": "ngừa mùi 1–3 ngày", "title": "Đi học đeo balo\ntự tin cạnh bạn", "hi": "tự tin", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "check", "s": 24.56, "e": 28.1, "title": "3 bước ráo thoáng", "items": ["Lau khô nách thật kỹ", "Thoa vừa đủ thôi", "Chờ khô rồi mặc áo"]},
    {"kind": "end", "s": 28.1, "e": 32.14, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
