import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 715 (ca tự động 14/12/2026) · Màu của năm 2027
const W = "Màu của năm 2027 không nằm trong bảng màu của bạn? Đừng vội bỏ qua. Màu nào cũng có tông ấm hoặc lạnh, sáng hoặc trầm, nên có thể chỉnh lại cho hợp da. Ở ToneLux, bọn mình hay chỉ cách này: để màu ấy ở xa mặt, như quần, váy, túi, giày. Còn sát mặt thì giữ màu hợp tông của bạn. Thử ngay hôm nay nhé. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T715', 27.46, W, [
  {"kind": "full", "s": 0, "e": 4.84, "vid": "tlv/new/08_canh_03.mp4", "tag": "Màu của năm", "title": "Màu của năm 2027\nkhông hợp bạn?", "hi": "không hợp bạn?", "ty": 1300, "cover": true},
  {"kind": "steps", "s": 4.84, "e": 10.54, "tag": "Đừng vội bỏ qua", "title": "Màu nào cũng\nchỉnh được", "hi": "chỉnh được", "items": ["Tông\nấm hay lạnh", "Độ sáng\nsáng hay trầm", "Hợp da\nchỉnh sắc độ"]},
  {"kind": "full", "s": 10.54, "e": 13.46, "vid": "tlv/lib/v2/canh_19.mp4", "tag": "Ở ToneLux", "title": "Một mẹo\nphối đơn giản", "hi": "đơn giản"},
  {"kind": "full", "s": 13.46, "e": 17.88, "vid": "tlv/new/06_canh_07.mp4", "tag": "Xa mặt", "title": "Quần, váy,\ntúi, giày", "hi": "túi, giày", "ty": 1300, "line": "đặt màu xu hướng xa gương mặt"},
  {"kind": "drape", "s": 17.88, "e": 20.72, "tag": "Sát mặt", "title": "Sát mặt: giữ\nmàu hợp tông", "hi": "màu hợp tông", "items": ["Sát mặt: hợp tông", "Sát mặt: lệch tông"], "cols": ["#c19a6b", "#8e9aaf"]},
  {"kind": "full", "s": 20.72, "e": 22.96, "vid": "tlv/new/07_canh_04.mp4", "tag": "Thử ngay", "title": "Thử ngay\nhôm nay", "hi": "hôm nay", "ty": 1300},
  {"kind": "end", "s": 22.96, "e": 27.46, "title": "Màu nào\nhợp tông bạn?", "hi": "hợp tông bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t715.mp3'});
