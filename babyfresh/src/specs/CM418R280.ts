import {v} from '../make';

// Babyfresh · CM-418 (sheet 'Kho y tuong' dòng 280). Voice: public/voice/v280.mp3. Phụ đề căn theo mốc từng từ của voice (faster-whisper + ffmpeg silencedetect).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh.
export default v('CM418R280', 'voice/v280.mp3', 32.52,
  [
    {"s": 0.0, "e": 1.42, "t": "Lăn khử mùi mà vẫn ám"},
    {"s": 1.42, "e": 2.5, "t": "mùi giờ ra chơi"},
    {"s": 2.5, "e": 4.48, "t": "bạn đã làm đúng 4 bước này chưa?"},
    {"s": 4.48, "e": 5.92, "t": "Sáng nào mình cũng làm thế này nè"},
    {"s": 5.92, "e": 7.58, "t": "Một làm sạch nách"},
    {"s": 7.58, "e": 9.47, "t": "Hai lau khô thật kỹ"},
    {"s": 9.47, "e": 11.14, "t": "Ba thoa vừa đủ thôi"},
    {"s": 11.14, "e": 12.0, "t": "đừng thoa dày"},
    {"s": 12.0, "e": 14.6, "t": "Bốn để khô tự nhiên rồi hãy mặc áo"},
    {"s": 14.6, "e": 15.92, "t": "Serum Babyfresh từ lá"},
    {"s": 15.92, "e": 17.0, "t": "trầu không lành tính"},
    {"s": 17.0, "e": 18.16, "t": "mỏng nhẹ thấm nhanh"},
    {"s": 18.16, "e": 18.94, "t": "không bết dính"},
    {"s": 18.94, "e": 20.45, "t": "ngừa mùi tới 1 đến 3 ngày"},
    {"s": 20.45, "e": 22.58, "t": "Tiết thể dục hay đeo balo cả ngày"},
    {"s": 22.58, "e": 23.64, "t": "ngồi cạnh bạn cùng bàn"},
    {"s": 23.64, "e": 24.48, "t": "vẫn tự tin hết ý"},
    {"s": 24.48, "e": 26.2, "t": "Làm đủ 4 bước mỗi sáng là"},
    {"s": 26.2, "e": 28.08, "t": "best friend cũng phải khen thơm"},
    {"s": 28.08, "e": 29.72, "t": "Chốt combo bé thơm đi học"},
    {"s": 29.72, "e": 31.08, "t": "tặng kèm chai xịt thơm quần áo"},
    {"s": 31.08, "e": 32.42, "t": "ưu đãi có hạn nha"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.0, "vid": "bfv/c13.mp4", "tag": "4 bước mỗi sáng", "title": "Ra chơi vẫn\nám mùi?", "hi": "ám mùi", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "full", "s": 3.0, "e": 5.92, "vid": "bfv/c16.mp4", "tag": "sáng nào cũng làm", "title": "Đã làm đủ\n4 bước chưa?", "hi": "4 bước", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "tip", "s": 5.92, "e": 7.9, "n": 1, "title": "Làm sạch\nnách", "hi": "Làm sạch", "img": "bf/buoi-sang.jpg", "note": "bước đầu tiên", "fx": ["dry"], "fxl": ["sạch sẽ"]},
    {"kind": "tip", "s": 7.9, "e": 9.9, "n": 2, "title": "Lau khô\nthật kỹ", "hi": "thật kỹ", "img": "bf/nhat-ky.jpg", "note": "khô hẳn mới lăn", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "tip", "s": 9.9, "e": 12.0, "n": 3, "title": "Thoa vừa đủ\nđừng thoa dày", "hi": "vừa đủ", "img": "bf/mo-hop.jpg", "note": "mỏng thôi nha", "fx": ["serum"], "fxl": ["mỏng nhẹ"]},
    {"kind": "tip", "s": 12.0, "e": 14.6, "n": 4, "title": "Để khô tự nhiên\nrồi mặc áo", "hi": "khô tự nhiên", "img": "bf/nhat-ky-b.jpg", "note": "đừng vội nha", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 14.6, "e": 17.56, "vid": "bfv/c01.mp4", "tag": "serum lá trầu không", "title": "Lành tính\nmỏng nhẹ", "hi": "mỏng nhẹ", "fx": ["leaf", "serum"], "fxl": ["lá trầu", "mỏng nhẹ"]},
    {"kind": "full", "s": 17.56, "e": 20.45, "vid": "bfv/c14.mp4", "tag": "thấm nhanh", "title": "Không bết dính\nngừa mùi 1–3 ngày", "hi": "không bết dính", "fx": ["dry"], "fxl": ["thấm nhanh"]},
    {"kind": "full", "s": 20.45, "e": 23.64, "vid": "bfv/c12.mp4", "tag": "tiết thể dục, đeo balo", "title": "Cả ngày\nvẫn tự tin", "hi": "tự tin", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 23.64, "e": 26.6, "vid": "bfv/c17.mp4", "tag": "ngồi cạnh bạn cùng bàn", "title": "Đủ 4 bước\nbest friend khen", "hi": "4 bước", "fx": ["leaf"], "fxl": ["lành tính"]},
    {"kind": "end", "s": 26.6, "e": 32.52, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
