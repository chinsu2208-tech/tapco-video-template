import {v} from '../make';

// BDM30 · CM-422 (sheet 'Kho y tuong' dòng 284). Voice: public/voice/b284.mp3. Phụ đề = lời kịch bản cột F, mốc theo faster-whisper + silencedetect (ca 21/12).
export default v('BM422R284', 'night', 'voice/b284.mp3', 27.8,
  [
    {"s": 0.45, "e": 2.0, "t": "Chụp ảnh với bạn thân đêm Giáng sinh"},
    {"s": 2.0, "e": 3.52, "t": "ai cũng lo outfit mà quên mất một thứ"},
    {"s": 3.52, "e": 4.62, "t": "nằm ngay sát vai bạn"},
    {"s": 4.62, "e": 5.82, "t": "Đó là mùi hương đó!"},
    {"s": 5.82, "e": 6.92, "t": "Lúc hai đứa khoác vai nhau"},
    {"s": 6.92, "e": 8.82, "t": "dưới dây đèn lấp lánh là lúc gần nhất"},
    {"s": 8.82, "e": 10.25, "t": "mùi nào cũng được nhận ra liền"},
    {"s": 10.25, "e": 12.62, "t": "Nên mẹo số một: chọn mùi hợp không khí đêm lễ"},
    {"s": 12.62, "e": 14.75, "t": "Baby Night ngọt sâu, ấm áp, quyến rũ"},
    {"s": 14.75, "e": 16.2, "t": "cực hợp với ánh đèn vàng ấm"},
    {"s": 16.2, "e": 18.18, "t": "Mẹo số hai: nhét chai nhỏ bỏ túi theo"},
    {"s": 18.18, "e": 19.88, "t": "gọn xinh, đi đâu cũng mang được"},
    {"s": 19.88, "e": 21.95, "t": "Mẹo số ba: xịt một chút ngay trước khi chụp"},
    {"s": 21.95, "e": 23.12, "t": "rồi khoác vai thật tình"},
    {"s": 23.12, "e": 25.42, "t": "Vậy là ảnh đẹp mà đêm Giáng sinh còn thơm nữa"},
    {"s": 25.42, "e": 27.0, "t": "Thêm mùi hương vào danh sách chuẩn bị nha"},
  ],
  [
    {"kind": "full", "s": 0, "title": "Chụp ảnh\nđêm Giáng sinh", "hi": "Giáng sinh", "vid": "bmv/c008.mp4", "e": 2.05},
    {"kind": "hook", "s": 2.05, "title": "Quên mất\nmùi hương", "hi": "mùi hương", "tag": "có một thứ", "e": 5.82},
    {"kind": "full", "s": 5.82, "title": "Khoác vai là\nlúc gần nhất", "hi": "gần nhất", "vid": "bmv/c011.mp4", "e": 8.0},
    {"kind": "full", "s": 8.0, "title": "Mùi nào cũng\nnhận ra liền", "hi": "nhận ra liền", "vid": "bmv/c014.mp4", "e": 10.25},
    {"kind": "occasion", "s": 10.25, "title": "Mẹo 1: hợp\nkhông khí lễ", "hi": "không khí lễ", "items": ["Bạn thân", "Giáng sinh", "Đêm lễ", "Đi chơi"], "e": 12.62},
    {"kind": "scent", "s": 12.62, "title": "ngọt sâu, ấm áp", "hi": "ấm áp", "e": 16.2},
    {"kind": "features", "s": 16.2, "title": "Mẹo 2: bỏ túi\nmang theo", "hi": "bỏ túi", "items": ["Nhỏ gọn bỏ túi", "Xịt ngay trước khi chụp", "Bản limited"], "e": 19.88},
    {"kind": "full", "s": 19.88, "title": "Mẹo 3: xịt nhẹ\nrồi hãy chụp", "hi": "xịt nhẹ", "vid": "bmv/c010.mp4", "e": 23.12},
    {"kind": "hook", "s": 23.12, "title": "Ảnh đẹp mà\ncòn thơm nữa", "hi": "thơm nữa", "tag": "đêm Noel", "e": 25.42},
    {"kind": "end", "s": 25.42, "title": "Nhớ mùi hương", "hi": "mùi hương", "sub": "Nghía giỏ hàng bên dưới nha", "e": 27.8},
  ]);
