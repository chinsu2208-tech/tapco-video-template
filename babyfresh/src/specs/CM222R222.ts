import {v} from '../make';

// Babyfresh · dòng 222 (sheet 'Kho y tuong'). Voice: public/voice/v222.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 25/12).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh. Ảnh/clip: kho template (không có clip/ảnh Kho ảnh gắn riêng cho dòng này, không có clip đúng bối cảnh thật của kịch bản).
export default v('CM222R222', 'voice/v222.mp3', 29.14, 
  [
    {"s": 0.0, "e": 1.75, "t": "Bạn là team mặc áo rồi mới nhớ"},
    {"s": 1.75, "e": 3.23, "t": "hay team chai lăn treo cạnh áo?"},
    {"s": 3.23, "e": 5.47, "t": "Nói nhỏ nha, bạn không quên lăn vì lười đâu"},
    {"s": 5.47, "e": 6.95, "t": "mà vì chai nằm sai chỗ đó"},
    {"s": 6.95, "e": 8.31, "t": "Nó cứ nằm trong phòng tắm"},
    {"s": 8.31, "e": 10.14, "t": "còn sáng nào bạn cũng vội đi học"},
    {"s": 10.14, "e": 11.88, "t": "Nên tối nay treo đồng phục lên"},
    {"s": 11.88, "e": 13.71, "t": "đặt luôn chai Babyfresh ngay cạnh"},
    {"s": 13.71, "e": 15.1, "t": "Sáng ra lau khô nách"},
    {"s": 15.1, "e": 17.67, "t": "lăn một lớp serum lá trầu không mỏng nhẹ, thấm nhanh"},
    {"s": 17.67, "e": 18.88, "t": "đợi khô rồi mặc áo"},
    {"s": 18.88, "e": 19.91, "t": "Ngừa mùi tới 1 đến 3 ngày"},
    {"s": 19.91, "e": 23.01, "t": "tiết thể dục hay ngồi cạnh bạn cùng bàn đều tự tin"},
    {"s": 23.01, "e": 25.11, "t": "Thế là team chai treo cạnh áo thắng nhé!"},
    {"s": 25.11, "e": 26.56, "t": "Mua combo bé thơm đi học"},
    {"s": 26.56, "e": 29.14, "t": "tặng kèm chai xịt thơm quần áo, ưu đãi có hạn!"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.23, "vid": "bfv/c16.mp4", "tag": "mặc áo rồi mới nhớ?", "title": "Team mặc áo\nrồi mới nhớ?", "hi": "mới nhớ", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "cover", "s": 3.23, "e": 6.95, "img": "bf/nhat-ky.jpg", "tag": "chai nằm sai chỗ", "title": "Không phải\nbạn lười đâu", "hi": "bạn lười", "sub": "chai nằm sai chỗ thôi"},
    {"kind": "full", "s": 6.95, "e": 10.14, "vid": "bfv/c06.mp4", "tag": "chai cứ nằm trong phòng tắm", "title": "Sáng nào cũng\nvội đi học", "hi": "vội", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "tip", "s": 10.14, "e": 13.71, "n": 1, "title": "Treo đồng phục\nchai ngay cạnh", "hi": "ngay cạnh", "img": "bf/buoi-sang.jpg", "note": "tối nay làm thử nha", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 13.71, "e": 17.67, "vid": "bfv/c01.mp4", "tag": "sáng ra lau khô nách", "title": "Lăn một lớp\nserum mỏng", "hi": "mỏng", "fx": ["serum"], "fxl": ["thấm nhanh"]},
    {"kind": "tip", "s": 17.67, "e": 19.91, "n": 3, "title": "Đợi khô\nrồi mặc áo", "hi": "đợi khô", "img": "bf/nhat-ky-b.jpg", "note": "ngừa mùi 1–3 ngày", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 19.91, "e": 23.01, "vid": "bfv/c13.mp4", "tag": "tiết thể dục, ngồi cạnh bạn", "title": "Tự tin\ncả ngày", "hi": "cả ngày", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 23.01, "e": 25.11, "vid": "bfv/c15.mp4", "tag": "team chai treo cạnh áo", "title": "Team chai treo\ncạnh áo thắng", "hi": "thắng", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "end", "s": 25.11, "e": 29.14, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
