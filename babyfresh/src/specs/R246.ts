import {v} from '../make';

// Babyfresh · dòng 246 (cột A để trống). Voice: public/voice/v246.mp3. Phụ đề căn theo mốc từng từ của voice (faster-whisper + ffmpeg silencedetect).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh.
export default v('R246', 'voice/v246.mp3', 28.97,
  [
    {"s": 0.0, "e": 1.54, "t": "Mẹ cầm chai lăn nách lên hỏi"},
    {"s": 1.54, "e": 2.78, "t": "cái này là gì đây con?"},
    {"s": 2.78, "e": 4.34, "t": "Dễ lắm mẹ ơi mình đọc nhãn bằng"},
    {"s": 4.34, "e": 5.52, "t": "ba câu hỏi thôi"},
    {"s": 5.52, "e": 6.81, "t": "Một có gì trong chai?"},
    {"s": 6.81, "e": 8.56, "t": "Chiết xuất lá trầu không lành tính"},
    {"s": 8.56, "e": 10.28, "t": "thêm Glycerin và Allantoin"},
    {"s": 10.28, "e": 12.0, "t": "Hai mỗi thứ làm gì?"},
    {"s": 12.0, "e": 13.56, "t": "Glycerin với Allantoin dưỡng ẩm"},
    {"s": 13.56, "e": 14.44, "t": "làm dịu da"},
    {"s": 14.44, "e": 15.92, "t": "còn lá trầu không giúp giảm mùi"},
    {"s": 15.92, "e": 16.94, "t": "Ba dùng thế nào?"},
    {"s": 16.94, "e": 18.98, "t": "Lau khô nách lăn vừa đủ"},
    {"s": 18.98, "e": 20.24, "t": "chờ khô rồi mới mặc áo"},
    {"s": 20.24, "e": 20.92, "t": "Đi học"},
    {"s": 20.92, "e": 22.0, "t": "tiết thể dục hay ngồi cạnh bạn"},
    {"s": 22.0, "e": 23.66, "t": "cùng bàn đều tự tin hơn"},
    {"s": 23.66, "e": 25.48, "t": "Vậy là mẹ biết cái này là gì rồi nhé"},
    {"s": 25.48, "e": 26.94, "t": "Combo bé thơm đi học đang tặng"},
    {"s": 26.94, "e": 28.16, "t": "kèm chai xịt thơm quần áo"},
    {"s": 28.16, "e": 28.92, "t": "ưu đãi có hạn"}
  ],
  [
    {"kind": "full", "s": 0, "e": 2.78, "vid": "bfv/c16.mp4", "tag": "đọc nhãn cùng mẹ", "title": "Mẹ hỏi: cái này\nlà gì đây con?", "hi": "là gì", "fx": ["leaf"], "fxl": ["lá trầu"], "brand": true},
    {"kind": "full", "s": 2.78, "e": 5.52, "vid": "bfv/c06.mp4", "tag": "dễ lắm mẹ ơi", "title": "Đọc nhãn bằng\n3 câu hỏi", "hi": "3 câu hỏi", "fx": ["shield"], "fxl": ["an tâm"]},
    {"kind": "tip", "s": 5.52, "e": 7.7, "n": 1, "title": "Có gì\ntrong chai?", "hi": "trong chai", "img": "bf/mo-hop.jpg", "note": "đọc nhãn mặt sau", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 7.7, "e": 10.28, "vid": "bfv/c01.mp4", "tag": "trên nhãn ghi", "title": "Lá trầu không\nGlycerin, Allantoin", "hi": "lá trầu không", "fx": ["leaf"], "fxl": ["lành tính"]},
    {"kind": "tip", "s": 10.28, "e": 13.2, "n": 2, "title": "Mỗi thứ\nlàm gì?", "hi": "làm gì", "img": "bf/nhat-ky.jpg", "note": "dưỡng ẩm, làm dịu da", "fx": ["serum"], "fxl": ["dưỡng ẩm"]},
    {"kind": "full", "s": 13.2, "e": 15.92, "vid": "bfv/c14.mp4", "tag": "lá trầu không", "title": "Giúp giảm mùi", "hi": "giảm mùi", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "tip", "s": 15.92, "e": 18.2, "n": 3, "title": "Dùng\nthế nào?", "hi": "thế nào", "img": "bf/buoi-sang.jpg", "note": "lau khô, lăn vừa đủ", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "full", "s": 18.2, "e": 20.24, "vid": "bfv/c17.mp4", "tag": "chờ khô rồi mặc áo", "title": "Lau khô, lăn\nchờ khô mặc áo", "hi": "chờ khô", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 20.24, "e": 23.66, "vid": "bfv/c12.mp4", "tag": "đi học, tiết thể dục", "title": "Ngồi cạnh bạn\ncùng bàn tự tin", "hi": "tự tin", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 23.66, "e": 25.8, "vid": "bfv/c15.mp4", "tag": "vậy là mẹ biết rồi", "title": "Mẹ biết rồi\nnhé!", "hi": "biết rồi", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "end", "s": 25.8, "e": 28.97, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
