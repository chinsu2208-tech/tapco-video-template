import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 675 (ca tự động 02/12/2026) · Một thỏi son cho cả kỳ Tết
const W = "Chỉ được mang một thỏi son đi chơi Tết, chị chọn sắc nào? Đừng chọn theo màu hot. Hãy nhìn tông lạnh hay ấm của da trước. Da ấm hợp cam đào, đỏ gạch. Da lạnh hợp hồng mận, đỏ cherry. Ở ToneLux, bọn mình thường chọn một sắc vừa tông, vừa độ sáng, để lên ảnh đều đẹp. Cứ thử cạnh má khi ra ánh sáng tự nhiên. Comment sắc son của bạn, ToneLux nhận xét có hợp mùa màu không.";

export default v('T675', 26.1, W, [
  {"kind": "full", "s": 0, "e": 4.1, "vid": "tlv/lib/v2/canh_05.mp4", "tag": "Son Tết", "title": "Một thỏi son\ncho cả kỳ Tết", "hi": "cả kỳ Tết", "cover": true},
  {"kind": "full", "s": 4.1, "e": 8.2, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Đừng theo màu hot", "title": "Nhìn tông da\ntrước đã", "hi": "trước đã"},
  {"kind": "tips", "s": 8.2, "e": 13.0, "tag": "Ấm & lạnh", "title": "Da ấm cam đào,\nda lạnh hồng mận", "hi": "hồng mận", "items": ["Cam đào", "Đỏ gạch", "Hồng mận", "Đỏ cherry"], "cols": ["#f08a6c", "#b5432f", "#a3456b", "#c2183a"]},
  {"kind": "full", "s": 13.0, "e": 15.2, "vid": "tlv/lib/v2/canh_13.mp4", "tag": "Ở ToneLux", "title": "Chọn một sắc\nvừa tông", "hi": "vừa tông"},
  {"kind": "steps", "s": 15.2, "e": 18.5, "tag": "Một thỏi đủ dùng", "title": "Lên ảnh\nđều đẹp", "hi": "đều đẹp", "items": ["Đúng tông\nlạnh hay ấm", "Đúng độ sáng\nsáng hay đậm", "Lên ảnh\nđều đẹp"]},
  {"kind": "full", "s": 18.5, "e": 21.1, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Thử ngay", "title": "Cạnh má, dưới\nánh sáng ngày", "hi": "ánh sáng ngày"},
  {"kind": "end", "s": 21.1, "e": 26.1, "title": "Son Tết của bạn\nhợp mùa nào?", "hi": "hợp mùa nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t675.mp3'});
