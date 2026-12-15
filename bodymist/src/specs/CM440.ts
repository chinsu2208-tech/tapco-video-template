import {v} from '../make';

// BDM30 · CM-440 (sheet 'Kho y tuong' dòng 316). Voice: public/voice/b316.mp3. Phụ đề căn theo nhịp nghỉ của voice (ffmpeg silencedetect, 22/12 không có whisper).
// Kịch bản gốc: Mấy bà ơi, mua 2 xịt vải tặng 1 bodymist 10ml, ưu đãi xinh ghê! Nhưng đừng cất đi, dùng luôn ngày thường nha. Sáng đi học, xịt vải lên áo khoác, khăn, túi xách, cả góc bàn học, thơm phấn nhẹ liền tay. Còn chai 10ml Baby Puffy xíu xiu thì nhét túi áo, túi bút cũng vừa. Ra chơi với bạn thân, bạn cùng bàn, xịt nhẹ một cái là tự tin hẳn, thơm từ đồ tới người luôn. Mùi phấn nhẹ dễ thương, hợp mọi ngày chứ đâu chỉ đi date. Đúng kiểu set thơm gọn xinh cho cả tuần. Ưu đãi xinh vậy là quá hợp lý rồi, nghía giỏ hàng bên dưới nha!
export default v('CM440', 'puffy', 'voice/b316.mp3', 29.15,
  [
    {"s": 0.05, "e": 2.2, "t": "Mấy bà ơi, mua 2 xịt vải tặng 1 bodymist 10ml"},
    {"s": 2.2, "e": 3.49, "t": "ưu đãi xinh ghê!"},
    {"s": 3.49, "e": 5.48, "t": "Nhưng đừng cất đi, dùng luôn ngày thường nha"},
    {"s": 5.48, "e": 7.43, "t": "Sáng đi học, xịt vải lên áo khoác"},
    {"s": 7.43, "e": 9.47, "t": "khăn, túi xách, cả góc bàn học"},
    {"s": 9.47, "e": 11.79, "t": "thơm phấn nhẹ liền tay"},
    {"s": 11.79, "e": 13.99, "t": "Còn chai 10ml Baby Puffy xíu xiu thì nhét túi áo"},
    {"s": 13.99, "e": 15.82, "t": "túi bút cũng vừa. Ra chơi với bạn thân"},
    {"s": 15.82, "e": 18.51, "t": "bạn cùng bàn, xịt nhẹ một cái là tự tin hẳn"},
    {"s": 18.51, "e": 20.75, "t": "thơm từ đồ tới người luôn. Mùi phấn nhẹ dễ thương"},
    {"s": 20.75, "e": 23.44, "t": "hợp mọi ngày chứ đâu chỉ đi date"},
    {"s": 23.44, "e": 25.47, "t": "Đúng kiểu set thơm gọn xinh cho cả tuần"},
    {"s": 25.47, "e": 27.28, "t": "Ưu đãi xinh vậy là quá hợp lý rồi"},
    {"s": 27.28, "e": 28.41, "t": "nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {"kind": "hook", "s": 0, "e": 3.49, "tag": "ưu đãi xinh", "title": "Mua 2 xịt vải\ntặng 1 bodymist", "hi": "tặng 1 bodymist"},
    {"kind": "full", "s": 3.49, "e": 5.48, "img": "kho/IMG031.jpg", "title": "Đừng cất đi\ndùng luôn nha", "hi": "dùng luôn"},
    {"kind": "full", "s": 5.48, "e": 7.43, "img": "kho/IMG030.jpg", "title": "Xịt vải lên\náo khoác, khăn", "hi": "áo khoác"},
    {"kind": "full", "s": 7.43, "e": 9.47, "vid": "kho/CLIP023.mp4", "title": "Túi xách, cả\ngóc bàn học", "hi": "góc bàn học"},
    {"kind": "scent", "s": 9.47, "e": 13.99, "title": "phấn nhẹ liền tay", "hi": "phấn nhẹ"},
    {"kind": "hook", "s": 13.99, "e": 15.82, "tag": "Baby Puffy", "title": "Chai xíu xiu\nnhét túi áo", "hi": "nhét túi áo"},
    {"kind": "full", "s": 15.82, "e": 18.51, "vid": "kho/CLIP026.mp4", "title": "Ra chơi với bạn\nxịt nhẹ tự tin", "hi": "tự tin"},
    {"kind": "full", "s": 18.51, "e": 20.75, "vid": "kho/CLIP038.mp4", "title": "Thơm từ đồ\ntới người", "hi": "tới người"},
    {"kind": "hook", "s": 20.75, "e": 23.44, "tag": "mùi phấn nhẹ", "title": "Hợp mọi ngày\nđâu chỉ đi date", "hi": "mọi ngày"},
    {"kind": "features", "s": 23.44, "e": 25.47, "title": "Set thơm\ncả tuần", "hi": "cả tuần", "items": ["Set thơm gọn xinh", "Dùng cả tuần", "Ưu đãi xinh"]},
    {"kind": "end", "s": 25.47, "e": 29.15, "title": "Ưu đãi xinh\nquá hợp lý", "hi": "hợp lý"},
  ]);
