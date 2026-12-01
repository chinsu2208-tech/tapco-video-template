import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 676 (ca tự động 02/12/2026) · Thử drape màu cùng mẹ, chị gái
const W = "Bạn có muốn thấy mẹ hoặc chị gái rạng rỡ nhất không? Cùng nhau thử drape màu nhé. Mỗi người có một nhóm màu riêng, tùy tông da lạnh hay ấm, sáng hay trầm. Đúng màu, da trông đều và khỏe hơn. Sai màu, gương mặt dễ xỉn đi. Ở ToneLux, bọn mình thường thấy hai người nhìn nhau và bật cười khi tìm ra màu hợp. Thử ngay: đặt hai tấm vải, một ấm một lạnh, cạnh mặt rồi so sánh. Comment tên người thân, ToneLux giúp bạn chọn màu hợp.";

export default v('T676', 31.1, W, [
  {"kind": "full", "s": 0, "e": 3.2, "vid": "tlv/lib/v2/canh_19.mp4", "tag": "Cùng người thân", "title": "Mẹ, chị gái\nrạng rỡ nhất", "hi": "rạng rỡ nhất", "cover": true},
  {"kind": "full", "s": 3.2, "e": 5.3, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Cùng nhau", "title": "Thử drape màu\nnhé", "hi": "drape màu"},
  {"kind": "steps", "s": 5.3, "e": 10.0, "tag": "Nhóm màu riêng", "title": "Mỗi người\nmột nhóm màu", "hi": "một nhóm màu", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nsáng hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "drape", "s": 10.0, "e": 15.7, "tag": "So nhanh", "title": "Đúng màu,\nda khỏe hơn", "hi": "da khỏe hơn", "items": ["Da đều, khỏe hơn", "Mặt dễ xỉn đi"], "cols": ["#c97b84", "#8f8a5a"]},
  {"kind": "full", "s": 15.7, "e": 21.1, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Ở ToneLux", "title": "Nhìn nhau\nvà bật cười", "hi": "bật cười", "line": "khi tìm ra màu hợp"},
  {"kind": "full", "s": 21.1, "e": 25.7, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Thử ngay", "title": "Một ấm, một lạnh\ncạnh gương mặt", "hi": "cạnh gương mặt"},
  {"kind": "end", "s": 25.7, "e": 31.1, "title": "Người thân bạn\nhợp màu nào?", "hi": "hợp màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t676.mp3'});
