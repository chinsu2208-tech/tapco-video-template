import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 711 (ca tự động 14/12/2026) · Màu sắc cho người tuổi 60
const W = "Bà nội, bà ngoại của bạn từng rạng rỡ nhất trong màu nào? Tuổi 60, da thường sáng hơn và dịu hơn, nên màu quá đen hay quá xám dễ làm gương mặt mệt đi. Cốt lõi là tông ấm hay lạnh. Tông ấm hợp be, cam đào, xanh rêu. Tông lạnh hợp hồng phấn, xanh lam, tím nhạt. Ở ToneLux, bọn mình hay chỉ một cách đơn giản: đặt màu áo sát cằm, thấy da sáng khỏe là đúng. Chia sẻ ảnh kỷ niệm của bà đi, ToneLux cùng bạn xem bà hợp màu nào.";

export default v('T711', 31.42, W, [
  {"kind": "full", "s": 0, "e": 3.78, "vid": "tlv/new/23_canh_05.mp4", "tag": "Tuổi 60 rạng rỡ", "title": "Bà từng rạng rỡ\nnhất màu nào?", "hi": "màu nào?", "ty": 1300, "cover": true},
  {"kind": "full", "s": 3.78, "e": 10.82, "vid": "tlv/new/23_canh_08.mp4", "tag": "Tuổi 60", "title": "Màu quá đen\ndễ làm mặt mệt", "hi": "mặt mệt", "ty": 1300, "line": "da sáng và dịu hơn theo tuổi"},
  {"kind": "full", "s": 10.82, "e": 13.14, "vid": "tlv/lib/s2/canh_14.mp4", "tag": "Cốt lõi", "title": "Tông ấm\nhay tông lạnh?", "hi": "tông lạnh?"},
  {"kind": "tips", "s": 13.14, "e": 16.08, "tag": "Tông ấm", "title": "Tông ấm:\nbe, cam đào, rêu", "hi": "be, cam đào, rêu", "items": ["Be", "Cam đào", "Xanh rêu"], "cols": ["#d8c3a5", "#f0a382", "#5f6b3a"]},
  {"kind": "tips", "s": 16.08, "e": 19.44, "tag": "Tông lạnh", "title": "Tông lạnh:\nhồng, lam, tím", "hi": "hồng, lam, tím", "items": ["Hồng phấn", "Xanh lam", "Tím nhạt"], "cols": ["#f2c6d0", "#6a8fc7", "#b9a7d6"]},
  {"kind": "full", "s": 19.44, "e": 24.88, "vid": "tlv/new/05_canh_03.mp4", "tag": "Ở ToneLux", "title": "Đặt màu áo\nsát cằm", "hi": "sát cằm", "ty": 1300, "line": "da sáng khỏe là đúng màu"},
  {"kind": "end", "s": 24.88, "e": 31.42, "title": "Bà hợp\nmàu nào?", "hi": "màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t711.mp3'});
