import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 751 (ca tự động 16/12/2026) · Phối đồ Sa Pa đúng tone
const W = "Đi Sa Pa đón năm mới, khăn len đỏ, mũ len trắng mà ảnh lên mặt xám ngoét? Lỗi thường là sai tone. Da tông lạnh hợp đỏ ngả hồng mận và trắng tinh. Da tông ấm hợp đỏ gạch và trắng kem. Sa Pa sương lạnh, da vốn dễ nhợt, nên màu sát mặt càng quan trọng. Ở ToneLux, bọn mình hay bảo khách thử màu khăn ngay dưới cằm. Mặt sáng lên là đúng. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T751', 33.4, W, [
  {"kind": "full", "s": 0, "e": 3.2, "vid": "tlv/new/yep_canh_07.mp4", "tag": "Sa Pa đón năm mới", "title": "Khăn đỏ, mũ trắng\nlên ảnh", "hi": "lên ảnh", "cover": true},
  {"kind": "full", "s": 3.2, "e": 6.38, "vid": "tlv/new/1010_canh_08.mp4", "tag": "Ảnh Sa Pa", "title": "Mặt xám ngoét\ntrong ảnh?", "hi": "xám ngoét", "ty": 1290},
  {"kind": "hook", "s": 6.38, "e": 8.96, "tag": "Vì sao", "title": "Lỗi thường\nlà sai tone", "hi": "sai tone"},
  {"kind": "tips", "s": 8.96, "e": 12.86, "tag": "Da tông lạnh", "title": "Đỏ hồng mận,\ntrắng tinh", "hi": "trắng tinh", "items": ["Đỏ hồng mận", "Trắng tinh"], "cols": ["#9e2a5a", "#f8f8f6"]},
  {"kind": "tips", "s": 12.86, "e": 16.34, "tag": "Da tông ấm", "title": "Đỏ gạch,\ntrắng kem", "hi": "trắng kem", "items": ["Đỏ gạch", "Trắng kem"], "cols": ["#a0442c", "#f3e9d2"]},
  {"kind": "full", "s": 16.34, "e": 21.57, "vid": "tlv/lib/s2/canh_17.mp4", "tag": "Sương lạnh Sa Pa", "title": "Màu sát mặt\ncàng quan trọng", "hi": "quan trọng", "line": "da vốn dễ nhợt"},
  {"kind": "full", "s": 21.57, "e": 25.0, "vid": "tlv/new/1014_canh_08.mp4", "tag": "Ở ToneLux", "title": "Thử màu\nngay dưới cằm", "hi": "dưới cằm", "ty": 1290},
  {"kind": "drape", "s": 25.0, "e": 28.54, "tag": "So nhanh", "title": "Mặt sáng lên\nlà đúng", "hi": "là đúng", "items": ["Mặt sáng lên", "Mặt xám đi"], "cols": ["#9e2a5a", "#c8553d"]},
  {"kind": "end", "s": 28.54, "e": 33.4, "title": "Bạn hợp\nmàu khăn nào?", "hi": "màu khăn nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t751.mp3'});
