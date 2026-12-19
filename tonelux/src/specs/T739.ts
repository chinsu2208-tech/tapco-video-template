import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 739 (ca tự động 20/12/2026) · Đầm kim tuyến bạc hợp mọi tone da?
const W = "Đúng hay sai: đầm kim tuyến bạc hợp mọi tone da? Sai nha. Bạc là tông lạnh, nên hợp nhất với da tông lạnh, mùa hè hoặc mùa đông. Da tông ấm mặc bạc dễ bị xỉn, nhợt mặt. Ở ToneLux, bọn mình hay chỉ cách đổi sang champagne hoặc vàng ánh kim cho da ấm. Da lạnh thì cứ tự tin diện bạc. Comment tone da của bạn, ToneLux giúp bạn chọn màu hợp nhất.";

export default v('T739', 23.02, W, [
  {"kind": "full", "s": 0, "e": 3.55, "tag": "Đúng hay sai?", "title": "Kim tuyến bạc\nhợp mọi tone da?", "hi": "mọi tone da?", "cover": true, "vid": "tlv/new/37_canh_01.mp4"},
  {"kind": "hook", "s": 3.55, "e": 5.55, "tag": "Sai nha", "title": "Bạc là\ntông lạnh", "hi": "tông lạnh"},
  {"kind": "seasons", "s": 5.55, "e": 8.55, "tag": "Da tông lạnh", "title": "Hợp nhất với\nHạ và Đông", "hi": "Hạ và Đông"},
  {"kind": "full", "s": 8.55, "e": 11.35, "tag": "Da tông ấm", "title": "Mặc bạc dễ\nxỉn, nhợt mặt", "hi": "nhợt mặt", "vid": "tlv/lib/s2/canh_16.mp4"},
  {"kind": "full", "s": 11.35, "e": 13.7, "tag": "Da ấm đổi sang", "title": "Champagne,\nvàng ánh kim", "hi": "vàng ánh kim", "vid": "tlv/new/37_canh_06.mp4"},
  {"kind": "tips", "s": 13.7, "e": 16.2, "tag": "Cho da ấm", "title": "Ánh kim\nấm áp hơn", "hi": "ấm áp hơn", "items": ["Champagne", "Vàng ánh kim"], "cols": ["#e6cfa5", "#cfa349"]},
  {"kind": "full", "s": 16.2, "e": 18.55, "tag": "Da tông lạnh", "title": "Cứ tự tin\ndiện bạc", "hi": "diện bạc", "vid": "tlv/new/46_canh_04.mp4"},
  {"kind": "end", "s": 18.55, "e": 23.02, "title": "Bạn hợp bạc\nhay vàng?", "hi": "hay vàng?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t739.mp3'});
