import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 744 (ca tự động 16/12/2026) · Da ửng đỏ và undertone
const W = "Da hay ửng đỏ quanh mũi và má, bạn đã vội nghĩ mình undertone lạnh? Khoan đã. Đó thường chỉ là sắc đỏ bề mặt, do mạch máu hoặc kích ứng. Undertone thật nằm ở nền da bên dưới. Ở ToneLux, bọn mình hay nhìn vùng da ít đỏ như cổ hoặc mặt trong cánh tay. Thử soi ở đó dưới ánh sáng tự nhiên. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T744', 24.4, W, [
  {"kind": "full", "s": 0, "e": 5.1, "vid": "tlv/new/1014_canh_11.mp4", "tag": "Da ửng đỏ", "title": "Da ửng đỏ là\nundertone lạnh?", "hi": "undertone lạnh?", "cover": true, "ty": 1290},
  {"kind": "hook", "s": 5.1, "e": 6.9, "tag": "Khoan đã", "title": "Chưa chắc\nlà lạnh đâu", "hi": "lạnh"},
  {"kind": "tips", "s": 6.9, "e": 9.64, "tag": "Sắc đỏ bề mặt", "title": "Đỏ bề mặt\ndo đâu?", "hi": "do đâu?", "items": ["Mạch máu", "Kích ứng"], "cols": ["#c94c4c", "#e58a7f"]},
  {"kind": "full", "s": 9.64, "e": 12.25, "vid": "tlv/new/1014_canh_03.mp4", "tag": "Undertone thật", "title": "Nằm ở nền da\nbên dưới", "hi": "nền da", "ty": 1290},
  {"kind": "full", "s": 12.25, "e": 17.06, "vid": "tlv/new/1016_canh_07.mp4", "tag": "Ở ToneLux", "title": "Soi vùng da\nít đỏ", "hi": "ít đỏ", "ty": 1290},
  {"kind": "full", "s": 17.06, "e": 19.64, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Thử ngay", "title": "Soi dưới\nánh sáng tự nhiên", "hi": "ánh sáng tự nhiên"},
  {"kind": "end", "s": 19.64, "e": 24.4, "title": "Bạn hợp\nmàu nào?", "hi": "màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t744.mp3'});
