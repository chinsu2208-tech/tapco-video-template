import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 669 (ca tự động 02/12/2026) · Son dưỡng hồng baby cũng cần đúng tông
const W = "Cùng son dưỡng hồng baby, sao môi bạn thì tươi, môi bạn mình lại thâm xỉn. Vì hồng baby cũng có nền lạnh hoặc ấm. Da tông lạnh hợp hồng pha chút tím, da tông ấm hợp hồng pha cam hoặc đào. Sai nền là màu bị lệch, môi nhìn xỉn hơn. Ở ToneLux, bọn mình hay bảo khách soi cổ tay trước. Gân xanh tím thường là tông lạnh, xanh lá thường là tông ấm. Thử một thỏi đúng nền xem sao. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T669', 32.1, W, [
  {"kind": "full", "s": 0, "e": 5.5, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Son dưỡng", "title": "Cùng hồng baby,\nsao môi khác nhau?", "hi": "khác nhau?", "cover": true},
  {"kind": "full", "s": 5.5, "e": 8.8, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Lý do", "title": "Hồng cũng có\nnền lạnh, ấm", "hi": "lạnh, ấm"},
  {"kind": "tips", "s": 8.8, "e": 14.3, "tag": "Chọn theo nền", "title": "Lạnh hợp hồng tím,\nấm hợp cam đào", "hi": "cam đào", "items": ["Hồng tím", "Hồng cam", "Hồng đào"], "cols": ["#c0729c", "#e9876a", "#f2a98a"]},
  {"kind": "drape", "s": 14.3, "e": 17.7, "tag": "So nhanh", "title": "Sai nền là\nmôi xỉn hơn", "hi": "xỉn hơn", "items": ["Đúng nền: môi tươi", "Sai nền: môi xỉn"], "cols": ["#d987a0", "#b07a6a"]},
  {"kind": "full", "s": 17.7, "e": 21.2, "vid": "tlv/lib/v2/canh_13.mp4", "tag": "Mẹo ToneLux", "title": "Soi cổ tay\ntrước tiên", "hi": "trước tiên"},
  {"kind": "full", "s": 21.2, "e": 25.2, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Đọc màu gân", "title": "Xanh tím: lạnh,\nxanh lá: ấm", "hi": "xanh lá: ấm"},
  {"kind": "full", "s": 25.2, "e": 27.4, "vid": "tlv/lib/v2/canh_04.mp4", "tag": "Thử ngay", "title": "Một thỏi\nđúng nền", "hi": "đúng nền"},
  {"kind": "end", "s": 27.4, "e": 32.1, "title": "Môi bạn hợp\nhồng nào?", "hi": "hồng nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t669.mp3'});
