import {v} from '../make';

// BDM30 · CM-432 (sheet 'Kho y tuong' dòng 308). Voice: public/voice/b308.mp3. Phụ đề căn theo nhịp nghỉ của voice (ffmpeg silencedetect, 22/12 không có whisper).
// Kịch bản gốc: Tặng quà Tết dương lịch mà cứ chọn mùi ai cũng thích thì bạn đang chọn sai rồi đó. Đừng hỏi mùi nào thơm nhất, hãy hỏi người nhận giống tính cách nào. Nếu bạn thân của bạn là kiểu vui vẻ, đáng yêu, cười một cái là cả lớp mê, thì Baby Joy mùi kẹo nho sinh ra là để dành cho cậu ấy. Chai nhỏ xíu màu tím, bỏ túi đi học, đi date đều xinh, nhận quà là cười toe liền. Mùi an toàn thì ai cũng quên, mùi đúng tính cách mới khiến người ta nhớ bạn. Quà Tết này, chọn theo người nhận nha. Nghía giỏ hàng bên dưới nha.
export default v('CM432', 'joy', 'voice/b308.mp3', 26.5,
  [
    {"s": 0.05, "e": 2.42, "t": "Tặng quà Tết dương lịch mà cứ chọn mùi ai"},
    {"s": 2.42, "e": 4.02, "t": "cũng thích thì bạn đang chọn sai rồi đó"},
    {"s": 4.02, "e": 5.52, "t": "Đừng hỏi mùi nào thơm nhất"},
    {"s": 5.52, "e": 7.41, "t": "hãy hỏi người nhận giống tính cách nào"},
    {"s": 7.41, "e": 9.39, "t": "Nếu bạn thân của bạn là kiểu vui vẻ"},
    {"s": 9.39, "e": 11.83, "t": "đáng yêu, cười một cái là cả lớp mê"},
    {"s": 11.83, "e": 13.75, "t": "thì Baby Joy mùi kẹo nho sinh ra là để dành cho cậu ấy"},
    {"s": 13.75, "e": 15.3, "t": "Chai nhỏ xíu màu tím, bỏ túi đi học"},
    {"s": 15.3, "e": 16.64, "t": "đi date đều xinh"},
    {"s": 16.64, "e": 18.45, "t": "nhận quà là cười toe liền"},
    {"s": 18.45, "e": 20.1, "t": "Mùi an toàn thì ai cũng quên"},
    {"s": 20.1, "e": 21.8, "t": "mùi đúng tính cách mới khiến người ta nhớ bạn"},
    {"s": 21.8, "e": 23.97, "t": "Quà Tết này, chọn theo người nhận nha"},
    {"s": 23.97, "e": 25.63, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 4.02, "vid": "kho/CLIP026.mp4", "tag": "quà Tết dương lịch", "title": "Chọn mùi\nai cũng thích?", "hi": "ai cũng thích"},
    {"kind": "hook", "s": 4.02, "e": 7.41, "tag": "hỏi người nhận", "title": "Chọn theo\ntính cách", "hi": "tính cách"},
    {"kind": "full", "s": 7.41, "e": 11.83, "vid": "kho/CLIP030.mp4", "title": "Bạn thân vui vẻ\ncười là cả lớp mê", "hi": "cả lớp mê"},
    {"kind": "scent", "s": 11.83, "e": 15.3, "title": "kẹo nho đáng yêu", "hi": "kẹo nho"},
    {"kind": "full", "s": 15.3, "e": 18.45, "vid": "kho/CLIP019.mp4", "title": "Bỏ túi đi học\nđi date đều xinh", "hi": "đều xinh"},
    {"kind": "full", "s": 18.45, "e": 21.8, "img": "kho/IMG032.jpg", "title": "Mùi an toàn\nai cũng quên", "hi": "an toàn"},
    {"kind": "end", "s": 21.8, "e": 26.5, "title": "Quà Tết này\nchọn theo người nhận", "hi": "người nhận"},
  ]);
