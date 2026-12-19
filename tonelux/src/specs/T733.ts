import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 733 (ca tự động 20/12/2026) · Áo len Noel: xanh thông hay xanh táo
const W = "Diện áo len Noel mà không biết chọn xanh thông hay xanh lá táo? Xanh thông trầm và sâu, hợp da lạnh hoặc da có độ tương phản cao. Xanh lá táo sáng, hơi ngả vàng, hợp da ấm. Mẹo nhanh: kề từng màu sát mặt dưới ánh sáng ban ngày. Da sáng khỏe là hợp, da xỉn hoặc vàng ệch là lệch tone. Ở ToneLux, bọn mình luôn thử màu sát mặt trước khi chốt. Comment tone da của bạn, ToneLux giúp bạn chọn màu hợp nhất.";

export default v('T733', 28.16, W, [
  {"kind": "full", "s": 0, "e": 4.7, "tag": "Áo len Noel", "title": "Xanh thông hay\nxanh lá táo?", "hi": "xanh lá táo?", "cover": true, "vid": "tlv/new/27_canh_09.mp4"},
  {"kind": "drape", "s": 4.7, "e": 9.15, "tag": "Da lạnh", "title": "Da lạnh hợp\nxanh thông", "hi": "xanh thông", "items": ["Xanh thông: hợp", "Xanh táo dễ lệch"], "cols": ["#14503c", "#9cc04a"]},
  {"kind": "full", "s": 9.15, "e": 12.65, "tag": "Da ấm", "title": "Xanh lá táo\nhợp da ấm", "hi": "hợp da ấm", "vid": "tlv/new/45_canh_05.mp4"},
  {"kind": "full", "s": 12.65, "e": 16.1, "tag": "Mẹo nhanh", "title": "Kề sát mặt,\nánh sáng ngày", "hi": "ánh sáng ngày", "vid": "tlv/lib/s2/canh_14.mp4"},
  {"kind": "steps", "s": 16.1, "e": 20.25, "tag": "Đọc làn da", "title": "Nhìn da\nlà biết ngay", "hi": "biết ngay", "items": ["Sáng khỏe\nmàu đã hợp", "Xỉn đi\nlệch tone", "Vàng ệch\ncũng lệch tone"]},
  {"kind": "full", "s": 20.25, "e": 23.7, "tag": "Ở ToneLux", "title": "Thử màu\ntrước khi chốt", "hi": "trước khi chốt", "vid": "tlv/new/52_canh_05.mp4"},
  {"kind": "end", "s": 23.7, "e": 28.16, "title": "Bạn thuộc\ntone da nào?", "hi": "tone da nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t733.mp3'});
