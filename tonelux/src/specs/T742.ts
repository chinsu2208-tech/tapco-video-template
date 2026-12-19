import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 742 (ca tự động 20/12/2026) · Đánh kem nền đi test màu
const W = "Bạn đang đánh kem nền rồi mới đi test màu? Khoan đã. Lớp nền sai tông sẽ làm da trông ngả sang ấm hoặc lạnh hơn thật, nên kết quả dễ lệch cả mùa màu. Khi test, chuyên gia nhìn tông nền da, độ sáng và độ trầm tự nhiên của bạn. Ở ToneLux, bọn mình luôn ưu tiên test màu mặt mộc. Gợi ý nhỏ: rửa mặt sạch, ngồi gần cửa sổ lấy ánh sáng tự nhiên rồi mới test. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T742', 28.57, W, [
  {"kind": "full", "s": 0, "e": 3.6, "tag": "Khoan đã", "title": "Đánh kem nền\nrồi đi test màu?", "hi": "test màu?", "cover": true, "vid": "tlv/new/29_canh_01.mp4"},
  {"kind": "drape", "s": 3.6, "e": 7.7, "tag": "Lớp nền", "title": "Nền sai tông,\nda ngả màu khác", "hi": "ngả màu khác", "items": ["Mặt mộc", "Nền sai tông"], "cols": ["#c98a5a", "#c98a5a"]},
  {"kind": "full", "s": 7.7, "e": 9.95, "tag": "Hệ quả", "title": "Kết quả lệch\ncả mùa màu", "hi": "cả mùa màu", "vid": "tlv/new/10_canh_12.mp4"},
  {"kind": "steps", "s": 9.95, "e": 15.05, "tag": "Khi test", "title": "Chuyên gia\nnhìn 3 điều", "hi": "3 điều", "items": ["Tông nền da\nấm hay lạnh", "Độ sáng\ntự nhiên", "Độ trầm\ntự nhiên"]},
  {"kind": "full", "s": 15.05, "e": 18.45, "tag": "Ở ToneLux", "title": "Ưu tiên test\nmặt mộc", "hi": "mặt mộc", "vid": "tlv/lib/v2/canh_14.mp4"},
  {"kind": "full", "s": 18.45, "e": 23.85, "tag": "Gợi ý nhỏ", "title": "Rửa mặt, ngồi\ngần cửa sổ", "hi": "gần cửa sổ", "vid": "tlv/new/6_canh_10.mp4"},
  {"kind": "end", "s": 23.85, "e": 28.57, "title": "Bạn hợp\nmàu nào?", "hi": "màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t742.mp3'});
