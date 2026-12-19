import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 737 (ca tự động 20/12/2026) · Da ngăm đánh son nude nhạt
const W = "Da ngăm, tóc đen mà đánh son nude nhạt, môi biến mất luôn đúng không? Lỗi nằm ở độ tương phản. Da và tóc của bạn đậm, nên khuôn mặt cần màu có độ trầm tương xứng. Son quá nhạt sẽ chìm, mặt như chưa trang điểm. Ở ToneLux, bọn mình hay chỉ chọn nude có độ đậm, như nâu đất, nâu cam hoặc hồng đất. Thử ngay một cây nude trầm hơn bình thường. Comment tone da của bạn, ToneLux giúp bạn chọn son nude hợp màu.";

export default v('T737', 26.0, W, [
  {"kind": "full", "s": 0, "e": 4.45, "tag": "Da ngăm, tóc đen", "title": "Son nude nhạt,\nmôi biến mất?", "hi": "môi biến mất?", "cover": true, "vid": "tlv/new/47_canh_09.mp4"},
  {"kind": "hook", "s": 4.45, "e": 6.3, "tag": "Vì sao", "title": "Lỗi nằm ở\nđộ tương phản", "hi": "độ tương phản"},
  {"kind": "full", "s": 6.3, "e": 10.4, "tag": "Da và tóc đậm", "title": "Cần màu có\nđộ trầm tương xứng", "hi": "độ trầm", "vid": "tlv/new/44_canh_03.mp4"},
  {"kind": "full", "s": 10.4, "e": 13.65, "tag": "Son quá nhạt", "title": "Son sẽ chìm\nvào gương mặt", "hi": "chìm", "line": "như chưa trang điểm", "vid": "tlv/new/47_canh_08.mp4"},
  {"kind": "tips", "s": 13.65, "e": 19.25, "tag": "Ở ToneLux", "title": "Chọn nude\ncó độ đậm", "hi": "có độ đậm", "items": ["Nâu đất", "Nâu cam", "Hồng đất"], "cols": ["#8a5a3b", "#b5653a", "#b5716a"]},
  {"kind": "full", "s": 19.25, "e": 21.2, "tag": "Thử ngay", "title": "Nude trầm hơn\nbình thường", "hi": "trầm hơn", "vid": "tlv/lib/v2/canh_05.mp4"},
  {"kind": "end", "s": 21.2, "e": 26.0, "title": "Son nude nào\nhợp bạn?", "hi": "hợp bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t737.mp3'});
