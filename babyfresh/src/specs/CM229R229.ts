import {v} from '../make';

// Babyfresh · dòng 229 (sheet 'Kho y tuong'). Voice: public/voice/v229.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 25/12).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh. Ảnh/clip: kho template (không có clip/ảnh Kho ảnh gắn riêng cho dòng này, không có clip đúng bối cảnh thật của kịch bản).
export default v('CM229R229', 'voice/v229.mp3', 27.31, 
  [
    {"s": 0.0, "e": 1.62, "t": "Học bơi xong còn 3 tiết nữa"},
    {"s": 1.62, "e": 3.0, "t": "bạn làm gì trong phòng thay đồ?"},
    {"s": 3.0, "e": 4.64, "t": "Đừng mặc đồ ngay nha!"},
    {"s": 4.64, "e": 6.86, "t": "Bước một, lau thật khô nách bằng khăn tắm"},
    {"s": 6.86, "e": 8.22, "t": "Bước hai, lăn Babyfresh vừa đủ thôi"},
    {"s": 8.22, "e": 10.39, "t": "serum lá trầu không mỏng nhẹ, thấm nhanh"},
    {"s": 10.39, "e": 12.63, "t": "không bết dính, ngừa mùi tới 1 đến 3 ngày"},
    {"s": 12.63, "e": 14.96, "t": "Bước ba, chờ khô rồi mới mặc đồng phục"},
    {"s": 14.96, "e": 16.63, "t": "Đúng thứ tự là nách thoáng ráo"},
    {"s": 16.63, "e": 18.6, "t": "ngồi cạnh bạn cùng bàn cả buổi vẫn tự tin"},
    {"s": 18.6, "e": 20.91, "t": "Nhớ nhét chai lăn vào balo cùng kính bơi nha"},
    {"s": 20.91, "e": 22.14, "t": "Vậy là xong phòng thay đồ"},
    {"s": 22.14, "e": 23.49, "t": "3 tiết sau cứ thoải mái!"},
    {"s": 23.49, "e": 24.83, "t": "Đặt combo bé thơm đi học"},
    {"s": 24.83, "e": 27.31, "t": "tặng kèm chai xịt thơm quần áo, ưu đãi có hạn!"}
  ],
  [
    {"kind": "full", "s": 0, "e": 4.64, "vid": "bfv/c13.mp4", "tag": "học bơi xong còn 3 tiết nữa", "title": "Học bơi xong\nđừng mặc vội", "hi": "đừng mặc vội", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "tip", "s": 4.64, "e": 6.86, "n": 1, "title": "Lau thật khô\nnách", "hi": "lau thật khô", "img": "bf/buoi-sang.jpg", "note": "bằng khăn tắm", "fx": ["dry"], "fxl": ["khô ráo"]},
    {"kind": "full", "s": 6.86, "e": 10.39, "vid": "bfv/c01.mp4", "tag": "bước 2", "title": "Lăn Babyfresh\nvừa đủ thôi", "hi": "vừa đủ", "fx": ["serum"], "fxl": ["mỏng nhẹ"]},
    {"kind": "cover", "s": 10.39, "e": 12.63, "img": "bf/mo-hop.jpg", "tag": "lá trầu không", "title": "Mỏng nhẹ\nthấm nhanh", "hi": "thấm nhanh", "sub": "không bết dính"},
    {"kind": "tip", "s": 12.63, "e": 14.96, "n": 3, "title": "Chờ khô\nrồi mặc đồ", "hi": "chờ khô", "img": "bf/nhat-ky-b.jpg", "note": "đúng thứ tự nhé", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "full", "s": 14.96, "e": 18.6, "vid": "bfv/c14.mp4", "tag": "ngồi cạnh bạn cùng bàn", "title": "Nách thoáng ráo\ntự tin cả buổi", "hi": "tự tin", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "full", "s": 18.6, "e": 23.49, "vid": "bfv/c02.mp4", "tag": "cùng kính bơi", "title": "Nhớ nhét chai\nvào balo nha", "hi": "vào balo", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "end", "s": 23.49, "e": 27.31, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
