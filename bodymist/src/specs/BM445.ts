import {v} from '../make';

// BDM30 · CM-445 (sheet 'Kho y tuong'). Voice: public/voice/b445.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Puffy · giờ ra chơi ngồi sát bạn cùng bàn. Ảnh người thật lấy từ kho chung (không sản phẩm).
export default v('BM445', 'puffy', 'voice/b445.mp3', 30.1,
  // Phụ đề khớp voice (căn chữ cột F theo mốc từng từ faster-whisper, 15/12). Kịch bản gốc:
  // Cả nhà ơi, giờ ra chơi ngồi sát bạn cùng bàn, thơm phấn nhẹ thôi! Ngồi gần thế này, mùi nồng quá là bạn cùng bàn nhận ra liền đó. Mẹo nè: cầm chai Baby Puffy nhỏ xíu trong túi, xịt cách người một gang tay, chỉ vài lần nhẹ thôi. Xịt vào cổ tay, sau gáy hoặc vạt áo, đừng xịt thẳng sát mặt nha. Hương phấn mềm mại của Puffy thơm sát da, dễ chịu, bạn thân ngồi cạnh còn muốn hỏi bạn xịt gì đó. Nhỏ gọn bỏ túi, xịt một cái là xong trước giờ vào lớp. Vậy là giờ ra chơi ngồi sát bạn cùng bàn, bạn vẫn thơm phấn nhẹ thôi mà cuốn cực. Nghía giỏ hàng bên dưới nha!
  [
    {s: 0.00, e: 2.15, t: "Cả nhà ơi, giờ ra chơi ngồi sát bạn"},
    {s: 2.15, e: 3.80, t: "cùng bàn, thơm phấn nhẹ thôi!"},
    {s: 3.80, e: 5.67, t: "Ngồi gần thế này, mùi nồng quá là bạn"},
    {s: 5.67, e: 7.17, t: "cùng bàn nhận ra liền đó"},
    {s: 7.17, e: 9.29, t: "Mẹo nè: cầm chai Baby Puffy nhỏ xíu"},
    {s: 9.29, e: 11.29, t: "trong túi, xịt cách người một gang tay"},
    {s: 11.29, e: 12.63, t: "chỉ vài lần nhẹ thôi"},
    {s: 12.63, e: 14.83, t: "Xịt vào cổ tay, sau gáy hoặc vạt áo"},
    {s: 14.83, e: 16.10, t: "đừng xịt thẳng sát mặt nha"},
    {s: 16.10, e: 18.25, t: "Hương phấn mềm mại của Puffy thơm sát da"},
    {s: 18.25, e: 21.01, t: "dễ chịu, bạn thân ngồi cạnh còn muốn hỏi bạn xịt gì đó"},
    {s: 21.01, e: 23.61, t: "Nhỏ gọn bỏ túi, xịt một cái là xong trước giờ vào lớp"},
    {s: 23.61, e: 25.93, t: "Vậy là giờ ra chơi ngồi sát bạn cùng bàn"},
    {s: 25.93, e: 28.22, t: "bạn vẫn thơm phấn nhẹ thôi mà cuốn cực"},
    {s: 28.22, e: 29.43, t: "Nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {kind: 'full', s: 0, e: 4.0, vid: 'kho/CLIP023.mp4', tag: 'giờ ra chơi', title: 'Ngồi sát bạn\ncùng bàn', hi: 'cùng bàn'},
    {kind: 'hook', s: 4.0, e: 7.2, tag: 'ngồi gần thế này', title: 'Thơm phấn nhẹ\nthôi nha', hi: 'phấn nhẹ'},
    {kind: 'features', s: 7.2, e: 12.5, title: 'Xịt cách người\nmột gang tay', hi: 'gang tay', items: ['Chai nhỏ trong túi', 'Cách một gang tay', 'Vài lần nhẹ thôi']},
    {kind: 'occasion', s: 12.5, e: 16.1, title: 'Cổ tay, sau gáy\nhoặc vạt áo', hi: 'vạt áo', items: ['Cổ tay', 'Sau gáy', 'Vạt áo', 'Không sát mặt']},
    {kind: 'scent', s: 16.1, e: 20.9, title: 'hương phấn em bé', hi: 'phấn em bé', line: 'mềm mại, dễ chịu'},
    {kind: 'full', s: 20.9, e: 23.7, img: 'kho/IMG032.jpg', title: 'Xịt một cái\ntrước giờ vào lớp', hi: 'vào lớp'},
    {kind: 'end', s: 23.7, e: 30.1, title: 'Ngồi sát vẫn\nthơm phấn nhẹ', hi: 'phấn nhẹ', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
