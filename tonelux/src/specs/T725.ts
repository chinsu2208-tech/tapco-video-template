import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 725 (ca tự động 09/12/2026) · Màu áo chụp Tết bên hoa
const W = "Chụp Tết bên hoa mà không biết mặc màu gì? Nghe nè. Nền đào hồng thì áo tông ấm trầm như đỏ gạch, kem, xanh rêu sẽ tách nền, nổi bật hẳn. Nền mai vàng thì mùa Thu và Xuân ăn ý với nâu caramel, xanh lá ấm. Mùa Hè và Đông hợp xanh navy, trắng tinh trên nền mai. Ở ToneLux, bọn mình luôn xét tông da trước. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T725', 27.2, W, [
  {"kind": "full", "s": 0, "e": 4.0, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Ảnh Tết", "title": "Chụp Tết bên hoa\nmặc màu gì?", "hi": "mặc màu gì?", "cover": true},
  {"kind": "tips", "s": 4.0, "e": 7.6, "tag": "Nền đào hồng", "title": "Nền đào hồng:\nấm và trầm", "hi": "ấm và trầm", "items": ["Đỏ gạch", "Kem", "Xanh rêu"], "cols": ["#a0442c", "#efe4cf", "#4f5d2f"]},
  {"kind": "full", "s": 7.6, "e": 10.22, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Trên nền đào", "title": "Tách nền,\nnổi bật hẳn", "hi": "nổi bật hẳn"},
  {"kind": "tips", "s": 10.22, "e": 15.28, "tag": "Nền mai vàng", "title": "Mai vàng:\nXuân & Thu", "hi": "Xuân & Thu", "items": ["Nâu caramel", "Xanh lá ấm"], "cols": ["#a86b32", "#6f8f3a"]},
  {"kind": "full", "s": 15.28, "e": 19.52, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Nền mai vàng", "title": "Hạ & Đông:\nnavy, trắng tinh", "hi": "navy, trắng tinh", "line": "nổi bật trên sắc mai vàng"},
  {"kind": "full", "s": 19.52, "e": 22.42, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Ở ToneLux", "title": "Xét tông da\ntrước tiên", "hi": "trước tiên"},
  {"kind": "end", "s": 22.42, "e": 27.2, "title": "Áo Tết nào\nhợp bạn?", "hi": "hợp bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t725.mp3'});
