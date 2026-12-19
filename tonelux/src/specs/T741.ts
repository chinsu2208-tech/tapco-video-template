import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 741 (ca tự động 20/12/2026) · 3 lỗi chọn đầm nhung tiệc tất niên
const W = "Chọn đầm nhung đi tiệc tất niên mà da bỗng xỉn đi? Có thể bạn dính một trong ba lỗi này. Một, nhung đen quá nặng so với độ sáng của da. Hai, đỏ đô lệch tông ấm lạnh của bạn. Ba, xanh đậm sai mùa màu. Chuyên gia ToneLux hay chỉ: nhung hút sáng, nên màu càng trầm càng dễ làm da tối. Hãy thử màu cùng tông nhưng sáng hơn một bậc, cạnh mặt. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T741', 29.5, W, [
  {"kind": "full", "s": 0, "e": 3.6, "tag": "Tiệc tất niên", "title": "Đầm nhung đẹp\nmà da xỉn đi?", "hi": "da xỉn đi?", "cover": true, "vid": "tlv/new/51_canh_09.mp4"},
  {"kind": "hook", "s": 3.6, "e": 5.9, "tag": "Kiểm tra ngay", "title": "Một trong\nba lỗi này", "hi": "ba lỗi này"},
  {"kind": "full", "s": 5.9, "e": 9.65, "tag": "Lỗi 1", "title": "Nhung đen\nquá nặng", "hi": "quá nặng", "vid": "tlv/new/4_canh_12.mp4"},
  {"kind": "tips", "s": 9.65, "e": 12.6, "tag": "Lỗi 2", "title": "Đỏ đô lệch\ntông ấm lạnh", "hi": "tông ấm lạnh", "items": ["Đỏ đô lạnh", "Đỏ đô ấm"], "cols": ["#6b1030", "#7d2418"]},
  {"kind": "full", "s": 12.6, "e": 14.9, "tag": "Lỗi 3", "title": "Xanh đậm\nsai mùa màu", "hi": "sai mùa màu", "vid": "tlv/new/42_canh_03.mp4"},
  {"kind": "full", "s": 14.9, "e": 20.8, "tag": "Vì sao", "title": "Nhung hút sáng,\nmàu trầm dễ tối", "hi": "dễ tối", "line": "càng trầm càng dễ làm da tối", "vid": "tlv/lib/s2/canh_17.mp4"},
  {"kind": "tips", "s": 20.8, "e": 24.05, "tag": "Thử cạnh mặt", "title": "Cùng tông,\nsáng hơn một bậc", "hi": "sáng hơn một bậc", "items": ["Đỏ đô", "Đỏ ruby", "Xanh đậm", "Lục bảo"], "cols": ["#6b1030", "#a4123f", "#12382c", "#1f7a56"]},
  {"kind": "end", "s": 24.05, "e": 29.5, "title": "Màu nhung\nnào hợp bạn?", "hi": "nào hợp bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t741.mp3'});
