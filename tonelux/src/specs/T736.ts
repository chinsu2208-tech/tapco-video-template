import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 736 (ca tự động 20/12/2026) · Test online ra Neutral mà mặc gì cũng tàm tạm
const W = "Test online ra Neutral mà mặc gì cũng tàm tạm? Neutral thường là tông da nằm giữa ấm và lạnh, nên màu hơi lệch một chút là da đã xỉn hoặc kém tươi. Test online chỉ dựa vào ảnh và ánh sáng, nên dễ cho kết quả chung chung. Ở ToneLux, bọn mình drape từng mảng vải sát mặt để xem da sáng lên hay xám đi. Bạn thử đặt hai màu vải cạnh nhau trước gương ánh sáng ngày. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T736', 28.74, W, [
  {"kind": "full", "s": 0, "e": 3.65, "tag": "Test online", "title": "Neutral mà mặc gì\ncũng tàm tạm?", "hi": "tàm tạm?", "cover": true, "vid": "tlv/new/10_canh_02.mp4"},
  {"kind": "tips", "s": 3.65, "e": 6.5, "tag": "Neutral là gì", "title": "Nằm giữa\nấm và lạnh", "hi": "ấm và lạnh", "items": ["Tông ấm", "Neutral", "Tông lạnh"], "cols": ["#d99a5b", "#c9b29b", "#9fb2cf"]},
  {"kind": "full", "s": 6.5, "e": 10.25, "tag": "Vì sao tàm tạm", "title": "Lệch một chút\nlà da đã xỉn", "hi": "da đã xỉn", "vid": "tlv/new/43_canh_01.mp4"},
  {"kind": "full", "s": 10.25, "e": 15.05, "tag": "Test online", "title": "Chỉ dựa vào ảnh\nvà ánh sáng", "hi": "ánh sáng", "line": "nên dễ cho kết quả chung chung", "vid": "tlv/lib/s2/canh_12.mp4"},
  {"kind": "full", "s": 15.05, "e": 20.7, "tag": "Ở ToneLux", "title": "Drape từng mảng\nvải sát mặt", "hi": "sát mặt", "vid": "tlv/new/39_canh_04.mp4"},
  {"kind": "drape", "s": 20.7, "e": 24.05, "tag": "Thử tại gương", "title": "Hai màu vải,\nánh sáng ngày", "hi": "ánh sáng ngày", "items": ["Da sáng lên", "Da xám đi"], "cols": ["#c98a5a", "#8fa3c4"]},
  {"kind": "end", "s": 24.05, "e": 28.74, "title": "Bạn hợp\nmàu nào?", "hi": "màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t736.mp3'});
