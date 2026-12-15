import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 745 (ca tự động 16/12/2026) · Màu áo chụp ảnh Noel
const W = "Ảnh Noel năm ngoái, bạn mặc màu gì? Đỏ rực, xanh rêu hay đen cho chắc ăn? Bí quyết nằm ở tông da. Da tông ấm hợp đỏ cam, xanh rêu, be. Da tông lạnh hợp đỏ cherry, xanh lá đậm, trắng tinh. Mặc lệch tone, da dễ xỉn hơn ảnh bạn bè. Chuyên gia ToneLux hay chỉ một mẹo nhanh: áp thử màu áo sát cằm, da sáng khỏe là đúng tone. Đăng ảnh Noel xuống comment, ToneLux chấm đúng tone hay sai tone cho bạn.";

export default v('T745', 28.3, W, [
  {"kind": "full", "s": 0, "e": 5.6, "vid": "tlv/new/1005_canh_03.mp4", "tag": "Ảnh Noel năm ngoái", "title": "Đỏ, xanh rêu\nhay đen?", "hi": "hay đen?", "cover": true, "ty": 1290},
  {"kind": "hook", "s": 5.6, "e": 7.5, "tag": "Bí quyết", "title": "Bí quyết\nnằm ở tông da", "hi": "tông da"},
  {"kind": "tips", "s": 7.5, "e": 10.25, "tag": "Da tông ấm", "title": "Đỏ cam,\nxanh rêu, be", "hi": "xanh rêu", "items": ["Đỏ cam", "Xanh rêu", "Be"], "cols": ["#d9502f", "#4f5d2f", "#d8c3a5"]},
  {"kind": "tips", "s": 10.25, "e": 13.6, "tag": "Da tông lạnh", "title": "Cherry, lá đậm,\ntrắng tinh", "hi": "trắng tinh", "items": ["Đỏ cherry", "Xanh lá đậm", "Trắng tinh"], "cols": ["#a4123f", "#0b5d3b", "#f8f8f6"]},
  {"kind": "full", "s": 13.6, "e": 16.78, "vid": "tlv/new/1005_canh_04.mp4", "tag": "Mặc lệch tone", "title": "Da dễ xỉn\nhơn ảnh bạn bè", "hi": "dễ xỉn", "ty": 1290},
  {"kind": "full", "s": 16.78, "e": 19.6, "vid": "tlv/new/1010_canh_09.mp4", "tag": "Mẹo nhanh", "title": "Áp màu áo\nsát cằm", "hi": "sát cằm", "ty": 1290},
  {"kind": "full", "s": 19.6, "e": 22.78, "vid": "tlv/lib/s2/canh_16.mp4", "tag": "So sát mặt", "title": "Da sáng khỏe\nlà đúng tone", "hi": "đúng tone"},
  {"kind": "end", "s": 22.78, "e": 28.3, "title": "Ảnh Noel của bạn\nđúng tone chưa?", "hi": "đúng tone chưa?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t745.mp3'});
