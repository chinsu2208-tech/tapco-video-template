import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 670 (ca tự động 02/12/2026) · Màu yêu thích khác màu hợp da
const W = "Màu bạn thích mà mặc lên vẫn kém sắc? Đó là vì màu yêu thích và màu hợp da là hai câu hỏi khác nhau. Màu yêu thích đến từ cảm xúc. Màu hợp da phụ thuộc tông lạnh hay ấm, độ sáng và độ trầm của bạn. Ở ToneLux, bọn mình hay chỉ một mẹo nhỏ: đặt màu áo sát cằm, nhìn gương dưới ánh sáng tự nhiên. Da đều màu, rạng hơn là hợp. Da xỉn, lộ quầng thì chưa. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T670', 30.5, W, [
  {"kind": "full", "s": 0, "e": 2.9, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Màu yêu thích", "title": "Thích mà mặc\nvẫn kém sắc?", "hi": "kém sắc?", "cover": true},
  {"kind": "full", "s": 2.9, "e": 7.4, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Sự thật", "title": "Hai câu hỏi\nkhác nhau", "hi": "khác nhau"},
  {"kind": "full", "s": 7.4, "e": 9.7, "vid": "tlv/lib/v2/canh_15.mp4", "tag": "Màu yêu thích", "title": "Đến từ\ncảm xúc", "hi": "cảm xúc"},
  {"kind": "steps", "s": 9.7, "e": 14.3, "tag": "Màu hợp da", "title": "Phụ thuộc\nba điều", "hi": "ba điều", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nsáng hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 14.3, "e": 17.3, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Mẹo ToneLux", "title": "Đặt màu áo\nsát cằm", "hi": "sát cằm"},
  {"kind": "full", "s": 17.3, "e": 20.7, "vid": "tlv/lib/s2/canh_16.mp4", "tag": "Soi gương", "title": "Dưới ánh sáng\ntự nhiên", "hi": "tự nhiên"},
  {"kind": "drape", "s": 20.7, "e": 25.5, "tag": "So nhanh", "title": "Rạng hơn là hợp,\nxỉn là chưa", "hi": "xỉn là chưa", "items": ["Da đều, rạng hơn", "Da xỉn, lộ quầng"], "cols": ["#d9a08b", "#8e9aaf"]},
  {"kind": "end", "s": 25.5, "e": 30.5, "title": "Màu hợp bạn\nlà màu nào?", "hi": "màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t670.mp3'});
