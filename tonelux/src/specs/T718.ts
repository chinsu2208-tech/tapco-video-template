import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 718 (ca tự động 09/12/2026) · Quà Tết cho con gái 18 tuổi
const W = "Con gái sắp tròn 18, bạn đã nghĩ tặng con gì dịp Tết này chưa? Món quà con dùng được cả đời là hiểu mình hợp màu nào. Đó là tông da lạnh hay ấm, sáng hay trầm. Ở ToneLux, bọn mình thấy khi con biết điều này, con chọn đồ tự tin hơn hẳn. Thử ngay: đặt tấm vải bạc và vải vàng gần mặt, xem màu nào làm da con tươi hơn. Comment tuổi con, ToneLux gợi ý buổi tư vấn riêng cho con.";

export default v('T718', 24.7, W, [
  {"kind": "full", "s": 0, "e": 4.0, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Quà Tết", "title": "Quà Tết cho\ncon gái tuổi 18", "hi": "tuổi 18", "cover": true},
  {"kind": "full", "s": 4.0, "e": 7.24, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Món quà", "title": "Món quà\ndùng cả đời", "hi": "cả đời"},
  {"kind": "steps", "s": 7.24, "e": 10.28, "tag": "Hiểu mình", "title": "Lạnh hay ấm,\nsáng hay trầm", "hi": "sáng hay trầm", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nnhạt hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 10.28, "e": 14.88, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Ở ToneLux", "title": "Biết mình hợp gì,\nchọn đồ tự tin", "hi": "tự tin"},
  {"kind": "tips", "s": 14.88, "e": 17.3, "tag": "Thử ngay", "title": "Vải bạc hay\nvải vàng?", "hi": "vải vàng?", "items": ["Vải bạc", "Vải vàng"], "cols": ["#c0c0c8", "#d4af37"]},
  {"kind": "full", "s": 17.3, "e": 20.36, "vid": "tlv/lib/s2/canh_16.mp4", "tag": "Đặt gần mặt", "title": "Màu nào làm\nda con tươi hơn?", "hi": "tươi hơn?"},
  {"kind": "end", "s": 20.36, "e": 24.7, "title": "Comment\ntuổi của con", "hi": "tuổi của con", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t718.mp3'});
