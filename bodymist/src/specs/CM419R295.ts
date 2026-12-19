import {v} from '../make';

// BDM30 · dòng 295 (CM-419 Baby Puffy, bản thứ hai của CM-419). Voice: public/voice/b295.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ).
// Template: bodymist theme puffy. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM419R295', 'puffy', 'voice/b295.mp3', 28.31,
  [
    {"s": 0.54, "e": 2.53, "t": "Ngồi cạnh bạn cùng bàn 15 phút kiểm tra"},
    {"s": 2.53, "e": 4.15, "t": "mùi của bạn đang là của ai?"},
    {"s": 4.15, "e": 5.31, "t": "Của chung đó!"},
    {"s": 5.31, "e": 6.83, "t": "Hai bàn kề nhau thì người bên cạnh cũng"},
    {"s": 6.83, "e": 8.33, "t": "phải \"dùng\" mùi của bạn luôn"},
    {"s": 8.33, "e": 9.15, "t": "Nên đi học"},
    {"s": 9.15, "e": 11.03, "t": "hãy chọn mùi theo cảm nhận của bạn ngồi cạnh"},
    {"s": 11.03, "e": 13.49, "t": "đừng chỉ theo sở thích của mình"},
    {"s": 13.49, "e": 13.9, "t": "Mẹo nhỏ:"},
    {"s": 13.9, "e": 15.38, "t": "chọn hương phấn nhẹ nhàng như Baby Puffy"},
    {"s": 15.38, "e": 16.66, "t": "mùi phấn em bé dịu dàng"},
    {"s": 16.66, "e": 18.34, "t": "thơm xinh mà không làm ai ngộp"},
    {"s": 18.34, "e": 19.79, "t": "Và xịt vừa vừa thôi"},
    {"s": 19.79, "e": 20.88, "t": "một hai lần là đủ"},
    {"s": 20.88, "e": 22.96, "t": "thơm kiểu để bạn thân còn muốn ngồi sát thêm"},
    {"s": 22.96, "e": 25.24, "t": "Vậy là mùi của bạn thành mùi của cả hai"},
    {"s": 25.24, "e": 26.29, "t": "ai cũng dễ chịu"},
    {"s": 26.29, "e": 27.73, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 4.15, "vid": "kho/CLIP038.mp4", "tag": "bạn cùng bàn", "title": "15 phút kiểm tra\nmùi của ai?", "hi": "mùi của ai"},
    {"kind": "hook", "s": 4.15, "e": 8.33, "tag": "của chung đó!", "title": "Hai bàn kề nhau\nchung một mùi", "hi": "chung một mùi"},
    {"kind": "full", "s": 8.33, "e": 11.03, "vid": "kho/CLIP023.mp4", "title": "Chọn mùi theo\nbạn ngồi cạnh", "hi": "bạn ngồi cạnh"},
    {"kind": "full", "s": 11.03, "e": 13.49, "vid": "kho/CLIP026.mp4", "title": "Đừng chỉ theo\nsở thích của mình", "hi": "sở thích"},
    {"kind": "scent", "s": 13.49, "e": 18.34, "title": "phấn em bé dịu dàng, không ngộp", "hi": "không ngộp"},
    {"kind": "full", "s": 18.34, "e": 20.88, "vid": "kho/CLIP030.mp4", "title": "Xịt vừa vừa thôi\n1-2 lần là đủ", "hi": "1-2 lần"},
    {"kind": "full", "s": 20.88, "e": 22.96, "vid": "kho/CLIP019.mp4", "title": "Thơm để bạn thân\nmuốn ngồi sát", "hi": "ngồi sát"},
    {"kind": "occasion", "s": 22.96, "e": 26.29, "title": "Mùi của bạn thành\nmùi của cả hai", "hi": "cả hai", "items": ["Ngồi cạnh", "Giờ kiểm tra", "Bạn thân", "Dễ chịu"]},
    {"kind": "end", "s": 26.29, "e": 28.31, "title": "Ai cũng\ndễ chịu", "hi": "dễ chịu"},
  ]);
