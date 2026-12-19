import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 738 (ca tự động 20/12/2026) · Soft Autumn vẫn mặc được sắc Summer
const W = "Bạn là Soft Autumn nhưng thấy vài màu Summer vẫn hợp? Không sai đâu. Bảng 12 mùa chia theo dải liền kề. Soft Autumn và Soft Summer cùng chung độ dịu, thấp độ tương phản. Khác nhau ở chỗ Autumn ấm hơn, Summer mát hơn. Ở ToneLux, bọn mình hay chỉ bạn chọn sắc Summer ấm nhẹ, như hồng khói hay xanh sage. Hãy thử gần mặt trước. Comment mùa của bạn, ToneLux giúp bạn xem màu nào hợp.";

export default v('T738', 28.38, W, [
  {"kind": "full", "s": 0, "e": 5.15, "tag": "Đọc kết quả 12 mùa", "title": "Soft Autumn mặc\nmàu Summer?", "hi": "màu Summer?", "cover": true, "vid": "tlv/new/3_canh_05.mp4"},
  {"kind": "seasons", "s": 5.15, "e": 7.95, "tag": "12 mùa", "title": "12 mùa là\ndải liền kề", "hi": "dải liền kề"},
  {"kind": "full", "s": 7.95, "e": 12.65, "tag": "Soft & Soft", "title": "Cùng dịu, cùng\ntương phản thấp", "hi": "tương phản thấp", "line": "Soft Autumn và Soft Summer", "vid": "tlv/lib/s2/canh_08.mp4"},
  {"kind": "tips", "s": 12.65, "e": 16.4, "tag": "Khác nhau", "title": "Autumn ấm hơn,\nSummer mát hơn", "hi": "mát hơn", "items": ["Be ấm", "Nâu dịu", "Xám hồng", "Xanh khói"], "cols": ["#d3b48c", "#9c7a5b", "#b9a3a8", "#8fa3b3"]},
  {"kind": "full", "s": 16.4, "e": 20.05, "tag": "Ở ToneLux", "title": "Sắc Summer\nấm nhẹ", "hi": "ấm nhẹ", "vid": "tlv/new/52_canh_02.mp4"},
  {"kind": "tips", "s": 20.05, "e": 22.2, "tag": "Gợi ý", "title": "Hồng khói\nhay xanh sage", "hi": "xanh sage", "items": ["Hồng khói", "Xanh sage"], "cols": ["#c79a9a", "#9caf88"]},
  {"kind": "full", "s": 22.2, "e": 24.0, "tag": "Nhớ nhé", "title": "Thử gần mặt\ntrước đã", "hi": "gần mặt", "vid": "tlv/new/45_canh_09.mp4"},
  {"kind": "end", "s": 24.0, "e": 28.38, "title": "Mùa của bạn\nlà gì?", "hi": "là gì?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t738.mp3'});
