import {v} from '../make';

// BDM30 · CM-441 (sheet 'Kho y tuong' dòng 317). Voice: public/voice/b317.mp3. Phụ đề căn theo nhịp nghỉ của voice (ffmpeg silencedetect, 22/12 không có whisper).
// Kịch bản gốc: Mấy bà ơi, sáng nay thuyết trình trước lớp, bà xịt mùi gì chưa? Đứng trước cả lớp mà mùi nồng quá thì bạn cùng bàn cũng phải né đó. Nên chọn hoa ngọt nhẹ nhàng như Baby Soft, mềm mại, nữ tính, dịu dàng kiểu lớp trưởng ai cũng muốn lại gần. Mẹo nhỏ nè: chai bé xíu bỏ túi cặp, trước khi lên bục ra hành lang xịt nhẹ một cái thôi, gọn mà thơm xỉu. Ba bước thôi nha: chọn mùi nhẹ, xịt vừa đủ, mang chai theo. Vậy là bà thơm tho, tự tin bước lên bục luôn. Nghía giỏ hàng bên dưới nha.
export default v('CM441', 'soft', 'voice/b317.mp3', 23.05,
  [
    {"s": 0.37, "e": 2.16, "t": "Mấy bà ơi, sáng nay thuyết trình trước lớp"},
    {"s": 2.16, "e": 3.34, "t": "bà xịt mùi gì chưa?"},
    {"s": 3.34, "e": 4.77, "t": "Đứng trước cả lớp mà mùi nồng quá"},
    {"s": 4.77, "e": 6.32, "t": "thì bạn cùng bàn cũng phải né đó"},
    {"s": 6.32, "e": 7.74, "t": "Nên chọn hoa ngọt nhẹ nhàng như Baby Soft"},
    {"s": 7.74, "e": 9.12, "t": "mềm mại, nữ tính"},
    {"s": 9.12, "e": 11.03, "t": "dịu dàng kiểu lớp trưởng ai cũng muốn lại gần"},
    {"s": 11.03, "e": 12.75, "t": "Mẹo nhỏ nè: chai bé xíu bỏ túi cặp"},
    {"s": 12.75, "e": 14.96, "t": "trước khi lên bục ra hành lang xịt nhẹ một cái thôi"},
    {"s": 14.96, "e": 15.95, "t": "gọn mà thơm xỉu"},
    {"s": 15.95, "e": 17.01, "t": "Ba bước thôi nha"},
    {"s": 17.01, "e": 17.95, "t": "chọn mùi nhẹ, xịt vừa đủ"},
    {"s": 17.95, "e": 20.25, "t": "mang chai theo. Vậy là bà thơm tho"},
    {"s": 20.25, "e": 21.36, "t": "tự tin bước lên bục luôn"},
    {"s": 21.36, "e": 22.51, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0, "e": 3.34, "vid": "kho/CLIP022.mp4", "tag": "thuyết trình", "title": "Sáng nay\nthuyết trình", "hi": "thuyết trình"},
    {"kind": "full", "s": 3.34, "e": 6.32, "img": "kho/IMG032.jpg", "title": "Mùi nồng quá\nbạn cùng bàn né", "hi": "nồng quá"},
    {"kind": "scent", "s": 6.32, "e": 9.11, "title": "hoa ngọt nhẹ nhàng", "hi": "nhẹ nhàng"},
    {"kind": "full", "s": 9.11, "e": 11.02, "vid": "kho/CLIP023.mp4", "title": "Dịu dàng kiểu\nlớp trưởng", "hi": "lớp trưởng"},
    {"kind": "hook", "s": 11.02, "e": 13.69, "tag": "mẹo nhỏ", "title": "Chai bé xíu\nbỏ túi cặp", "hi": "bỏ túi cặp"},
    {"kind": "full", "s": 13.69, "e": 15.95, "vid": "kho/CLIP019.mp4", "title": "Ra hành lang\nxịt nhẹ thôi", "hi": "xịt nhẹ"},
    {"kind": "features", "s": 15.95, "e": 20.25, "title": "Ba bước\nthôi nha", "hi": "Ba bước", "items": ["Chọn mùi nhẹ", "Xịt vừa đủ", "Mang chai theo"]},
    {"kind": "end", "s": 20.25, "e": 23.05, "title": "Tự tin bước\nlên bục luôn", "hi": "Tự tin"},
  ]);
