import {v} from '../make';

// Babyfresh · dòng 231 (sheet 'Kho y tuong'). Voice: public/voice/v231.mp3. Phụ đề chia cụm theo nhịp nghỉ voice (ffmpeg silencedetect, ước lượng theo ký tự, ca 24/12).
// Cột L ghi Scrapbook doodle, dòng là Babyfresh nên dùng template babyfresh. Clip/ảnh lăn nách trong kho template; không có ảnh Kho ảnh gắn riêng cho dòng này.
export default v('CM231R231', 'voice/v231.mp3', 31.2,
  [
    {"s": 0.0, "e": 2.09, "t": "3 câu đúng sai về lăn nách"},
    {"s": 2.09, "e": 3.43, "t": "bạn trả lời được mấy câu? Câu một:"},
    {"s": 3.43, "e": 6.47, "t": "lăn nách cho best friend mượn chung được Sai nha"},
    {"s": 6.47, "e": 8.04, "t": "mỗi bạn một chai riêng mới thoải mái"},
    {"s": 8.04, "e": 9.87, "t": "Câu hai: lăn càng nhiều càng chắc"},
    {"s": 9.87, "e": 11.64, "t": "Cũng sai, chỉ cần thoa vừa đủ"},
    {"s": 11.64, "e": 13.3, "t": "chờ khô tự nhiên rồi mới mặc áo"},
    {"s": 13.3, "e": 15.22, "t": "đi học hay tiết thể dục đều tự tin"},
    {"s": 15.22, "e": 16.15, "t": "Câu ba:"},
    {"s": 16.15, "e": 18.51, "t": "lá trầu không chỉ có trong món ăn của bà Lại sai"},
    {"s": 18.51, "e": 21.42, "t": "Babyfresh dùng lá trầu không trong serum lăn nách"},
    {"s": 21.42, "e": 22.6, "t": "mỏng nhẹ, thấm nhanh"},
    {"s": 22.6, "e": 24.2, "t": "ngừa mùi tới 1 đến 3 ngày"},
    {"s": 24.2, "e": 25.88, "t": "Đúng cả ba là bạn chuẩn bị sẵn sàng cho"},
    {"s": 25.88, "e": 27.37, "t": "balo đi học rồi đó"},
    {"s": 27.37, "e": 28.91, "t": "Chốt đơn combo bé thơm đi học tặng kèm"},
    {"s": 28.91, "e": 31.2, "t": "chai xịt thơm quần áo ưu đãi có hạn!"}
  ],
  [
    {"kind": "full", "s": 0, "e": 3.43, "vid": "bfv/c17.mp4", "tag": "đúng hay sai", "title": "3 câu đúng sai\nvề lăn nách", "hi": "đúng sai", "fx": ["shield"], "fxl": ["tự tin"], "brand": true},
    {"kind": "tip", "s": 3.43, "e": 8.04, "n": 1, "title": "Mượn chung\nđược không?", "hi": "được không", "img": "bf/ghe-da.jpg", "note": "Sai nha, mỗi bạn một chai", "fx": ["shield"], "fxl": ["riêng tư"]},
    {"kind": "tip", "s": 8.04, "e": 11.64, "n": 2, "title": "Lăn càng nhiều\nlà chắc?", "hi": "càng nhiều", "img": "bf/mo-hop.jpg", "note": "Cũng sai, thoa vừa đủ", "fx": ["serum"], "fxl": ["vừa đủ"]},
    {"kind": "full", "s": 11.64, "e": 15.22, "vid": "bfv/c01.mp4", "tag": "chờ khô tự nhiên", "title": "Rồi mới\nmặc áo", "hi": "mặc áo", "fx": ["dry"], "fxl": ["chờ khô"]},
    {"kind": "tip", "s": 15.22, "e": 18.51, "n": 3, "title": "Lá trầu không\nchỉ có ở món bà?", "hi": "lá trầu không", "img": "bf/lop-hoc.jpg", "note": "Lại sai nha", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 18.51, "e": 21.42, "vid": "bfv/c10.mp4", "tag": "serum lăn nách", "title": "Serum lá trầu\nmỏng nhẹ", "hi": "mỏng nhẹ", "fx": ["leaf"], "fxl": ["lá trầu"]},
    {"kind": "full", "s": 21.42, "e": 24.2, "vid": "bfv/c13.mp4", "tag": "ngừa mùi 1–3 ngày", "title": "Thấm nhanh\ntự tin cả ngày", "hi": "thấm nhanh", "fx": ["shield"], "fxl": ["tự tin"]},
    {"kind": "check", "s": 24.2, "e": 27.37, "title": "Đúng cả ba!", "items": ["Mỗi bạn một chai riêng", "Thoa vừa đủ, chờ khô", "Lá trầu không trong serum"]},
    {"kind": "end", "s": 27.37, "e": 31.2, "title": "Combo bé thơm\nđi học", "hi": "bé thơm", "img": "bf/balo.jpg", "sub": "Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm"}
  ]);
