import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 724 (ca tự động 09/12/2026) · Món đồ được khen nhất 2026
const W = "Năm 2026 rồi, món đồ nào được khen nhiều nhất của bạn? Thường đó là chiếc áo có màu hợp tông da. Màu hợp sẽ làm da sáng và đều hơn, mặt có thần hơn. Màu lệch tông thì dễ xỉn, trông mệt. Ở ToneLux, bọn mình thấy áo được khen nhiều thường đúng tông lạnh hoặc ấm, đúng độ sáng, đúng độ trầm với người mặc. Thử ngay: so chiếc áo được khen với chiếc ít ai khen, xem màu nào hợp hơn. Comment ảnh của bạn, ToneLux chỉ vì sao màu đó hợp.";

export default v('T724', 29.8, W, [
  {"kind": "full", "s": 0, "e": 4.48, "vid": "tlv/lib/s2/canh_18.mp4", "tag": "Nhìn lại năm", "title": "Món đồ được\nkhen nhất 2026?", "hi": "2026?", "cover": true},
  {"kind": "full", "s": 4.48, "e": 7.4, "vid": "tlv/lib/v2/canh_13.mp4", "tag": "Thường là", "title": "Chiếc áo màu\nhợp tông da", "hi": "hợp tông da"},
  {"kind": "full", "s": 7.4, "e": 11.26, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Màu hợp", "title": "Da sáng đều,\nmặt có thần", "hi": "có thần"},
  {"kind": "drape", "s": 11.26, "e": 14.32, "tag": "Màu lệch", "title": "Hợp thì sáng,\nlệch thì xỉn", "hi": "lệch thì xỉn", "items": ["Da sáng, có thần", "Da xỉn, trông mệt"], "cols": ["#c19a6b", "#8e9aaf"]},
  {"kind": "steps", "s": 14.32, "e": 18.5, "tag": "Ở ToneLux", "title": "Đúng tông,\nsáng và trầm", "hi": "sáng và trầm", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nnhạt hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 18.5, "e": 21.78, "vid": "tlv/lib/s2/canh_17.mp4", "tag": "Bí mật", "title": "Áo được khen\nthường đúng tông", "hi": "đúng tông"},
  {"kind": "full", "s": 21.78, "e": 25.44, "vid": "tlv/lib/s2/canh_10.mp4", "tag": "Thử ngay", "title": "So áo được khen\nvới áo ít khen", "hi": "áo ít khen"},
  {"kind": "end", "s": 25.44, "e": 29.8, "title": "Khoe ảnh,\nToneLux chỉ vì sao", "hi": "vì sao", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t724.mp3'});
