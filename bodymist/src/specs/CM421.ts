import {v} from '../make';

// BDM30 · CM421 (sheet 'Kho y tuong' dòng 297). Voice: public/voice/b297.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme night. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM421', 'night', 'voice/b297.mp3', 25.63, [
    {"s": 0.05, "e": 1.02, "t": "Đứng sát crush chờ đèn đỏ,"},
    {"s": 1.02, "e": 3.01, "t": "ai thơm là người đó ghi điểm đó nha."},
    {"s": 3.01, "e": 3.98, "t": "Đêm Noel phố đông nghẹt,"},
    {"s": 3.98, "e": 7.19, "t": "nhưng người thật sự ngửi thấy mùi của bạn"},
    {"s": 7.19, "e": 8.72, "t": "chỉ có người đứng sát bên thôi."},
    {"s": 8.72, "e": 10.58, "t": "Nên đừng xịt thật nhiều cho thơm nữa,"},
    {"s": 10.58, "e": 12.21, "t": "hãy chọn mùi cho khoảng cách gần."},
    {"s": 12.21, "e": 14.03, "t": "Baby Night ngọt sâu, ấm áp, quyến rũ nhẹ,"},
    {"s": 14.03, "e": 16.09, "t": "đúng kiểu mùi làm người ta muốn đứng gần thêm xíu nữa."},
    {"s": 16.09, "e": 18.52, "t": "Mình còn nhét được chai nhỏ gọn vào túi,"},
    {"s": 18.52, "e": 19.37, "t": "đi dạo ngắm cây thông cả tối"},
    {"s": 19.37, "e": 21.3, "t": "vẫn xịt lại nhẹ nhàng khi cần."},
    {"s": 21.3, "e": 22.33, "t": "Vậy là tới giây đèn đỏ,"},
    {"s": 22.33, "e": 23.61, "t": "bạn đã sẵn sàng làm crush nhớ mãi."},
    {"s": 23.61, "e": 25.18, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.01, "vid": "kho/CLIP020.mp4", "tag": "đèn đỏ", "title": "Đứng sát crush\nai thơm ghi điểm", "hi": "ghi điểm"},
    {"kind": "full", "s": 3.01, "e": 5.87, "vid": "kho/CLIP030.mp4", "title": "Phố đông nghẹt\nchỉ người sát bên ngửi", "hi": "sát bên"},
    {"kind": "full", "s": 5.87, "e": 8.72, "vid": "kho/CLIP023.mp4", "title": "Phố đông nghẹt\nchỉ người sát bên ngửi", "hi": "sát bên"},
    {"kind": "hook", "s": 8.72, "e": 12.21, "tag": "khoảng cách gần", "title": "Đừng xịt thật nhiều\nchọn mùi cho gần", "hi": "mùi cho gần"},
    {"kind": "scent", "s": 12.21, "e": 16.09, "title": "ngọt sâu, ấm áp, quyến rũ nhẹ", "hi": "quyến rũ nhẹ"},
    {"kind": "full", "s": 16.09, "e": 18.7, "vid": "kho/CLIP036.mp4", "title": "Chai nhỏ gọn\nbỏ túi đi dạo", "hi": "bỏ túi"},
    {"kind": "full", "s": 18.7, "e": 21.3, "vid": "kho/CLIP025.mp4", "title": "Chai nhỏ gọn\nbỏ túi đi dạo", "hi": "bỏ túi"},
    {"kind": "occasion", "s": 21.3, "e": 23.61, "title": "Sẵn sàng\nlàm crush nhớ mãi", "hi": "nhớ mãi", "items": ["Đêm Noel", "Đèn đỏ", "Đi dạo", "Crush"]},
    {"kind": "end", "s": 23.61, "e": 25.63, "title": "Gần crush\nthơm vừa đủ", "hi": "vừa đủ"},
  ]);
