import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 748 (ca tự động 16/12/2026) · Màu áo đi làm lại sau thai sản
const W = "Đi làm lại sau nghỉ thai sản, soi gương thấy da sạm, quầng thâm. Chị ơi, đừng vội đổ tại da. Thường là do màu áo. Da mệt thì tránh màu xám tro hoặc be nhạt, chúng hút sáng khỏi mặt. Ở ToneLux, bọn mình hay chỉ chị chọn màu cùng tông với da, sáng vừa phải, rõ ràng. Thử ngay áo màu coral dịu hoặc xanh ngọc nếu da ấm hoặc lạnh tương ứng. Comment tone da của chị, ToneLux giúp chị xem hợp màu nào.";

export default v('T748', 25.35, W, [
  {"kind": "full", "s": 0, "e": 3.71, "vid": "tlv/new/1010_canh_01.mp4", "tag": "Ngày đầu đi làm lại", "title": "Da sạm,\nquầng thâm?", "hi": "quầng thâm?", "cover": true, "ty": 1290},
  {"kind": "full", "s": 3.71, "e": 5.7, "vid": "tlv/new/1010_canh_02.mp4", "tag": "Chị ơi", "title": "Đừng vội\nđổ tại da", "hi": "đổ tại da", "ty": 1290},
  {"kind": "tips", "s": 5.7, "e": 8.4, "tag": "Thường do màu áo", "title": "Tránh xám tro,\nbe nhạt", "hi": "be nhạt", "items": ["Xám tro", "Be nhạt"], "cols": ["#a3a7ab", "#e6dccb"]},
  {"kind": "full", "s": 8.4, "e": 11.25, "vid": "tlv/lib/s2/canh_10.mp4", "tag": "Da đang mệt", "title": "Màu hút sáng\nkhỏi mặt", "hi": "hút sáng"},
  {"kind": "steps", "s": 11.25, "e": 16.76, "tag": "Ở ToneLux", "title": "Chọn màu\ncùng tông da", "hi": "cùng tông da", "items": ["Cùng tông\nấm hay lạnh như da", "Sáng vừa phải\nkhông quá nhạt", "Rõ ràng\nkhông bệt xỉn"]},
  {"kind": "tips", "s": 16.76, "e": 20.97, "tag": "Thử ngay", "title": "Coral dịu\nhay xanh ngọc", "hi": "xanh ngọc", "items": ["Coral dịu · da ấm", "Xanh ngọc · da lạnh"], "cols": ["#f28b72", "#1f9e9a"]},
  {"kind": "end", "s": 20.97, "e": 25.35, "title": "Chị hợp\nmàu nào?", "hi": "màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t748.mp3'});
