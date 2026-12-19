import {v} from '../make';

// BDM30 · dòng 292 (CM-430 Baby Soft, quà 8/3). Voice: public/voice/b292.mp3. Phụ đề chia theo cụm, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect, ước lượng theo ký tự giữa các nhịp nghỉ).
// Template: bodymist theme soft. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist. Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM430R292', 'soft', 'voice/b292.mp3', 24.69,
  [
    {"s": 0.0, "e": 1.02, "t": "Tặng 8/3 mà sợ chọn sai mùi?"},
    {"s": 1.02, "e": 1.84, "t": "Shop chọn hoa ngọt"},
    {"s": 1.84, "e": 2.82, "t": "và đây là lý do"},
    {"s": 2.82, "e": 3.77, "t": "Hồi chọn quà"},
    {"s": 3.77, "e": 4.65, "t": "shop không hỏi mùi nào hot"},
    {"s": 4.65, "e": 6.61, "t": "mà hỏi mình muốn người nhận thấy gì"},
    {"s": 6.61, "e": 7.39, "t": "Muốn dịu dàng"},
    {"s": 7.39, "e": 7.89, "t": "mềm mại"},
    {"s": 7.89, "e": 8.73, "t": "nữ tính thì Baby Soft chính"},
    {"s": 8.73, "e": 9.91, "t": "là bó hoa ngọt bỏ túi"},
    {"s": 9.91, "e": 11.3, "t": "thơm kiểu ôm cả mùa xuân vào áo luôn"},
    {"s": 11.3, "e": 12.19, "t": "Đi học"},
    {"s": 12.19, "e": 13.72, "t": "đi date hay tặng bạn thân"},
    {"s": 13.72, "e": 14.54, "t": "best friend"},
    {"s": 14.54, "e": 15.7, "t": "crush đều xinh hết nấc"},
    {"s": 15.7, "e": 16.88, "t": "Chai nhỏ xíu"},
    {"s": 16.88, "e": 17.76, "t": "nhét túi là mang theo"},
    {"s": 17.76, "e": 18.85, "t": "cực dễ thương"},
    {"s": 18.85, "e": 19.68, "t": "Vậy nên 8/3 này"},
    {"s": 19.68, "e": 20.98, "t": "chọn mùi theo cảm xúc muốn gửi đi nha"},
    {"s": 20.98, "e": 22.72, "t": "Tặng hoa ngọt cho người mình thương"},
    {"s": 22.72, "e": 24.13, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 2.82, "vid": "kho/CLIP036.mp4", "tag": "quà 8/3", "title": "Tặng 8/3\nsợ chọn sai mùi?", "hi": "8/3"},
    {"kind": "hook", "s": 2.82, "e": 6.61, "tag": "shop chọn hoa ngọt", "title": "Hỏi mình muốn\nngười nhận thấy gì", "hi": "thấy gì"},
    {"kind": "scent", "s": 6.61, "e": 11.3, "title": "hoa ngọt mềm, nhẹ nhàng, nữ tính", "hi": "nữ tính"},
    {"kind": "full", "s": 11.3, "e": 15.7, "vid": "kho/CLIP019.mp4", "title": "Đi học, đi date\ntặng bạn thân", "hi": "đi date"},
    {"kind": "full", "s": 15.7, "e": 18.85, "img": "kho/IMG031.jpg", "title": "Chai nhỏ xíu\nnhét túi mang theo", "hi": "nhét túi"},
    {"kind": "occasion", "s": 18.85, "e": 22.72, "title": "8/3 này\nchọn theo cảm xúc", "hi": "cảm xúc", "items": ["Quà 8/3", "Bạn thân", "Best friend", "Crush"]},
    {"kind": "end", "s": 22.72, "e": 24.69, "title": "Hoa ngọt cho\nngười thương", "hi": "hoa ngọt"},
  ]);
