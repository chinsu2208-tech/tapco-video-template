import {v} from '../make';

// BDM30 · CM-109 (sheet 'Kho y tuong'). Voice: public/voice/b109.mp3, mốc cảnh theo faster-whisper.
// Bản 5 mùi (mix, voice nhắc 4 mùi) · crush rủ đi ăn, 3 phút chuẩn bị. Clip k5 (chai Angel) ở cảnh chung không nêu mùi khác.
export default v('BM109', 'mix', 'voice/b109.mp3', 27.2,
  "Crush nhắn rủ đi ăn lúc 5 giờ, bạn chỉ có 3 phút để chuẩn bị. Đừng hoảng, buộc lại tóc, lau mặt cho tỉnh, rồi chọn mùi theo kiểu buổi hẹn. Đi ăn vui vẻ thì Baby Joy kẹo nho đáng yêu. Muốn nhẹ nhàng nữ tính thì Baby Soft. Thích điệu đà kiểu tiểu thư thì Baby Angel. Còn muốn gần gũi sạch sẽ thì Baby Puffy hương phấn em bé. Chai mini 30ml bỏ vừa túi nhỏ, xịt nhẹ vài cái là xong, ngồi gần nhau vẫn dễ chịu. Thế là 3 phút của bạn đủ sẵn sàng, crush nhắn lúc nào cũng không cuống. Nghía giỏ hàng bên dưới nha.",
  [
    {kind: 'full', s: 0, e: 3.3, vid: 'kho/CLIP020.mp4', tag: 'crush rủ đi ăn 5 giờ', title: 'Chỉ có 3 phút\nđể chuẩn bị', hi: '3 phút'},
    {kind: 'full', s: 3.3, e: 7.1, vid: 'kho/CLIP025.mp4', tag: 'đừng hoảng', title: 'Buộc tóc, lau mặt\nrồi chọn mùi', hi: 'chọn mùi'},
    {kind: 'scent', s: 7.1, e: 9.6, scent: 'joy', title: 'kẹo nho đáng yêu', hi: 'kẹo nho', line: 'đi ăn vui vẻ'},
    {kind: 'scent', s: 9.6, e: 11.8, scent: 'soft', title: 'hoa ngọt mềm', hi: 'hoa ngọt', line: 'nhẹ nhàng, nữ tính'},
    {kind: 'scent', s: 11.8, e: 14.0, scent: 'angel', title: 'tiểu thư sang chảnh', hi: 'tiểu thư', line: 'hơi điệu đà một chút'},
    {kind: 'scent', s: 14.0, e: 17.0, scent: 'puffy', title: 'hương phấn em bé', hi: 'phấn em bé', line: 'gần gũi, dễ thương'},
    {kind: 'features', s: 17.0, e: 21.8, title: 'Chai mini 30ml\nvừa túi nhỏ', hi: '30ml'},
    {kind: 'full', s: 21.8, e: 24.9, vid: 'bmv/k5.mp4', title: 'Crush nhắn lúc nào\ncũng không cuống', hi: 'không cuống'},
    {kind: 'end', s: 24.9, e: 27.2, title: 'Bạn chọn\nBaby nào?', hi: 'Baby nào', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
