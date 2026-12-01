import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 673 (ca tự động 02/12/2026) · Album ảnh cũ: mẹ rạng rỡ nhất ở màu nào
const W = "Lục lại album ảnh cũ, chị có thấy mẹ rạng rỡ nhất ở một màu nào không? Thường đó là gam hợp với tông da của mẹ. Tông ấm thì da sáng lên với kem, cam đất, nâu caramel. Tông lạnh thì tươi hơn với hồng lạnh, xanh navy, trắng tinh. Ở ToneLux, bọn mình hay bắt đầu từ chính những tấm ảnh cũ như vậy. Chị thử tìm một tấm mẹ cười tươi nhất, rồi nhìn xem màu áo lúc đó ấm hay lạnh. Comment màu áo ấy, ToneLux cùng chị xem vì sao mẹ hợp.";

export default v('T673', 30.9, W, [
  {"kind": "full", "s": 0, "e": 4.9, "vid": "tlv/lib/v2/canh_08.mp4", "tag": "Album của mẹ", "title": "Mẹ rạng rỡ nhất\nở màu nào?", "hi": "màu nào?", "cover": true},
  {"kind": "full", "s": 4.9, "e": 7.4, "vid": "tlv/lib/v2/canh_14.mp4", "tag": "Manh mối", "title": "Thường là gam\nhợp tông da mẹ", "hi": "tông da mẹ"},
  {"kind": "tips", "s": 7.4, "e": 11.8, "tag": "Tông ấm", "title": "Da sáng lên\nvới gam ấm", "hi": "gam ấm", "items": ["Kem", "Cam đất", "Nâu caramel"], "cols": ["#f1e4c8", "#c0673a", "#a0662f"]},
  {"kind": "tips", "s": 11.8, "e": 16.0, "tag": "Tông lạnh", "title": "Tươi hơn\nvới gam lạnh", "hi": "gam lạnh", "items": ["Hồng lạnh", "Xanh navy", "Trắng tinh"], "cols": ["#e3a6bd", "#1b2a49", "#fbfbfd"]},
  {"kind": "full", "s": 16.0, "e": 20.1, "vid": "tlv/lib/v2/canh_13.mp4", "tag": "Ở ToneLux", "title": "Bắt đầu từ\nnhững tấm ảnh cũ", "hi": "ảnh cũ"},
  {"kind": "full", "s": 20.1, "e": 25.6, "vid": "tlv/lib/v2/canh_10.mp4", "tag": "Thử ngay", "title": "Màu áo hôm đó\nấm hay lạnh?", "hi": "ấm hay lạnh?", "line": "tìm tấm mẹ cười tươi nhất"},
  {"kind": "end", "s": 25.6, "e": 30.9, "title": "Mẹ hợp\nmàu áo nào?", "hi": "màu áo nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t673.mp3'});
