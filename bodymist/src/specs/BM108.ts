import {v} from '../make';

// BDM30 · CM-108 (sheet 'Kho y tuong'). Voice: public/voice/b108.mp3, mốc cảnh theo faster-whisper.
// Bản 5 mùi (mix) · quiz chọn mùi đi date theo tính cách. Cảnh full u-selfie-rap (chai Angel) là cảnh chung, không nêu mùi khác.
export default v('BM108', 'mix', 'voice/b108.mp3', 26.6,
  "Hẹn hò sắp tới, bạn là mùi nào? Trả lời nhanh 3 câu nha. Hẹn ở đâu, mặc gì, muốn crush thấy mình thế nào? Muốn gần gũi như bạn thân thì chọn Puffy phấn em bé. Dịu dàng nữ tính thì Soft hoa ngọt. Tối lãng mạn, muốn ấm và cuốn thì Night. Điệu đà tiểu thư thì Angel. Còn vui vẻ, đáng yêu kiểu kẹo nho thì Joy. Mỗi buổi hẹn là một phiên bản của bạn, chọn đúng vai là crush nhớ liền. Bản limited nhỏ xíu, bỏ túi mang theo xịt lại cực tiện. Nghía giỏ hàng bên dưới nha.",
  [
    {kind: 'hook', s: 0, e: 3.4, tag: 'quiz đi date', title: 'Hẹn hò sắp tới\nbạn là mùi nào?', hi: 'mùi nào'},
    {kind: 'full', s: 3.4, e: 6.1, vid: 'kho/CLIP036.mp4', tag: 'hẹn đâu · mặc gì', title: 'Trả lời nhanh\n3 câu nha', hi: '3 câu'},
    {kind: 'scent', s: 6.1, e: 9.0, scent: 'puffy', n: 1, title: 'hương phấn em bé', hi: 'phấn em bé', line: 'gần gũi như bạn thân'},
    {kind: 'scent', s: 9.0, e: 11.0, scent: 'soft', n: 2, title: 'hoa ngọt mềm', hi: 'hoa ngọt', line: 'dịu dàng, nữ tính'},
    {kind: 'scent', s: 11.0, e: 13.4, scent: 'night', n: 3, title: 'ngọt sâu, ấm áp', hi: 'ngọt sâu', line: 'cho tối lãng mạn'},
    {kind: 'scent', s: 13.4, e: 15.2, scent: 'angel', n: 4, title: 'tiểu thư sang chảnh', hi: 'tiểu thư', line: 'hơi điệu đà một chút'},
    {kind: 'scent', s: 15.2, e: 17.7, scent: 'joy', n: 5, title: 'kẹo nho đáng yêu', hi: 'kẹo nho', line: 'vui vẻ hết nấc'},
    {kind: 'full', s: 17.7, e: 21.4, img: 'bm/u-selfie-rap.jpg', title: 'Chọn đúng vai\ncrush nhớ liền', hi: 'nhớ liền', ty: 1250},
    {kind: 'features', s: 21.4, e: 24.4, title: 'Bản limited\nbỏ túi xịt lại', hi: 'bỏ túi'},
    {kind: 'end', s: 24.4, e: 26.6, title: 'Bạn là\nBaby nào?', hi: 'Baby nào', sub: 'Bản giới hạn, số lượng có hạn'},
  ]);
