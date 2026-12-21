import {v} from '../make';

// Babyfresh · CM-417 (sheet 'Kho y tuong' dòng 279). Voice: public/voice/v279.mp3. Phụ đề căn theo mốc từng từ của voice (faster-whisper + ffmpeg silencedetect).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh.
export default v('CM417R279', 'voice/v279.mp3', 31.18,
  [
    {"s": 0.0, "e": 1.88, "t": "Con xịt thơm áo mà cả lớp"},
    {"s": 1.88, "e": 2.96, "t": "vẫn ngửi thấy mùi?"},
    {"s": 2.96, "e": 4.2, "t": "Đừng vội đổi nước xịt"},
    {"s": 4.2, "e": 5.76, "t": "mẹ nhìn xuống nách con thử nhé"},
    {"s": 5.76, "e": 7.1, "t": "Mùi bắt nguồn từ đó đấy"},
    {"s": 7.1, "e": 8.94, "t": "Nên bé thơm đi học cần hai lớp"},
    {"s": 8.94, "e": 10.44, "t": "Lớp một serum lăn lá trầu"},
    {"s": 10.44, "e": 11.7, "t": "không lo phần nách"},
    {"s": 11.7, "e": 12.98, "t": "lau sạch lau khô"},
    {"s": 12.98, "e": 15.16, "t": "lăn vừa đủ để khô rồi mới mặc áo"},
    {"s": 15.16, "e": 16.14, "t": "Serum mỏng nhẹ"},
    {"s": 16.14, "e": 17.76, "t": "thấm nhanh giữ nách khô thoáng"},
    {"s": 17.76, "e": 19.2, "t": "ngừa mùi tới cả ngày dài"},
    {"s": 19.2, "e": 19.88, "t": "Lớp hai"},
    {"s": 19.88, "e": 20.94, "t": "xịt thơm quần áo giữ cảm giác"},
    {"s": 20.94, "e": 22.28, "t": "thơm tho từ tiết thể dục tới"},
    {"s": 22.28, "e": 23.54, "t": "lúc đeo balo về nhà"},
    {"s": 23.54, "e": 25.08, "t": "Vì vậy combo bé thơm đi học"},
    {"s": 25.08, "e": 26.62, "t": "tặng kèm một chai xịt thơm"},
    {"s": 26.62, "e": 28.2, "t": "Con tự tin ngồi cạnh bạn cùng bàn"},
    {"s": 28.2, "e": 28.66, "t": "mẹ yên tâm"},
    {"s": 28.66, "e": 30.02, "t": "Ưu đãi có hạn"},
    {"s": 30.02, "e": 30.86, "t": "mẹ chốt sớm nhé"}
  ],
  [
    {"kind": "full", "s": 0, "e": 2.96, "vid": "bfv/c14.mp4", "tag": "con đi học", "title": "Xịt áo rồi\ncả lớp vẫn ngửi?", "hi": "vẫn ngửi", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "full", "s": 2.96, "e": 5.76, "vid": "bfv/c06.mp4", "tag": "đừng vội đổi nước xịt", "title": "Mẹ nhìn xuống\nnách con thử", "hi": "nách con", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 5.76, "e": 8.94, "vid": "bfv/c12.mp4", "tag": "mùi bắt nguồn từ đó", "title": "Bé thơm đi học\ncần hai lớp", "hi": "hai lớp", "fx": ["shield"], "fxl": ["hai lớp"]},
    {"kind": "full", "s": 8.94, "e": 12.3, "vid": "bfv/c01.mp4", "tag": "lớp một", "title": "Serum lăn\nlá trầu không", "hi": "lá trầu không", "fx": ["leaf"], "fxl": ["lo phần nách"]},
    {"kind": "full", "s": 12.3, "e": 15.16, "vid": "bfv/c17.mp4", "tag": "lau sạch, lau khô", "title": "Lăn vừa đủ\nkhô rồi mặc áo", "hi": "vừa đủ", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "full", "s": 15.16, "e": 19.2, "vid": "bfv/c18.mp4", "tag": "serum mỏng nhẹ", "title": "Thấm nhanh\nnách khô thoáng", "hi": "khô thoáng", "fx": ["serum", "dry"], "fxl": ["mỏng nhẹ", "thấm nhanh"]},
    {"kind": "full", "s": 19.2, "e": 21.6, "vid": "bfv/c02.mp4", "tag": "lớp hai", "title": "Xịt thơm\nquần áo", "hi": "quần áo", "fx": ["leaf"], "fxl": ["thơm tho"]},
    {"kind": "full", "s": 21.6, "e": 23.54, "vid": "bfv/c15.mp4", "tag": "tiết thể dục tới lúc về", "title": "Đeo balo\ncả ngày", "hi": "cả ngày", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 23.54, "e": 26.62, "vid": "bfv/c03.mp4", "tag": "combo bé thơm đi học", "title": "Tặng kèm\nxịt thơm quần áo", "hi": "Tặng kèm", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 26.62, "e": 28.66, "vid": "bfv/c06.mp4", "tag": "ngồi cạnh bạn cùng bàn", "title": "Con tự tin\nmẹ yên tâm", "hi": "yên tâm", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "end", "s": 28.66, "e": 31.18, "title": "Ưu đãi có hạn\nmẹ chốt sớm nhé", "hi": "chốt sớm", "img": "bf/ghe-da.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
