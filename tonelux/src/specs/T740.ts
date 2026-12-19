import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 740 (ca tự động 20/12/2026) · Da rám, mụn đỏ có nên test màu
const W = "Vừa đi biển về da rám, hay đang nổi mụn đỏ, đừng vội test màu. Da sạm làm tông da trông sẫm và ngả vàng hơn thật. Mụn đỏ làm da ửng hồng, dễ bị đọc nhầm sang tông lạnh. Drape khi đó dễ lệch. Ở ToneLux, bọn mình thường khuyên chờ da về trạng thái quen thuộc, thường là sau vài tuần. Cách làm ngay: chụp ảnh da mộc dưới ánh sáng tự nhiên để so sánh sau. ToneLux đang chờ bạn. Comment tình trạng da của bạn nhé.";

export default v('T740', 29.0, W, [
  {"kind": "full", "s": 0, "e": 4.75, "tag": "Vừa đi biển về", "title": "Da rám, mụn đỏ\nđừng vội test", "hi": "đừng vội test", "cover": true, "vid": "tlv/new/48_canh_05.mp4"},
  {"kind": "drape", "s": 4.75, "e": 8.5, "tag": "Da sạm", "title": "Da rám trông\nvàng hơn thật", "hi": "vàng hơn thật", "items": ["Da thường ngày", "Da đang rám"], "cols": ["#b8573a", "#b8573a"]},
  {"kind": "full", "s": 8.5, "e": 12.5, "tag": "Mụn đỏ", "title": "Da ửng hồng\ndễ nhầm tông lạnh", "hi": "tông lạnh", "vid": "tlv/new/40_canh_01.mp4"},
  {"kind": "hook", "s": 12.5, "e": 14.45, "tag": "Khi đó", "title": "Drape\nrất dễ lệch", "hi": "dễ lệch"},
  {"kind": "full", "s": 14.45, "e": 20.2, "tag": "Ở ToneLux", "title": "Chờ da về\ntrạng thái quen", "hi": "trạng thái quen", "line": "thường là sau vài tuần", "vid": "tlv/new/52_canh_06.mp4"},
  {"kind": "full", "s": 20.2, "e": 24.5, "tag": "Làm ngay", "title": "Chụp da mộc,\nánh sáng tự nhiên", "hi": "ánh sáng tự nhiên", "line": "để so sánh sau", "vid": "tlv/lib/s2/canh_10.mp4"},
  {"kind": "end", "s": 24.5, "e": 29.0, "title": "Da bạn đang\nthế nào?", "hi": "thế nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t740.mp3'});
