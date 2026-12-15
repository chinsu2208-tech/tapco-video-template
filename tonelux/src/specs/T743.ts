import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 743 (ca tự động 16/12/2026) · Sắm đồ Tết chọn đỏ theo mùa màu
const W = "Sắp Tết, bạn đang phân vân chọn áo đỏ nào? Cùng là đỏ, nhưng mỗi mùa màu hợp một sắc khác nhau. Tông ấm, sáng như Spring hợp đỏ san hô, nhìn da tươi và rạng rỡ. Tông lạnh, đậm như Winter hợp đỏ ruby, nhìn da sáng và sang. Ở ToneLux, bọn mình luôn cho khách test màu trực tiếp trước khi sắm đồ Tết, để chọn đúng đỏ của mình. Comment tone da của bạn, ToneLux giúp bạn xem hợp đỏ nào.";

export default v('T743', 29.5, W, [
  {"kind": "full", "s": 0, "e": 3.24, "vid": "tlv/new/1010_canh_07.mp4", "tag": "Sắm đồ Tết", "title": "Áo đỏ ngày Tết,\nchọn sắc nào?", "hi": "chọn sắc nào?", "cover": true, "ty": 1290},
  {"kind": "tips", "s": 3.24, "e": 7.16, "tag": "Cùng là đỏ", "title": "Mỗi mùa màu\nmột sắc đỏ", "hi": "một sắc đỏ", "items": ["Đỏ san hô", "Đỏ ruby", "Đỏ gạch", "Đỏ mận"], "cols": ["#f26b5b", "#9b111e", "#a0442c", "#7a2048"]},
  {"kind": "full", "s": 7.16, "e": 12.49, "vid": "tlv/lib/v2/canh_09.mp4", "tag": "Spring · ấm và sáng", "title": "Đỏ san hô\ncho da tươi tắn", "hi": "da tươi tắn"},
  {"kind": "full", "s": 12.49, "e": 17.53, "vid": "tlv/new/1005_canh_05.mp4", "tag": "Winter · lạnh và đậm", "title": "Đỏ ruby\nsáng và sang", "hi": "sáng và sang", "ty": 1290},
  {"kind": "full", "s": 17.53, "e": 20.6, "vid": "tlv/new/1010_canh_04.mp4", "tag": "Ở ToneLux", "title": "Test màu trực tiếp\ntrước khi sắm", "hi": "trước khi sắm", "ty": 1290},
  {"kind": "drape", "s": 20.6, "e": 23.92, "tag": "So nhanh", "title": "Chọn đúng\nsắc đỏ của mình", "hi": "sắc đỏ", "items": ["Da sáng, rạng rỡ", "Da xỉn, kém tươi"], "cols": ["#9b111e", "#e07a5f"]},
  {"kind": "end", "s": 23.92, "e": 29.5, "title": "Bạn hợp\nsắc đỏ nào?", "hi": "sắc đỏ nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t743.mp3'});
