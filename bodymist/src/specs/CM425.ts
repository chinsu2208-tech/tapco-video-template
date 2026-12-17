import {v} from '../make';

// BDM30 · CM-425 (sheet 'Kho y tuong' dòng 301). Voice: public/voice/b301.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme angel (Baby Angel). Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Ảnh/clip UGC đúng Angel (u-selfie-rap, u-rap-phim, k4). Ghi chú sheet: cần Sếp xác nhận công dụng phụ.
export default v('CM425', 'angel', 'voice/b301.mp3', 26.45, [
    {"s": 0.05, "e": 1.54, "t": "Clutch xinh mà thiếu cái này là"},
    {"s": 1.54, "e": 3.11, "t": "outfit tiểu thư chưa xong đâu nha"},
    {"s": 3.11, "e": 4.11, "t": "Đi tiệc cuối năm"},
    {"s": 4.11, "e": 5.68, "t": "túi nhỏ xíu chỉ đựng được vài món"},
    {"s": 5.68, "e": 7.64, "t": "nên món nào vào túi cũng phải có vibe"},
    {"s": 7.64, "e": 9.31, "t": "Bí quyết nè: trước khi ra cửa"},
    {"s": 9.31, "e": 11.4, "t": "xịt nhẹ Baby Angel quanh chiếc clutch thôi"},
    {"s": 11.4, "e": 12.42, "t": "Chỉ một cái xịt mà cả người lẫn"},
    {"s": 12.42, "e": 14.61, "t": "túi cùng toát lên mùi tiểu thư sang chảnh"},
    {"s": 14.61, "e": 15.51, "t": "điệu đà, làm bạn thân"},
    {"s": 15.51, "e": 17.32, "t": "với crush quay lại nhìn liền"},
    {"s": 17.32, "e": 18.92, "t": "Chai nhỏ xíu bỏ túi cũng tiện"},
    {"s": 18.92, "e": 19.82, "t": "lỡ tàn mùi thì dặm lại ngay"},
    {"s": 19.82, "e": 21.14, "t": "Bước cuối của checklist là đây:"},
    {"s": 21.14, "e": 22.51, "t": "outfit, makeup, clutch"},
    {"s": 22.51, "e": 24.16, "t": "rồi Angel. Đủ bộ mới là tiểu thư xịn"},
    {"s": 24.16, "e": 25.75, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.11, "img": "bm/u-selfie-rap.jpg", "tag": "tiệc cuối năm", "title": "Clutch xinh\nthiếu cái này", "hi": "thiếu"},
    {"kind": "hook", "s": 3.11, "e": 5.68, "tag": "đi tiệc", "title": "Túi nhỏ xíu\nchỉ vài món", "hi": "vài món"},
    {"kind": "full", "s": 5.68, "e": 9.31, "vid": "bmv/k4.mp4", "title": "Món nào vào túi\ncũng phải có vibe", "hi": "vibe"},
    {"kind": "scent", "s": 9.31, "e": 14.61, "title": "tiểu thư sang chảnh", "hi": "tiểu thư"},
    {"kind": "full", "s": 14.61, "e": 17.32, "img": "bm/u-rap-phim.jpg", "title": "Crush quay lại\nnhìn liền", "hi": "nhìn liền"},
    {"kind": "hook", "s": 17.32, "e": 19.82, "tag": "bỏ túi", "title": "Lỡ tàn mùi\ndặm lại ngay", "hi": "dặm lại"},
    {"kind": "occasion", "s": 19.82, "e": 22.51, "title": "Checklist\nra cửa", "hi": "Checklist", "items": ["Outfit", "Makeup", "Clutch", "Baby Angel"]},
    {"kind": "end", "s": 22.51, "e": 26.45, "title": "Đủ bộ mới là\ntiểu thư xịn", "hi": "tiểu thư"},
  ]);
