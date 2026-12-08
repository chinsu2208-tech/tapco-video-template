import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 723 (ca tự động 09/12/2026) · May vest: chọn màu vải trước
const W = "Sắp đặt may vest hay sơ mi đón năm mới? Khoan lấy số đo đã. Chọn màu vải trước. Tông da ấm hợp các gam như be, nâu, olive. Tông da lạnh hợp xanh navy, xám lạnh, trắng tinh. Cùng một kiểu dáng, đúng màu thì da sáng và khí sắc tươi hơn. Ở ToneLux, bọn mình luôn xác định bảng màu cá nhân trước khi chọn vải may đo. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T723', 28.1, W, [
  {"kind": "full", "s": 0, "e": 4.78, "vid": "tlv/lib/s2/canh_11.mp4", "tag": "May đo năm mới", "title": "Khoan lấy\nsố đo đã", "hi": "số đo", "cover": true},
  {"kind": "full", "s": 4.78, "e": 6.88, "vid": "tlv/lib/s2/canh_02.mp4", "tag": "Bước đầu", "title": "Chọn màu vải\ntrước tiên", "hi": "trước tiên"},
  {"kind": "tips", "s": 6.88, "e": 11.12, "tag": "Da ấm", "title": "Da ấm:\nbe, nâu, olive", "hi": "be, nâu, olive", "items": ["Be", "Nâu", "Olive"], "cols": ["#d8c3a5", "#8a5a3b", "#6b7f3a"]},
  {"kind": "tips", "s": 11.12, "e": 14.04, "tag": "Da lạnh", "title": "Da lạnh:\nnavy, xám, trắng", "hi": "navy, xám, trắng", "items": ["Xanh navy", "Xám lạnh", "Trắng tinh"], "cols": ["#1b2a49", "#9aa3ad", "#f8f8f6"]},
  {"kind": "drape", "s": 14.04, "e": 18.64, "tag": "Cùng kiểu dáng", "title": "Đúng màu,\nda sáng hơn", "hi": "da sáng hơn", "items": ["Đúng tông: da sáng", "Lệch tông: da xỉn"], "cols": ["#1b2a49", "#c9a24a"]},
  {"kind": "full", "s": 18.64, "e": 23.44, "vid": "tlv/lib/s2/canh_05.mp4", "tag": "Ở ToneLux", "title": "Bảng màu trước,\nvải may đo sau", "hi": "vải may đo sau"},
  {"kind": "end", "s": 23.44, "e": 28.1, "title": "Bạn hợp\nmàu vải nào?", "hi": "màu vải nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t723.mp3'});
