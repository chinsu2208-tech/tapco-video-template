import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 677 (ca tự động 02/12/2026) · Quà cuối năm: bảng màu cá nhân
const W = "Cuối năm rồi, bạn đã chọn quà cho chính mình chưa? Tặng bản thân bảng màu cá nhân đi. Cốt lõi là tông da ấm hay lạnh, rồi đến độ sáng và độ trầm. Ở ToneLux, chuyên gia drape từng mảnh vải lên da bạn để thấy ngay màu nào làm da sáng, màu nào làm da xỉn. Mẹo áp dụng ngay: đứng cạnh cửa sổ, áp thử vải bạc và vải vàng gold lên cằm, màu nào da tươi hơn là gợi ý tông của bạn. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T677', 29.1, W, [
  {"kind": "full", "s": 0, "e": 2.9, "vid": "tlv/lib/v2/canh_17.mp4", "tag": "Quà cuối năm", "title": "Quà cho\nchính mình", "hi": "chính mình", "cover": true},
  {"kind": "hook", "s": 2.9, "e": 4.8, "tag": "Gợi ý", "title": "Tặng mình\nbảng màu riêng", "hi": "bảng màu riêng"},
  {"kind": "steps", "s": 4.8, "e": 9.0, "tag": "Cốt lõi", "title": "Ấm hay lạnh,\nsáng hay trầm", "hi": "sáng hay trầm", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nsáng hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 9.0, "e": 12.5, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Ở ToneLux", "title": "Drape từng\nmảnh vải", "hi": "mảnh vải"},
  {"kind": "drape", "s": 12.5, "e": 16.4, "tag": "Thấy ngay", "title": "Màu nào sáng,\nmàu nào xỉn", "hi": "màu nào xỉn", "items": ["Da sáng lên", "Da xỉn đi"], "cols": ["#d4af37", "#8e9aaf"]},
  {"kind": "full", "s": 16.4, "e": 21.4, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Mẹo áp dụng ngay", "title": "Bạc và gold\ncạnh cửa sổ", "hi": "cạnh cửa sổ"},
  {"kind": "tips", "s": 21.4, "e": 24.3, "tag": "Áp lên cằm", "title": "Da tươi hơn là\ngợi ý tông", "hi": "gợi ý tông", "items": ["Bạc", "Vàng gold"], "cols": ["#c0c0c8", "#d4af37"]},
  {"kind": "end", "s": 24.3, "e": 29.1, "title": "Bảng màu\ncủa bạn là gì?", "hi": "là gì?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t677.mp3'});
