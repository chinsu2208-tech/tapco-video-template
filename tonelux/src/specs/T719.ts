import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 719 (ca tự động 09/12/2026) · Quà tặng đối tác cuối năm
const W = "Sắp chọn quà tặng đối tác cuối năm mà sợ giống mọi giỏ quà khác? Thử tặng một buổi tư vấn màu sắc cá nhân. Cốt lõi là tông lạnh hay ấm, sáng hay trầm, mỗi người có dải màu riêng giúp da sáng và thần thái rõ hơn. Ở ToneLux, bọn mình thường thấy người nhận nhớ rất lâu vì quà này dành riêng cho họ. Gợi ý nhỏ: tặng kèm thiệp ghi tên người nhận. Comment tên đối tác, ToneLux giúp bạn chọn quà hợp tông.";

export default v('T719', 29.9, W, [
  {"kind": "full", "s": 0, "e": 5.08, "vid": "tlv/lib/s2/canh_13.mp4", "tag": "Quà cuối năm", "title": "Quà đối tác\nkhông bị quên", "hi": "không bị quên", "cover": true},
  {"kind": "full", "s": 5.08, "e": 8.58, "vid": "tlv/lib/s2/canh_12.mp4", "tag": "Gợi ý", "title": "Tặng một buổi\ntư vấn màu", "hi": "tư vấn màu"},
  {"kind": "steps", "s": 8.58, "e": 11.88, "tag": "Cốt lõi", "title": "Lạnh hay ấm,\nsáng hay trầm", "hi": "sáng hay trầm", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nnhạt hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 11.88, "e": 16.24, "vid": "tlv/lib/s2/canh_17.mp4", "tag": "Dải màu riêng", "title": "Da sáng hơn,\nthần thái rõ hơn", "hi": "rõ hơn"},
  {"kind": "full", "s": 16.24, "e": 21.9, "vid": "tlv/lib/s2/canh_11.mp4", "tag": "Ở ToneLux", "title": "Quà dành\nriêng cho họ", "hi": "riêng cho họ"},
  {"kind": "hook", "s": 21.9, "e": 24.96, "tag": "Gợi ý nhỏ", "title": "Kèm thiệp\nghi tên người nhận", "hi": "người nhận"},
  {"kind": "end", "s": 24.96, "e": 29.9, "title": "Comment\ntên đối tác", "hi": "tên đối tác", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t719.mp3'});
