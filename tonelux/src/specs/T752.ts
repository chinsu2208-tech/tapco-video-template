import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 752 (ca tự động 16/12/2026) · Chọn màu cho dịp quan trọng trước Tết
const W = "Sắp có dịp quan trọng trước Tết, chị đã biết mặc màu gì chưa? Muốn nổi bật mà vẫn tự nhiên, hãy nhìn tông da trước. Da ấm hợp đỏ gạch, cam đất, vàng mật. Da lạnh hợp đỏ cherry, hồng berry, xanh ngọc. Ở ToneLux, bọn mình luôn chọn tông trước, rồi mới tính đến kiểu dáng. Thử ngay một món đúng tông sát mặt, chị sẽ thấy da sáng hơn. Comment dịp của chị, ToneLux gợi ý gam màu phù hợp.";

export default v('T752', 25.5, W, [
  {"kind": "full", "s": 0, "e": 3.74, "vid": "tlv/new/1016_canh_11.mp4", "tag": "Trước Tết", "title": "Dịp quan trọng,\nmặc màu gì?", "hi": "mặc màu gì?", "cover": true, "ty": 1290},
  {"kind": "full", "s": 3.74, "e": 7.3, "vid": "tlv/new/1016_canh_09.mp4", "tag": "Nổi bật mà tự nhiên", "title": "Nhìn tông da\ntrước tiên", "hi": "tông da", "ty": 1290},
  {"kind": "tips", "s": 7.3, "e": 10.05, "tag": "Da ấm", "title": "Gạch, cam đất,\nvàng mật", "hi": "vàng mật", "items": ["Đỏ gạch", "Cam đất", "Vàng mật"], "cols": ["#a0442c", "#c0622f", "#d9a441"]},
  {"kind": "tips", "s": 10.05, "e": 13.14, "tag": "Da lạnh", "title": "Cherry, berry,\nxanh ngọc", "hi": "xanh ngọc", "items": ["Đỏ cherry", "Hồng berry", "Xanh ngọc"], "cols": ["#a4123f", "#b03a6b", "#1f9e9a"]},
  {"kind": "steps", "s": 13.14, "e": 17.35, "tag": "Ở ToneLux", "title": "Chọn tông trước,\nkiểu dáng sau", "hi": "kiểu dáng sau", "items": ["Tông\nấm hay lạnh", "Độ sáng\nnhạt hay đậm", "Kiểu dáng\nchọn sau cùng"]},
  {"kind": "full", "s": 17.35, "e": 21.41, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Thử ngay", "title": "Một món đúng tông\nsát mặt", "hi": "sát mặt", "line": "da sáng hơn thấy rõ"},
  {"kind": "end", "s": 21.41, "e": 25.5, "title": "Dịp của chị\nlà gì?", "hi": "là gì?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t752.mp3'});
