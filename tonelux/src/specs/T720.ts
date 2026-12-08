import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 720 (ca tự động 09/12/2026) · Chị em ruột khác mùa màu
const W = "Chị em ruột mà người hợp màu hồng, người hợp màu cam? Bình thường đấy. Di truyền chỉ cho bạn nền da, tóc, mắt, nhưng mỗi người một tổ hợp khác. Tông lạnh hay ấm, độ sáng, độ trầm, đều có thể lệch nhau. Ở ToneLux, bọn mình thường thấy chị em cùng nhà nhưng khác mùa màu. Vì vậy đừng mượn bảng màu của mẹ hay chị. Hãy thử từng màu sát mặt dưới ánh sáng tự nhiên. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T720', 25.9, W, [
  {"kind": "full", "s": 0, "e": 2.2, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Chị em ruột", "title": "Chị em ruột,\nkhác mùa màu", "hi": "khác mùa màu", "cover": true},
  {"kind": "tips", "s": 2.2, "e": 4.22, "tag": "Bình thường thôi", "title": "Người hợp hồng,\nngười hợp cam", "hi": "người hợp cam", "items": ["Hồng", "Cam"], "cols": ["#e8a0b4", "#f08a4b"]},
  {"kind": "full", "s": 4.22, "e": 8.48, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Di truyền", "title": "Da, tóc, mắt:\nmỗi người một kiểu", "hi": "một kiểu"},
  {"kind": "steps", "s": 8.48, "e": 12.26, "tag": "Có thể lệch", "title": "Ba tiêu chí\ncó thể lệch", "hi": "có thể lệch", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nnhạt hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 12.26, "e": 16.2, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Ở ToneLux", "title": "Cùng nhà,\nkhác mùa màu", "hi": "khác mùa màu"},
  {"kind": "seasons", "s": 16.2, "e": 18.66, "tag": "Lưu ý", "title": "Đừng mượn\nbảng màu của chị", "hi": "của chị"},
  {"kind": "full", "s": 18.66, "e": 21.28, "vid": "tlv/lib/s2/canh_16.mp4", "tag": "Thử ngay", "title": "Thử sát mặt,\nánh sáng tự nhiên", "hi": "tự nhiên"},
  {"kind": "end", "s": 21.28, "e": 25.9, "title": "Bạn hợp\nmùa màu nào?", "hi": "mùa màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t720.mp3'});
