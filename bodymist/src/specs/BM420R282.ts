import {v} from '../make';

// BDM30 · CM-420 (sheet 'Kho y tuong' dòng 282). Voice: public/voice/b282.mp3. Phụ đề = lời kịch bản cột F, mốc theo faster-whisper + silencedetect (ca 21/12).
export default v('BM420R282', 'joy', 'voice/b282.mp3', 25.0,
  [
    {"s": 0.9, "e": 2.84, "t": "Xếp hàng trà sữa mà crush đứng ngay cạnh"},
    {"s": 2.84, "e": 3.9, "t": "bạn định thơm kiểu gì?"},
    {"s": 3.9, "e": 5.74, "t": "Đừng nghĩ nước hoa chỉ dành cho đi date nha"},
    {"s": 5.74, "e": 7.3, "t": "Xếp hàng trà sữa sau giờ đi học"},
    {"s": 7.3, "e": 9.0, "t": "cũng là một cuộc hẹn không báo trước đó"},
    {"s": 9.0, "e": 11.42, "t": "Trà sữa đã ngọt rồi, thì mùi cũng nên ngọt theo"},
    {"s": 11.42, "e": 12.97, "t": "Baby Joy mùi kẹo nho đáng yêu"},
    {"s": 12.97, "e": 14.33, "t": "hợp vibe trà sữa đến lạ"},
    {"s": 14.33, "e": 16.42, "t": "Chai tím nhỏ xíu, bỏ túi cặp là vừa"},
    {"s": 16.42, "e": 18.12, "t": "Đứng chờ tới lượt thì xịt nhẹ một cái"},
    {"s": 18.12, "e": 19.18, "t": "rồi cứ thế tự nhiên bắt chuyện"},
    {"s": 19.18, "e": 20.72, "t": "với crush hoặc bạn cùng bàn"},
    {"s": 20.72, "e": 22.8, "t": "Một ly trà sữa ngọt, một chai Joy ngọt hơn"},
    {"s": 22.8, "e": 24.4, "t": "ngày dài mấy cũng thành ngày xinh"},
  ],
  [
    {"kind": "hook", "s": 0, "title": "Xếp hàng trà sữa\ncạnh crush", "hi": "cạnh crush", "tag": "sau giờ học", "e": 2.84},
    {"kind": "full", "s": 2.84, "title": "Bạn định thơm\nkiểu gì?", "hi": "kiểu gì?", "vid": "kho/CLIP036.mp4", "e": 5.74},
    {"kind": "full", "s": 5.74, "title": "Cuộc hẹn\nkhông báo trước", "hi": "không báo trước", "vid": "kho/CLIP019.mp4", "e": 9.0},
    {"kind": "occasion", "s": 9.0, "title": "Trà sữa ngọt\nmùi cũng ngọt", "hi": "cũng ngọt", "items": ["Crush", "Mùa lễ", "Bạn thân", "Trà sữa"], "e": 11.42},
    {"kind": "scent", "s": 11.42, "title": "kẹo nho đáng yêu", "hi": "đáng yêu", "e": 14.33},
    {"kind": "features", "s": 14.33, "title": "Chai nhỏ xíu\nbỏ túi cặp", "hi": "bỏ túi cặp", "items": ["Nhỏ gọn bỏ túi", "Xịt nhẹ lúc chờ", "Bản limited"], "e": 16.42},
    {"kind": "hook", "s": 16.42, "title": "Chờ tới lượt\nxịt nhẹ một cái", "hi": "xịt nhẹ", "tag": "mẹo nhỏ", "e": 18.4},
    {"kind": "full", "s": 18.4, "title": "Tự nhiên\nbắt chuyện", "hi": "bắt chuyện", "vid": "bmv/c017.mp4", "e": 20.72},
    {"kind": "full", "s": 20.72, "title": "Một chai Joy\nngọt hơn", "hi": "ngọt hơn", "vid": "bmv/c016.mp4", "e": 22.8},
    {"kind": "end", "s": 22.8, "title": "Thành ngày xinh", "hi": "ngày xinh", "sub": "Nghía giỏ hàng bên dưới nha", "e": 25.0},
  ]);
