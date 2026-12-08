import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 722 (ca tự động 09/12/2026) · Dọn tủ đồ cuối năm
const W = "Tủ đầy mà sáng nào cũng không biết mặc gì? Dọn tủ đồ cuối năm theo bảng màu cá nhân nhé. Món cùng tông và độ trầm với bạn thì giữ. Món đúng tông nhưng sai độ sáng thì phối lại, đặt gần mặt bằng áo trung gian. Ở ToneLux, bọn mình thấy món nào làm da xỉn đi thì nên chia tay. Thử ngay: lôi ra ba món hay mặc nhất, áp sát mặt dưới ánh sáng tự nhiên. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T722', 27.6, W, [
  {"kind": "full", "s": 0, "e": 2.96, "vid": "tlv/lib/s2/canh_15.mp4", "tag": "Dọn tủ cuối năm", "title": "Tủ đầy mà\nvẫn thiếu đồ?", "hi": "thiếu đồ?", "cover": true},
  {"kind": "full", "s": 2.96, "e": 5.72, "vid": "tlv/lib/s2/canh_08.mp4", "tag": "Cách dọn", "title": "Dọn tủ theo\nbảng màu riêng", "hi": "bảng màu riêng"},
  {"kind": "steps", "s": 5.72, "e": 10.9, "tag": "3 nhóm", "title": "Giữ, phối lại,\nchia tay", "hi": "chia tay", "items": ["Giữ\ncùng tông, độ trầm", "Phối lại\nlệch độ sáng", "Chia tay\nlàm da xỉn"]},
  {"kind": "full", "s": 10.9, "e": 13.64, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Áo trung gian", "title": "Lệch độ sáng\nthì phối lại", "hi": "phối lại"},
  {"kind": "drape", "s": 13.64, "e": 18.12, "tag": "Ở ToneLux", "title": "Da xỉn đi\nthì chia tay", "hi": "chia tay", "items": ["Giữ: da sáng", "Bỏ: da xỉn"], "cols": ["#c19a6b", "#8e9aaf"]},
  {"kind": "full", "s": 18.12, "e": 22.76, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Thử ngay", "title": "Ba món hay mặc,\náp sát mặt", "hi": "áp sát mặt"},
  {"kind": "end", "s": 22.76, "e": 27.6, "title": "Tủ đồ\nđúng màu bạn", "hi": "đúng màu bạn", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t722.mp3'});
