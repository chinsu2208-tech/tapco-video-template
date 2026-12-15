import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 747 (ca tự động 16/12/2026) · Nhuộm tóc Tết theo undertone
const W = "Nhuộm nâu lạnh đón Tết mà lên hình mặt xám đi một tông? Lỗi nằm ở undertone. Da ấm có ánh vàng, đào, nên màu tóc lạnh ánh xanh tro sẽ kéo da xỉn và thiếu sức sống. Ở ToneLux, bọn mình thường chọn nâu ấm như nâu hạt dẻ, nâu caramel cho da ấm. Mẹo nhanh: kề cổ tay dưới ánh sáng ban ngày, thấy gân xanh lục là nghiêng về ấm. Nhuộm đúng tông, ảnh Tết lên da hơn hẳn. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T747', 27.8, W, [
  {"kind": "full", "s": 0, "e": 3.53, "vid": "tlv/new/1014_canh_01.mp4", "tag": "Nhuộm đón Tết", "title": "Nâu lạnh mà\nmặt xám đi?", "hi": "mặt xám đi?", "cover": true, "ty": 1290},
  {"kind": "hook", "s": 3.53, "e": 5.34, "tag": "Vì sao", "title": "Lỗi nằm\nở undertone", "hi": "undertone"},
  {"kind": "drape", "s": 5.34, "e": 10.75, "tag": "Da ấm + tóc lạnh", "title": "Tóc lạnh kéo\nda xỉn đi", "hi": "da xỉn", "items": ["Nâu ấm: da tươi", "Nâu tro: da xỉn"], "cols": ["#8b5a2b", "#7d7a75"]},
  {"kind": "tips", "s": 10.75, "e": 16.03, "tag": "Ở ToneLux", "title": "Da ấm chọn\nnâu ấm", "hi": "nâu ấm", "items": ["Nâu hạt dẻ", "Nâu caramel"], "cols": ["#6b3e26", "#a86b3c"]},
  {"kind": "full", "s": 16.03, "e": 20.98, "vid": "tlv/new/1016_canh_02.mp4", "tag": "Mẹo nhanh", "title": "Gân cổ tay\nxanh lục là ấm", "hi": "xanh lục", "ty": 1290},
  {"kind": "full", "s": 20.98, "e": 23.51, "vid": "tlv/lib/v2/canh_13.mp4", "tag": "Kết quả", "title": "Đúng tông,\nảnh Tết lên da", "hi": "lên da"},
  {"kind": "end", "s": 23.51, "e": 27.8, "title": "Bạn hợp\nmàu tóc nào?", "hi": "màu tóc nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t747.mp3'});
