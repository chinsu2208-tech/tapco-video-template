import {v} from '../make';

// BDM30 · CM-430 (sheet 'Kho y tuong' dòng 306). Voice: public/voice/b306.mp3. Phụ đề căn theo nhịp nghỉ của voice (ffmpeg silencedetect, 22/12 không có whisper).
// Kịch bản gốc: Ngọt mà trẻ con? Chưa chắc đâu nha, tối hẹn lạnh là phải ngọt kiểu này. Trước khi chọn mùi theo tên hay theo mốt, hãy hỏi mình sẽ xịt lúc nào, ở đâu. Đi học thì nhẹ nhàng cũng được, nhưng đi date buổi tối trời lạnh thì cần mùi ấm và sâu hơn. Tưởng tượng một ly cacao nóng, ngọt đậm, ấm áp, chứ không phải viên kẹo ngọt lịch sự. Đó là lý do shop chọn Baby Night: ngọt sâu, ấm, quyến rũ, một chai nhỏ bỏ túi là xịt được liền trước khi gặp crush. Thấy chưa, ngọt kiểu cacao thì đâu có trẻ con. Nghía giỏ hàng bên dưới nha.
export default v('CM430', 'night', 'voice/b306.mp3', 29.9,
  [
    {"s": 0.05, "e": 2.48, "t": "Ngọt mà trẻ con? Chưa chắc đâu nha"},
    {"s": 2.48, "e": 3.79, "t": "tối hẹn lạnh là phải ngọt kiểu này"},
    {"s": 3.79, "e": 6.47, "t": "Trước khi chọn mùi theo tên hay theo mốt"},
    {"s": 6.47, "e": 7.85, "t": "hãy hỏi mình sẽ xịt lúc nào"},
    {"s": 7.85, "e": 10.31, "t": "ở đâu. Đi học thì nhẹ nhàng cũng được"},
    {"s": 10.31, "e": 11.88, "t": "nhưng đi date buổi tối trời"},
    {"s": 11.88, "e": 13.04, "t": "lạnh thì cần mùi ấm và sâu hơn"},
    {"s": 13.04, "e": 15.23, "t": "Tưởng tượng một ly cacao nóng"},
    {"s": 15.23, "e": 18.13, "t": "ngọt đậm, ấm áp, chứ không phải viên kẹo ngọt lịch sự"},
    {"s": 18.13, "e": 20.11, "t": "Đó là lý do shop chọn Baby Night"},
    {"s": 20.11, "e": 21.89, "t": "ngọt sâu, ấm, quyến rũ"},
    {"s": 21.89, "e": 23.12, "t": "một chai nhỏ bỏ túi là xịt"},
    {"s": 23.12, "e": 24.85, "t": "được liền trước khi gặp crush"},
    {"s": 24.85, "e": 27.67, "t": "Thấy chưa, ngọt kiểu cacao thì đâu có trẻ con"},
    {"s": 27.67, "e": 29.02, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.79, "vid": "kho/CLIP036.mp4", "title": "Ngọt mà trẻ con?\nChưa chắc đâu", "hi": "Chưa chắc"},
    {"kind": "hook", "s": 3.79, "e": 7.85, "tag": "trước khi chọn mùi", "title": "Hỏi mình xịt\nlúc nào, ở đâu", "hi": "lúc nào"},
    {"kind": "full", "s": 7.85, "e": 11.88, "img": "kho/IMG030.jpg", "title": "Đi học thì\nnhẹ nhàng cũng được", "hi": "nhẹ nhàng"},
    {"kind": "full", "s": 11.88, "e": 15.23, "vid": "kho/CLIP030.mp4", "title": "Đi date tối lạnh\ncần mùi ấm, sâu", "hi": "ấm, sâu"},
    {"kind": "full", "s": 15.23, "e": 18.13, "vid": "kho/CLIP026.mp4", "title": "Như ly cacao nóng\nngọt đậm, ấm áp", "hi": "cacao nóng"},
    {"kind": "scent", "s": 18.13, "e": 23.12, "title": "ngọt sâu, ấm, quyến rũ", "hi": "ngọt sâu"},
    {"kind": "full", "s": 23.12, "e": 27.67, "vid": "kho/CLIP038.mp4", "title": "Xịt liền trước\nkhi gặp crush", "hi": "gặp crush"},
    {"kind": "end", "s": 27.67, "e": 29.9, "title": "Ngọt kiểu cacao\nđâu có trẻ con", "hi": "cacao"},
  ]);
