import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 735 (ca tự động 20/12/2026) · Tóc đen mắt đen phải son đậm?
const W = "Tóc đen mắt đen thì phải đánh son đậm, đúng hay sai? Chưa hẳn. Tương phản chỉ là một phần. Tóc đen mắt đen thường có độ tương phản cao, nên son đậm hoặc tươi sẽ cân bằng gương mặt. Còn tóc nâu sáng, tương phản thấp, son trung tính dịu thường hài hòa hơn. Nhưng tông lạnh hay ấm mới quyết định son có hợp da không. Ở ToneLux, bọn mình luôn xét tông da trước, rồi mới tới độ đậm. Thử ngay: chọn son đúng tông, rồi chỉnh đậm nhạt theo tương phản. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T735', 33.03, W, [
  {"kind": "full", "s": 0, "e": 4.25, "tag": "Đúng hay sai?", "title": "Tóc đen mắt đen\nphải son đậm?", "hi": "son đậm?", "cover": true, "vid": "tlv/new/8_canh_01.mp4"},
  {"kind": "hook", "s": 4.25, "e": 6.8, "tag": "Chưa hẳn", "title": "Tương phản chỉ\nlà một phần", "hi": "một phần"},
  {"kind": "full", "s": 6.8, "e": 9.45, "tag": "Tóc đen, mắt đen", "title": "Thường có độ\ntương phản cao", "hi": "tương phản cao", "vid": "tlv/new/8_canh_05.mp4"},
  {"kind": "tips", "s": 9.45, "e": 12.2, "tag": "Tương phản cao", "title": "Son đậm, tươi\ncân gương mặt", "hi": "cân gương mặt", "items": ["Đỏ tươi", "Đỏ mận", "Hồng đậm"], "cols": ["#c4122f", "#5e1a2e", "#b3245c"]},
  {"kind": "full", "s": 12.2, "e": 16.75, "tag": "Tương phản thấp", "title": "Tóc nâu sáng,\nson trung tính", "hi": "son trung tính", "line": "sắc dịu thường hài hòa hơn", "vid": "tlv/new/47_canh_07.mp4"},
  {"kind": "full", "s": 16.75, "e": 20.25, "tag": "Quan trọng hơn", "title": "Ấm hay lạnh\nmới quyết định", "hi": "mới quyết định", "vid": "tlv/lib/v2/canh_10.mp4"},
  {"kind": "steps", "s": 20.25, "e": 24.2, "tag": "Ở ToneLux", "title": "Xét tông trước,\nđộ đậm sau", "hi": "độ đậm sau", "items": ["Tông da\nấm hay lạnh", "Màu son\nđúng tông", "Độ đậm nhạt\ntheo tương phản"]},
  {"kind": "full", "s": 24.2, "e": 27.85, "tag": "Thử ngay", "title": "Đúng tông rồi\nchỉnh đậm nhạt", "hi": "chỉnh đậm nhạt", "vid": "tlv/new/47_canh_09.mp4"},
  {"kind": "end", "s": 27.85, "e": 33.03, "title": "Bạn hợp\nmàu son nào?", "hi": "màu son nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t735.mp3'});
