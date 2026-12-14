import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 714 (ca tự động 14/12/2026) · Makeup đậm không cứu áo sai màu
const W = "Bạn nghĩ cứ trang điểm đậm là cứu được chiếc áo sai màu? Ngược lại đấy. Áo lệch tông với da, bạn đánh phấn dày thêm, mặt càng tách khỏi áo, nhìn như hai người khác nhau. Vấn đề nằm ở tông lạnh hay ấm, không nằm ở độ dày lớp nền. Ở ToneLux, bọn mình thường cho khách thử áo trước, rồi mới chọn son phấn. Bạn thử luôn nhé, đặt vải sát cằm dưới ánh sáng ban ngày, xem da sáng lên hay xỉn đi. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T714', 28.52, W, [
  {"kind": "full", "s": 0, "e": 3.22, "vid": "tlv/lib/v2/canh_01.mp4", "tag": "Lầm tưởng", "title": "Makeup đậm cứu\náo sai màu?", "hi": "áo sai màu?", "cover": true},
  {"kind": "full", "s": 3.22, "e": 7.5, "vid": "tlv/new/05_canh_05.mp4", "tag": "Ngược lại đấy", "title": "Phấn càng dày,\nmặt càng tách áo", "hi": "tách áo", "ty": 1300},
  {"kind": "hook", "s": 7.5, "e": 10.82, "tag": "Lệch tông", "title": "Như hai người\nkhác nhau", "hi": "hai người"},
  {"kind": "drape", "s": 10.82, "e": 13.74, "tag": "Gốc vấn đề", "title": "Tông lạnh\nhay tông ấm", "hi": "tông ấm", "items": ["Đúng tông da", "Lệch tông da"], "cols": ["#c19a6b", "#8e9aaf"]},
  {"kind": "full", "s": 13.74, "e": 18.06, "vid": "tlv/new/03_canh_08.mp4", "tag": "Ở ToneLux", "title": "Thử áo trước,\nson phấn sau", "hi": "son phấn sau", "ty": 1300},
  {"kind": "full", "s": 18.06, "e": 23.36, "vid": "tlv/new/24_canh_02.mp4", "tag": "Thử luôn", "title": "Vải sát cằm,\ndưới ánh sáng ngày", "hi": "ánh sáng ngày", "ty": 1300, "line": "da sáng lên hay xỉn đi"},
  {"kind": "end", "s": 23.36, "e": 28.52, "title": "Áo bạn\nđúng tông chưa?", "hi": "đúng tông chưa?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t714.mp3'});
