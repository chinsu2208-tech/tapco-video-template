import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 672 (ca tự động 02/12/2026) · Phân biệt các cặp màu sinh đôi
const W = "Xanh mint hay xanh ngọc, be hay kem, đỏ rượu hay đỏ mận, bạn phân biệt được mấy cặp? Bí quyết là nhìn tông và độ trầm. Mint sáng, nhẹ, hợp mùa xuân. Xanh ngọc đậm và trong hơn, hợp mùa đông. Be ngả vàng ấm, kem sáng mịn hơn. Ở ToneLux, bọn mình hay đặt màu cạnh gương mặt, da sáng hay xỉn đi là biết ngay. Thử một cặp thôi nhé. Comment đáp án và mùa màu của bạn, ToneLux xem giúp bạn.";

export default v('T672', 23.5, W, [
  {"kind": "full", "s": 0, "e": 5.0, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Màu sinh đôi", "title": "Bạn phân biệt\nđược mấy cặp?", "hi": "mấy cặp?", "cover": true},
  {"kind": "full", "s": 5.0, "e": 6.9, "vid": "tlv/lib/s2/canh_08.mp4", "tag": "Bí quyết", "title": "Nhìn tông\nvà độ trầm", "hi": "độ trầm"},
  {"kind": "tips", "s": 6.9, "e": 11.3, "tag": "Cặp 1", "title": "Mint cho Xuân,\nngọc cho Đông", "hi": "ngọc cho Đông", "items": ["Xanh mint", "Xanh ngọc"], "cols": ["#a8e0c8", "#00808a"]},
  {"kind": "tips", "s": 11.3, "e": 13.6, "tag": "Cặp 2", "title": "Be ấm hơn,\nkem sáng mịn", "hi": "kem sáng mịn", "items": ["Be", "Kem"], "cols": ["#d8c3a5", "#f3e9d2"]},
  {"kind": "full", "s": 13.6, "e": 18.0, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Mẹo ToneLux", "title": "Đặt màu\ncạnh gương mặt", "hi": "gương mặt", "line": "da sáng hay xỉn là biết ngay"},
  {"kind": "full", "s": 18.0, "e": 19.8, "vid": "tlv/lib/v2/canh_01.mp4", "tag": "Thử ngay", "title": "Một cặp\nthôi nhé", "hi": "thôi nhé"},
  {"kind": "end", "s": 19.8, "e": 23.5, "title": "Bạn đúng\nmấy cặp?", "hi": "mấy cặp?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t672.mp3'});
