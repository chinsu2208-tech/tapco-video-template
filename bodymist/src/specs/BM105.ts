import {v} from '../make';

// BDM30 · CM-105 (sheet 'Kho y tuong'). Voice: public/voice/b105.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Angel · đi Black Friday cùng bạn thân. Ảnh/clip UGC đều là chai Angel.
export default v('BM105', 'angel', 'voice/b105.mp3', 31.9,
  "Đi sale với bạn thân mà thiếu món này là thiếu mood tiểu thư đó nha. Checklist Black Friday 27/11 nè. Một, túi shopping thật to để hốt deal. Hai, đôi giày êm để dạo cả buổi với bạn thân. Ba, điện thoại đầy pin để canh giờ săn sale. Và món cuối cùng, chai xịt body Baby Angel nhỏ xíu bỏ túi. Mùi tiểu thư sang chảnh, hơi điệu đà, xịt một cái là lên hình ảnh nàng tiểu thư đi săn deal liền. Chen chúc mấy tiếng vẫn thơm tho, tự tin sải bước cùng best friend. Còn bốn mùi khác cho bạn thân chọn nữa nha. Thiếu Baby Angel là thiếu mood tiểu thư thật đó. Nghía giỏ hàng bên dưới nha.",
  [
    {kind: 'full', s: 0, e: 4.14, vid: 'bmv/k1.mp4', tag: 'đi chơi cùng bạn thân', title: 'Thiếu món này\nlà thiếu mood', hi: 'thiếu mood'},
    {kind: 'occasion', s: 4.14, e: 10.74, title: 'Checklist\nngày 27/11', hi: '27/11', items: ['Túi thật to', 'Giày êm', 'Pin đầy', 'Bạn thân']},
    {kind: 'full', s: 10.74, e: 13.36, img: 'bm/u-xe-buyt.jpg', title: 'Dạo cả buổi\ncùng bạn thân', hi: 'bạn thân', ty: 1300},
    {kind: 'full', s: 13.36, e: 16.88, vid: 'bmv/k5.mp4', title: 'Món cuối cùng\nBaby Angel', hi: 'Baby Angel'},
    {kind: 'scent', s: 16.88, e: 21.58, title: 'tiểu thư sang chảnh', hi: 'sang chảnh', line: 'hơi điệu đà một chút'},
    {kind: 'full', s: 21.58, e: 25.28, img: 'bm/u-nu-sinh-xit.jpg', title: 'Mấy tiếng\nvẫn thơm tho', hi: 'thơm tho', ty: 1330},
    {kind: 'quiz', s: 25.28, e: 28.2, title: 'Còn 4 mùi\ncho bạn thân', hi: 'bạn thân'},
    {kind: 'end', s: 28.2, e: 31.9, title: 'Thiếu Angel là\nthiếu mood', hi: 'thiếu mood', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
