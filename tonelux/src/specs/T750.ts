import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 750 (ca tự động 16/12/2026) · Mặc sai màu bị hỏi ốm
const W = "Mặc màu này bị hỏi dạo này ốm à? Không phải ốm đâu, có thể là sai undertone. Da tông ấm mà mặc xám lạnh hay xanh băng, da dễ xỉn, nhìn như thiếu ngủ. Da tông lạnh mặc cam đất, vàng mù tạt cũng bị vậy. Ở ToneLux, bọn mình thường nhờ bạn áp thử hai màu sát mặt, màu nào da sáng hơn là màu hợp. Comment màu từng bị hỏi ốm, ToneLux đoán undertone giúp bạn.";

export default v('T750', 23.7, W, [
  {"kind": "full", "s": 0, "e": 2.45, "vid": "tlv/new/1010_canh_11.mp4", "tag": "Mặc sai màu", "title": "Bị hỏi\ndạo này ốm à?", "hi": "ốm à?", "cover": true, "ty": 1290},
  {"kind": "full", "s": 2.45, "e": 5.13, "vid": "tlv/new/1016_canh_05.mp4", "tag": "Không ốm đâu", "title": "Có thể là\nsai undertone", "hi": "sai undertone", "ty": 1290},
  {"kind": "drape", "s": 5.13, "e": 10.13, "tag": "Da tông ấm", "title": "Da ấm mặc\nmàu lạnh", "hi": "màu lạnh", "items": ["Kem ấm: da tươi", "Xanh băng: da xỉn"], "cols": ["#efe0c2", "#bcd4e6"]},
  {"kind": "drape", "s": 10.13, "e": 13.24, "tag": "Da tông lạnh", "title": "Da lạnh mặc\ncam đất", "hi": "cam đất", "items": ["Hồng lạnh: da sáng", "Mù tạt: da xỉn"], "cols": ["#d995a8", "#c9a227"]},
  {"kind": "full", "s": 13.24, "e": 16.2, "vid": "tlv/lib/v2/canh_11.mp4", "tag": "Ở ToneLux", "title": "Áp thử hai màu\nsát mặt", "hi": "sát mặt"},
  {"kind": "full", "s": 16.2, "e": 19.13, "vid": "tlv/new/1014_canh_07.mp4", "tag": "So sánh", "title": "Da sáng hơn\nlà màu hợp", "hi": "màu hợp", "ty": 1290},
  {"kind": "end", "s": 19.13, "e": 23.7, "title": "Màu nào từng\nbị hỏi ốm?", "hi": "bị hỏi ốm?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t750.mp3'});
