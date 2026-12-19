import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 734 (ca tự động 20/12/2026) · Quay video CV da xám: sửa từ màu áo
const W = "Quay video CV mà da xám ngoét dưới camera điện thoại? Đừng vội đổ lỗi cho ánh sáng. Màu áo mới là thứ phản chiếu lên da đầu tiên. Áo quá lạnh hoặc quá nhạt sẽ làm da xỉn đi. Ở ToneLux, bọn mình thường chọn màu áo hợp tông ấm lạnh của da trước, rồi mới chỉnh đèn. Gợi ý nhanh: thử áp áo sát cằm trước camera, màu nào da sáng và đều hơn thì chọn màu đó. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T734', 27.99, W, [
  {"kind": "full", "s": 0, "e": 3.85, "tag": "Quay video CV", "title": "Lên hình mà\nda xám ngoét?", "hi": "xám ngoét?", "cover": true, "vid": "tlv/new/42_canh_14.mp4"},
  {"kind": "full", "s": 3.85, "e": 8.7, "tag": "Vì sao", "title": "Đừng vội đổ lỗi\ncho ánh sáng", "hi": "ánh sáng", "line": "màu áo phản chiếu lên da đầu tiên", "vid": "tlv/new/30_canh_06.mp4"},
  {"kind": "tips", "s": 8.7, "e": 11.95, "tag": "Dễ làm da xỉn", "title": "Áo quá lạnh\nhoặc quá nhạt", "hi": "quá nhạt", "items": ["Quá lạnh", "Quá nhạt"], "cols": ["#a9b8d6", "#e9e2d8"]},
  {"kind": "steps", "s": 11.95, "e": 17.65, "tag": "Ở ToneLux", "title": "Chọn áo trước,\nchỉnh đèn sau", "hi": "chỉnh đèn sau", "items": ["Tông da\nấm hay lạnh", "Màu áo\nhợp tông da", "Ánh sáng\nchỉnh sau cùng"]},
  {"kind": "full", "s": 17.65, "e": 20.65, "tag": "Gợi ý nhanh", "title": "Áp áo sát cằm\ntrước camera", "hi": "trước camera", "vid": "tlv/lib/v2/canh_11.mp4"},
  {"kind": "full", "s": 20.65, "e": 23.65, "tag": "So hai màu", "title": "Da sáng, đều\nlà chọn màu đó", "hi": "chọn màu đó", "vid": "tlv/new/42_canh_10.mp4"},
  {"kind": "end", "s": 23.65, "e": 27.99, "title": "Tone da của bạn\nhợp màu nào?", "hi": "hợp màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t734.mp3'});
