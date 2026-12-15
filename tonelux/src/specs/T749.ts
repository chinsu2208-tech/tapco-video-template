import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 749 (ca tự động 16/12/2026) · Màu trend mùa đông theo tone da
const W = "Burgundy, nâu chocolate hay xanh rêu, đông này bạn chọn màu nào? Chọn theo tone da nhé. Da tông ấm hợp nâu chocolate và xanh rêu, vì hai màu này ấm, trầm, nhìn da sáng khỏe. Da tông lạnh hợp burgundy thiên đỏ mận. Ở ToneLux, bọn mình thường bảo bạn thử sát mặt dưới ánh sáng tự nhiên. Da dễ xỉn thì màu chưa hợp. Comment tone da của bạn, ToneLux giúp bạn chọn màu trend hợp nhất.";

export default v('T749', 25.6, W, [
  {"kind": "full", "s": 0, "e": 4.37, "vid": "tlv/new/1005_canh_02.mp4", "tag": "Màu trend mùa đông", "title": "Đông này\nchọn màu nào?", "hi": "màu nào?", "cover": true, "ty": 1290},
  {"kind": "tips", "s": 4.37, "e": 6.19, "tag": "Chọn theo tone da", "title": "Ba màu trend\nmùa đông", "hi": "mùa đông", "items": ["Burgundy", "Nâu chocolate", "Xanh rêu"], "cols": ["#6d1a36", "#4e2a1e", "#4f5d2f"]},
  {"kind": "full", "s": 6.19, "e": 9.3, "vid": "tlv/lib/s2/canh_05.mp4", "tag": "Da tông ấm", "title": "Ấm, trầm,\nda sáng khỏe", "hi": "da sáng khỏe"},
  {"kind": "tips", "s": 9.3, "e": 12.48, "tag": "Da tông ấm", "title": "Chocolate\nvà xanh rêu", "hi": "xanh rêu", "items": ["Nâu chocolate", "Xanh rêu"], "cols": ["#4e2a1e", "#4f5d2f"]},
  {"kind": "full", "s": 12.48, "e": 14.72, "vid": "tlv/new/1010_canh_10.mp4", "tag": "Da tông lạnh", "title": "Burgundy\nthiên đỏ mận", "hi": "đỏ mận", "ty": 1290},
  {"kind": "full", "s": 14.72, "e": 19.04, "vid": "tlv/new/1014_canh_06.mp4", "tag": "Ở ToneLux", "title": "Thử sát mặt,\nánh sáng tự nhiên", "hi": "ánh sáng tự nhiên", "ty": 1290},
  {"kind": "drape", "s": 19.04, "e": 20.85, "tag": "Lưu ý", "title": "Da xỉn là\nmàu chưa hợp", "hi": "chưa hợp", "items": ["Màu hợp: da sáng", "Màu lệch: da xỉn"], "cols": ["#6d1a36", "#c9a227"]},
  {"kind": "end", "s": 20.85, "e": 25.6, "title": "Bạn hợp\nmàu trend nào?", "hi": "màu trend nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t749.mp3'});
