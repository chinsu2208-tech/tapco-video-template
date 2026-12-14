import {v} from '../make';

// Sheet content_planner_make_v3 · tab personalcolor · dòng 713 (ca tự động 14/12/2026) · 12 mùa màu: cùng tông ấm khác bảng màu
const W = "Cùng tông ấm mà người hợp màu mù tạt, người lại xỉn da? Vì Warm hay Cool mới là bước một. Hệ 12 mùa màu chia tiếp theo độ sáng, độ trầm và độ rực. Da ấm sáng, nhẹ hợp Spring. Da ấm trầm, đậm hợp Autumn. Ở ToneLux, bọn mình luôn xét cả ba yếu tố này. Thử ngay: áp một màu cam đất và một màu cam đào lên mặt, xem màu nào làm da sáng hơn. Comment tone da của bạn, ToneLux giúp bạn xem hợp màu nào.";

export default v('T713', 30.03, W, [
  {"kind": "full", "s": 0, "e": 4.74, "vid": "tlv/new/09_canh_05.mp4", "tag": "12 mùa màu", "title": "Cùng tông ấm,\nkhác bảng màu?", "hi": "khác bảng màu?", "ty": 1300, "cover": true},
  {"kind": "full", "s": 4.74, "e": 7.56, "vid": "tlv/new/03_canh_05.mp4", "tag": "Bước một", "title": "Warm hay Cool\nmới là bước một", "hi": "bước một", "ty": 1300},
  {"kind": "steps", "s": 7.56, "e": 11.14, "tag": "Hệ 12 mùa", "title": "Chia tiếp\ntheo 3 yếu tố", "hi": "3 yếu tố", "items": ["Độ sáng\nnhạt hay đậm", "Độ trầm\ntrầm hay trong", "Độ rực\nrực hay dịu"]},
  {"kind": "seasons", "s": 11.14, "e": 15.44, "tag": "Cùng tông ấm", "title": "Xuân sáng nhẹ,\nThu trầm đậm", "hi": "Thu trầm đậm"},
  {"kind": "full", "s": 15.44, "e": 18.92, "vid": "tlv/lib/s2/canh_09.mp4", "tag": "Ở ToneLux", "title": "Xét đủ\nba yếu tố", "hi": "ba yếu tố"},
  {"kind": "full", "s": 18.92, "e": 25.32, "vid": "tlv/new/06_canh_04.mp4", "tag": "Thử ngay", "title": "Cam đất\nhay cam đào?", "hi": "cam đào?", "ty": 1300, "line": "màu nào làm da sáng hơn"},
  {"kind": "end", "s": 25.32, "e": 30.03, "title": "Bạn thuộc\nmùa màu nào?", "hi": "mùa màu nào?", "sub": "Mua bộ test · giỏ hàng|Đặt lịch test tại studio"},
], {audio: 'voice/t713.mp3'});
