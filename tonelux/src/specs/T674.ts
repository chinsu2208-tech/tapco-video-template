import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 674 (ca tự động 02/12/2026) · Quà tặng lệch tông hợp ai
const W = "Người ấy tặng chị cái khăn cam neon, và chị chưa dám quàng lần nào? Đừng buồn, món đó không sai, chỉ là lệch tông. Cam neon là màu ấm, sáng, rất rực. Nó hợp người da ấm, độ tương phản cao, kiểu mùa xuân. Ở ToneLux, bọn mình hay nói, màu không xấu, chỉ là chưa đúng người. Mẹo nhanh: đưa món đồ sát cằm dưới ánh sáng tự nhiên, nếu da xỉn đi thì tặng bạn thân hợp tông. Comment món quà sai màu của bạn, ToneLux chỉ giúp hợp ai.";

export default v('T674', 32.8, W, [
  {"kind": "full", "s": 0, "e": 5.1, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Quà lệch tông", "title": "Khăn cam neon\nchưa dám quàng?", "hi": "chưa dám quàng?", "cover": true},
  {"kind": "drape", "s": 5.1, "e": 8.9, "tag": "Đừng buồn", "title": "Không sai,\nchỉ lệch tông", "hi": "lệch tông", "items": ["Đúng người: rạng", "Lệch tông: xỉn"], "cols": ["#ff7a1a", "#8e9aaf"]},
  {"kind": "full", "s": 8.9, "e": 12.3, "vid": "tlv/lib/s2/canh_08.mp4", "tag": "Cam neon", "title": "Ấm, sáng\nvà rất rực", "hi": "rất rực"},
  {"kind": "palette", "s": 12.3, "e": 16.3, "season": "bright-spring", "n": 3, "title": "Xuân Sáng", "line": "da ấm, tương phản cao"},
  {"kind": "full", "s": 16.3, "e": 21.0, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Ở ToneLux", "title": "Màu không xấu,\nchưa đúng người", "hi": "chưa đúng người"},
  {"kind": "full", "s": 21.0, "e": 25.0, "vid": "tlv/lib/s2/canh_16.mp4", "tag": "Mẹo nhanh", "title": "Sát cằm, dưới\nánh sáng tự nhiên", "hi": "ánh sáng tự nhiên"},
  {"kind": "full", "s": 25.0, "e": 27.8, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Da xỉn đi?", "title": "Tặng bạn thân\nhợp tông", "hi": "hợp tông"},
  {"kind": "end", "s": 27.8, "e": 32.8, "title": "Món quà ấy\nhợp ai?", "hi": "hợp ai?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t674.mp3'});
