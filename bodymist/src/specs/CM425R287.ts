import {v} from '../make';

// BDM30 · CM-425 (sheet 'Kho y tuong' dòng 287). Voice: public/voice/b287.mp3. Phụ đề theo cụm câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme night. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist (như các ca trước). Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM425R287', 'night', 'voice/b287.mp3', 27.54,
  [
    {"s": 0.32, "e": 1.63, "t": "Mặc áo len đi date mà quên bước này"},
    {"s": 1.63, "e": 2.77, "t": "là tiếc lắm nha"},
    {"s": 2.77, "e": 4.16, "t": "Outfit xong xuôi hết rồi"},
    {"s": 4.16, "e": 5.83, "t": "giờ thêm một bước cuối cùng thôi"},
    {"s": 5.83, "e": 6.95, "t": "xịt nhẹ Baby Night lên áo len"},
    {"s": 6.95, "e": 7.74, "t": "Mùa lạnh mà"},
    {"s": 7.74, "e": 8.77, "t": "áo len che gần hết người"},
    {"s": 8.77, "e": 11.24, "t": "nên cứ để chiếc áo cũng thơm ngọt luôn"},
    {"s": 11.24, "e": 13.73, "t": "Baby Night ngọt sâu ấm áp quyến rũ"},
    {"s": 13.73, "e": 14.94, "t": "hợp mood date buổi tối cực kỳ"},
    {"s": 14.94, "e": 15.76, "t": "Xịt nhẹ thôi"},
    {"s": 15.76, "e": 17.71, "t": "giữ một khoảng cách vừa phải"},
    {"s": 17.71, "e": 19.07, "t": "thử trước ở chỗ kín cho chắc nha"},
    {"s": 19.07, "e": 19.96, "t": "Chai nhỏ xíu"},
    {"s": 19.96, "e": 21.85, "t": "nhét túi là mang theo đi date được liền"},
    {"s": 21.85, "e": 23.69, "t": "Vậy là outfit date mùa lạnh của bạn"},
    {"s": 23.69, "e": 25.51, "t": "chỉ còn thiếu đúng bước cuối này thôi"},
    {"s": 25.51, "e": 27.03, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0.0, "e": 2.77, "vid": "kho/CLIP036.mp4", "tag": "đi date mùa lạnh", "title": "Quên bước này\nlà tiếc lắm", "hi": "tiếc lắm"},
    {"kind": "hook", "s": 2.77, "e": 6.95, "tag": "bước cuối", "title": "Xịt nhẹ Baby Night\nlên áo len", "hi": "xịt nhẹ"},
    {"kind": "full", "s": 6.95, "e": 11.24, "vid": "kho/CLIP038.mp4", "title": "Áo len che gần hết\nthì để áo thơm", "hi": "áo thơm"},
    {"kind": "scent", "s": 11.24, "e": 14.94, "title": "ngọt sâu, ấm áp, quyến rũ", "hi": "ấm áp"},
    {"kind": "full", "s": 14.94, "e": 19.07, "vid": "kho/CLIP030.mp4", "title": "Giữ khoảng cách vừa\nthử chỗ kín trước", "hi": "thử chỗ kín"},
    {"kind": "occasion", "s": 19.07, "e": 21.85, "title": "Nhét túi\nđi date liền", "hi": "đi date", "items": ["Date buổi tối", "Mùa lạnh", "Áo len", "Bỏ túi"]},
    {"kind": "hook", "s": 21.85, "e": 25.51, "tag": "đi date mùa lạnh", "title": "Outfit date\nđủ bước cuối", "hi": "bước cuối"},
    {"kind": "end", "s": 25.51, "e": 27.54, "title": "Xịt nhẹ\nBaby Night nha", "hi": "Baby Night"},
  ]);
