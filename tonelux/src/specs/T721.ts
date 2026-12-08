import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 721 (ca tự động 09/12/2026) · Uniform dressing từ bảng màu
const W = "Sáng nào cũng đứng trước tủ đồ mà chưa biết mặc gì? Uniform dressing là cách giải quyết. Bạn chọn một công thức cố định từ bảng màu của mình. Gồm một màu nền trung tính, một màu chủ đạo hợp tông, một màu nhấn. Ở ToneLux, bọn mình thường xác định tông lạnh hay ấm, độ sáng và độ trầm của da trước. Từ đó chọn màu nền cho đúng. Thử ngay hôm nay: chọn một màu chủ đạo và lặp lại nó trong tuần. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T721', 31.1, W, [
  {"kind": "full", "s": 0, "e": 4.28, "vid": "tlv/lib/s2/canh_07.mp4", "tag": "Uniform dressing", "title": "Sáng nào cũng\nđắn đo mặc gì?", "hi": "mặc gì?", "cover": true},
  {"kind": "hook", "s": 4.28, "e": 6.9, "tag": "Cách giải quyết", "title": "Uniform\ndressing", "hi": "dressing"},
  {"kind": "full", "s": 6.9, "e": 9.86, "vid": "tlv/lib/v2/canh_18.mp4", "tag": "Công thức", "title": "Một công thức\ntừ bảng màu", "hi": "bảng màu"},
  {"kind": "tips", "s": 9.86, "e": 14.66, "tag": "Công thức 3 màu", "title": "Nền, chủ đạo\nvà màu nhấn", "hi": "màu nhấn", "items": ["Nền trung tính", "Màu chủ đạo", "Màu nhấn"], "cols": ["#d8cfc4", "#1b2a49", "#b03a48"]},
  {"kind": "full", "s": 14.66, "e": 20.56, "vid": "tlv/lib/s2/canh_13.mp4", "tag": "Ở ToneLux", "title": "Xác định\ntông da trước", "hi": "tông da"},
  {"kind": "full", "s": 20.56, "e": 22.54, "vid": "tlv/lib/s2/canh_08.mp4", "tag": "Từ đó", "title": "Rồi chọn\nmàu nền đúng", "hi": "màu nền"},
  {"kind": "full", "s": 22.54, "e": 27.38, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Thử ngay", "title": "Một màu chủ đạo\ncả tuần", "hi": "cả tuần"},
  {"kind": "end", "s": 27.38, "e": 31.1, "title": "Công thức\ncủa bạn?", "hi": "của bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t721.mp3'});
