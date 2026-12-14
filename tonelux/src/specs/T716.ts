import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 716 (ca tự động 14/12/2026) · Phối đồ đi concert cuối năm
const W = "Đi concert cuối năm mà ảnh check-in lệch màu fandom hay lệch tone da? Mấu chốt là chọn đúng tông lạnh hay ấm trước. Màu fandom giữ ở món lớn như áo hoặc lightstick, còn son thì theo mùa màu của bạn. Da ấm hợp son cam đào, da lạnh hợp hồng mận. Ở ToneLux, bọn mình hay chỉ cách này để lên hình vẫn đúng gu. Thử ngay nhé. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T716', 26.43, W, [
  {"kind": "full", "s": 0, "e": 5.2, "vid": "tlv/lib/v2/canh_02.mp4", "tag": "Concert cuối năm", "title": "Check-in concert\nlệch màu?", "hi": "lệch màu?", "cover": true},
  {"kind": "full", "s": 5.2, "e": 8.0, "vid": "tlv/new/05_canh_01.mp4", "tag": "Mấu chốt", "title": "Tông lạnh\nhay ấm trước", "hi": "ấm trước", "ty": 1300},
  {"kind": "full", "s": 8.0, "e": 10.9, "vid": "tlv/new/24_canh_08.mp4", "tag": "Phối đồ", "title": "Màu fandom\nở món lớn", "hi": "món lớn", "ty": 1300, "line": "áo hoặc lightstick"},
  {"kind": "hook", "s": 10.9, "e": 13.86, "tag": "Son môi", "title": "Son theo\nmùa màu của bạn", "hi": "mùa màu của bạn"},
  {"kind": "tips", "s": 13.86, "e": 17.18, "tag": "Chọn son", "title": "Ấm cam đào,\nlạnh hồng mận", "hi": "hồng mận", "items": ["Cam đào", "Hồng mận"], "cols": ["#f0a382", "#a3456a"]},
  {"kind": "full", "s": 17.18, "e": 22.1, "vid": "tlv/new/07_canh_06.mp4", "tag": "Ở ToneLux", "title": "Lên hình\nvẫn đúng gu", "hi": "đúng gu", "ty": 1300},
  {"kind": "end", "s": 22.1, "e": 26.43, "title": "Set đồ concert\ncủa bạn?", "hi": "của bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t716.mp3'});
