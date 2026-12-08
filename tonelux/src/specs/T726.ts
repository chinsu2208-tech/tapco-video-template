import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 726 (ca tự động 09/12/2026) · Màu áo ngày quan trọng
const W = "Ngày cưới, ngày tốt nghiệp, ngày đầu đi làm. Chị còn nhớ mình mặc màu gì không? Nhìn lại ảnh, có bộ chị thấy da sáng hẳn, có bộ lại hơi xỉn. Đó thường là do tông lạnh hay ấm, và độ sáng, độ trầm của màu có hợp mùa màu của chị hay không. Ở ToneLux, bọn mình hay bảo khách đặt màu lên gần mặt để so sánh. Chị thử với ảnh cũ nhé. Comment ngày quan trọng của chị, ToneLux giúp chị xem màu đó hợp không.";

export default v('T726', 26.4, W, [
  {"kind": "full", "s": 0, "e": 5.24, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Cưới · tốt nghiệp · đi làm", "title": "Ngày quan trọng,\nchị mặc màu gì?", "hi": "màu gì?", "cover": true},
  {"kind": "drape", "s": 5.24, "e": 9.42, "tag": "Nhìn lại ảnh", "title": "Có bộ rạng rỡ,\ncó bộ hơi xỉn", "hi": "hơi xỉn", "items": ["Da sáng hẳn", "Da hơi xỉn"], "cols": ["#c19a6b", "#8e9aaf"]},
  {"kind": "full", "s": 9.42, "e": 12.3, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Vì sao", "title": "Do tông\nlạnh hay ấm", "hi": "lạnh hay ấm"},
  {"kind": "steps", "s": 12.3, "e": 15.72, "tag": "Mùa màu", "title": "Tông, độ sáng,\nđộ trầm", "hi": "độ trầm", "items": ["Tông da\nlạnh hay ấm", "Độ sáng\nnhạt hay đậm", "Độ trầm\nđậm hay dịu"]},
  {"kind": "full", "s": 15.72, "e": 19.4, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Ở ToneLux", "title": "Đặt màu gần mặt\nđể so sánh", "hi": "so sánh"},
  {"kind": "full", "s": 19.4, "e": 21.22, "vid": "tlv/lib/v2/canh_17.mp4", "tag": "Thử ngay", "title": "Thử với\nảnh cũ nhé", "hi": "ảnh cũ"},
  {"kind": "end", "s": 21.22, "e": 26.4, "title": "Màu ngày ấy\ncó hợp chị?", "hi": "có hợp chị?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t726.mp3'});
