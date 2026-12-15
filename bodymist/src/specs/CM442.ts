import {v} from '../make';

// BDM30 · CM-442 (sheet 'Kho y tuong' dòng 318). Voice: public/voice/b318.mp3. Phụ đề căn theo nhịp nghỉ của voice (ffmpeg silencedetect, 22/12 không có whisper).
// Kịch bản gốc: Săn deal Giáng sinh nè các nàng, đơn từ 50k tặng thiệp xinh! Nghe có vẻ hơi lố, nhưng 50k là bạn có luôn một món quà Giáng sinh trọn vẹn đó. Một chai Baby Night nhỏ xíu bỏ túi, mùi ngọt sâu, ấm áp, quyến rũ, xịt lên là thấy cả đêm Noel dịu lại. Kèm theo là tấm thiệp vẽ tay hình chính chai nhỏ ấy, xinh đến mức không nỡ viết. Tặng crush, tặng bạn thân hay tự thưởng cho mình đều ổn áp. Quà xinh không cần đắt, chỉ cần có tâm. Vậy nên săn deal Giáng sinh, đơn từ 50k là có thiệp xinh liền tay. Nghía giỏ hàng bên dưới nha!
export default v('CM442', 'night', 'voice/b318.mp3', 28.25,
  [
    {"s": 0.05, "e": 1.71, "t": "Săn deal Giáng sinh nè các nàng"},
    {"s": 1.71, "e": 2.65, "t": "đơn từ 50k tặng thiệp xinh!"},
    {"s": 2.65, "e": 5.36, "t": "Nghe có vẻ hơi lố, nhưng 50k là bạn có luôn một"},
    {"s": 5.36, "e": 6.77, "t": "món quà Giáng sinh trọn vẹn đó"},
    {"s": 6.77, "e": 8.67, "t": "Một chai Baby Night nhỏ xíu bỏ túi"},
    {"s": 8.67, "e": 9.8, "t": "mùi ngọt sâu, ấm áp"},
    {"s": 9.8, "e": 12.4, "t": "quyến rũ, xịt lên là thấy cả đêm Noel dịu lại"},
    {"s": 12.4, "e": 15.23, "t": "Kèm theo là tấm thiệp vẽ tay hình chính chai nhỏ ấy"},
    {"s": 15.23, "e": 16.65, "t": "xinh đến mức không nỡ viết"},
    {"s": 16.65, "e": 18.17, "t": "Tặng crush"},
    {"s": 18.17, "e": 20.38, "t": "tặng bạn thân hay tự thưởng cho mình đều ổn áp"},
    {"s": 20.38, "e": 21.44, "t": "Quà xinh không cần đắt"},
    {"s": 21.44, "e": 23.89, "t": "chỉ cần có tâm. Vậy nên săn deal Giáng sinh"},
    {"s": 23.89, "e": 26.17, "t": "đơn từ 50k là có thiệp xinh liền tay"},
    {"s": 26.17, "e": 27.48, "t": "Nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {"kind": "full", "s": 0, "e": 2.64, "vid": "kho/CLIP020.mp4", "tag": "Giáng sinh", "title": "Săn deal\nGiáng sinh nè", "hi": "Giáng sinh"},
    {"kind": "hook", "s": 2.64, "e": 6.76, "tag": "đơn từ 50k", "title": "Tặng thiệp\nxinh liền tay", "hi": "thiệp xinh"},
    {"kind": "scent", "s": 6.76, "e": 9.78, "title": "ngọt sâu, ấm áp", "hi": "ngọt sâu"},
    {"kind": "full", "s": 9.78, "e": 12.39, "vid": "kho/CLIP036.mp4", "title": "Cả đêm Noel\ndịu lại", "hi": "Noel"},
    {"kind": "hook", "s": 12.39, "e": 16.65, "tag": "kèm thiệp vẽ tay", "title": "Hình chính chai\nnhỏ ấy", "hi": "chai nhỏ"},
    {"kind": "occasion", "s": 16.65, "e": 20.38, "title": "Tặng ai\ncũng ổn áp", "hi": "ổn áp", "items": ["Tặng crush", "Giáng sinh", "Bạn thân", "Tự thưởng"]},
    {"kind": "full", "s": 20.38, "e": 23.89, "vid": "kho/CLIP030.mp4", "title": "Quà xinh không\ncần đắt", "hi": "cần đắt"},
    {"kind": "end", "s": 23.89, "e": 28.25, "title": "Thiệp xinh\nliền tay", "hi": "liền tay"},
  ]);
