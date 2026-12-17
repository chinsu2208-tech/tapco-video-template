import {v} from '../make';

// BDM30 · CM-429 (sheet 'Kho y tuong' dòng 305). Voice: public/voice/b305.mp3. Phụ đề chia theo câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme soft (Baby Soft). Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM429', 'soft', 'voice/b305.mp3', 26.57, [
    {"s": 0.05, "e": 1.57, "t": "Đi date mà xịt nhiều là hơi quá đó nha"},
    {"s": 1.57, "e": 3.76, "t": "Với Baby Soft, chỉ cần một đến hai"},
    {"s": 3.76, "e": 5.3, "t": "phát thôi là đủ thơm kiểu hoa ngọt mềm"},
    {"s": 5.3, "e": 6.83, "t": "nhẹ nhàng, nữ tính rồi"},
    {"s": 6.83, "e": 8.31, "t": "Tưởng tượng crush lại gần mới"},
    {"s": 8.31, "e": 9.78, "t": "thoảng nghe một mùi dịu dàng"},
    {"s": 9.78, "e": 11.28, "t": "nhớ liền luôn á"},
    {"s": 11.28, "e": 12.29, "t": "Xịt vừa đủ, đừng xịt dày"},
    {"s": 12.29, "e": 13.99, "t": "mùi sẽ dễ thương hơn nhiều"},
    {"s": 13.99, "e": 16.51, "t": "Chai nhỏ xíu, nhét túi là mang đi date được liền"},
    {"s": 16.51, "e": 18.13, "t": "Cứ thử một hai phát trước buổi hẹn"},
    {"s": 18.13, "e": 20.37, "t": "nhẹ nhàng mà vẫn đáng yêu hết nấc"},
    {"s": 20.37, "e": 22.46, "t": "Nhớ nha, đi date không cần xịt nhiều"},
    {"s": 22.46, "e": 23.8, "t": "một hai phát Baby Soft là đủ xinh"},
    {"s": 23.8, "e": 25.87, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.76, "vid": "kho/CLIP020.mp4", "tag": "đi date", "title": "Đi date xịt\nnhiều là quá", "hi": "quá"},
    {"kind": "hook", "s": 3.76, "e": 6.83, "tag": "Baby Soft", "title": "Một hai phát\nlà đủ thơm", "hi": "đủ thơm"},
    {"kind": "scent", "s": 6.83, "e": 11.28, "title": "hoa ngọt mềm, nữ tính", "hi": "hoa ngọt mềm"},
    {"kind": "full", "s": 11.28, "e": 13.99, "vid": "kho/CLIP036.mp4", "title": "Xịt vừa đủ\nđừng xịt dày", "hi": "vừa đủ"},
    {"kind": "hook", "s": 13.99, "e": 16.51, "tag": "bỏ túi", "title": "Chai nhỏ xíu\nnhét túi đi date", "hi": "nhét túi"},
    {"kind": "full", "s": 16.51, "e": 20.37, "vid": "kho/CLIP030.mp4", "title": "Thử trước\nbuổi hẹn", "hi": "buổi hẹn"},
    {"kind": "occasion", "s": 20.37, "e": 23.8, "title": "Đi date không\ncần xịt nhiều", "hi": "không", "items": ["Đi date", "Buổi hẹn", "Dịu dàng", "Nữ tính"]},
    {"kind": "end", "s": 23.8, "e": 26.57, "title": "Một hai phát\nlà đủ xinh", "hi": "đủ xinh"},
  ]);
