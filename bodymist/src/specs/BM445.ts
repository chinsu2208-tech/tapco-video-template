import {v} from '../make';

// BDM30 · CM-445 (sheet 'Kho y tuong'). Voice: public/voice/b445.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Puffy · giờ ra chơi ngồi sát bạn cùng bàn. Ảnh người thật lấy từ kho chung (không sản phẩm).
export default v('BM445', 'puffy', 'voice/b445.mp3', 30.1,
  "Cả nhà ơi, giờ ra chơi ngồi sát bạn cùng bàn, thơm phấn nhẹ thôi! Ngồi gần thế này, mùi nồng quá là bạn cùng bàn nhận ra liền đó. Mẹo nè: cầm chai Baby Puffy nhỏ xíu trong túi, xịt cách người một gang tay, chỉ vài lần nhẹ thôi. Xịt vào cổ tay, sau gáy hoặc vạt áo, đừng xịt thẳng sát mặt nha. Hương phấn mềm mại của Puffy thơm sát da, dễ chịu, bạn thân ngồi cạnh còn muốn hỏi bạn xịt gì đó. Nhỏ gọn bỏ túi, xịt một cái là xong trước giờ vào lớp. Vậy là giờ ra chơi ngồi sát bạn cùng bàn, bạn vẫn thơm phấn nhẹ thôi mà cuốn cực. Nghía giỏ hàng bên dưới nha!",
  [
    {kind: 'full', s: 0, e: 4.0, vid: 'kho/CLIP023.mp4', tag: 'giờ ra chơi', title: 'Ngồi sát bạn\ncùng bàn', hi: 'cùng bàn'},
    {kind: 'hook', s: 4.0, e: 7.2, tag: 'ngồi gần thế này', title: 'Thơm phấn nhẹ\nthôi nha', hi: 'phấn nhẹ'},
    {kind: 'features', s: 7.2, e: 12.5, title: 'Xịt cách người\nmột gang tay', hi: 'gang tay', items: ['Chai nhỏ trong túi', 'Cách một gang tay', 'Vài lần nhẹ thôi']},
    {kind: 'occasion', s: 12.5, e: 16.1, title: 'Cổ tay, sau gáy\nhoặc vạt áo', hi: 'vạt áo', items: ['Cổ tay', 'Sau gáy', 'Vạt áo', 'Không sát mặt']},
    {kind: 'scent', s: 16.1, e: 20.9, title: 'hương phấn em bé', hi: 'phấn em bé', line: 'mềm mại, dễ chịu'},
    {kind: 'full', s: 20.9, e: 23.7, img: 'kho/IMG032.jpg', title: 'Xịt một cái\ntrước giờ vào lớp', hi: 'vào lớp'},
    {kind: 'end', s: 23.7, e: 30.1, title: 'Ngồi sát vẫn\nthơm phấn nhẹ', hi: 'phấn nhẹ', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
