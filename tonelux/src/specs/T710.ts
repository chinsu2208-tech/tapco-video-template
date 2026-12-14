import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 710 (ca tự động 14/12/2026) · Kem chống nắng nâng tông và da Warm
const W = "Bôi kem chống nắng nâng tông xong, ra nắng chiều mặt xám như tro bay? Thủ phạm là lớp nền trắng sứ. Da Warm có nền vàng ấm. Phủ lên màu trắng hồng lạnh, nền da bị kéo ngược, nhìn xỉn và xám. Nắng chiều vàng càng làm lệch tông rõ hơn. Chuyên gia ToneLux hay chỉ: chọn loại nâng tông be nhạt hoặc vàng đào, rồi thử ở xương hàm ngoài trời. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T710', 30.46, W, [
  {"kind": "full", "s": 0, "e": 5.82, "vid": "tlv/new/03_canh_10.mp4", "tag": "Kem nâng tông", "title": "Mặt xám\nnhư tro bay?", "hi": "tro bay?", "ty": 1300, "cover": true},
  {"kind": "full", "s": 5.82, "e": 9.52, "vid": "tlv/new/08_canh_05.mp4", "tag": "Thủ phạm", "title": "Lớp nền\ntrắng sứ", "hi": "trắng sứ", "ty": 1300},
  {"kind": "drape", "s": 9.52, "e": 14.62, "tag": "Da Warm", "title": "Nền vàng ấm\ngặp trắng hồng", "hi": "trắng hồng", "items": ["Be nhạt, vàng đào", "Trắng hồng lạnh"], "cols": ["#e9c9a3", "#f3dde3"]},
  {"kind": "full", "s": 14.62, "e": 17.54, "vid": "tlv/new/23_canh_02.mp4", "tag": "Nắng chiều", "title": "Nắng chiều vàng\nlệch tông hơn", "hi": "lệch tông hơn", "ty": 1300},
  {"kind": "tips", "s": 17.54, "e": 21.9, "tag": "Chuyên gia chỉ", "title": "Chọn be nhạt\nhoặc vàng đào", "hi": "vàng đào", "items": ["Be nhạt", "Vàng đào"], "cols": ["#e9d3b4", "#f1c28f"]},
  {"kind": "full", "s": 21.9, "e": 25.58, "vid": "tlv/lib/v2/canh_04.mp4", "tag": "Thử ngay", "title": "Thử ở xương hàm,\nngoài trời", "hi": "ngoài trời"},
  {"kind": "end", "s": 25.58, "e": 30.46, "title": "Kem nâng tông\nhợp da bạn?", "hi": "hợp da bạn?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t710.mp3'});
