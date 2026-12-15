import {v} from '../make';

// BDM30 · CM-443 (sheet 'Kho y tuong'). Voice: public/voice/b443.mp3, mốc cảnh theo faster-whisper (chia trong đoạn theo tỉ lệ ký tự).
// Bản 1 mùi Joy · xe buýt đi học, balo luôn có chai kẹo nho. Ảnh người thật lấy từ kho chung (không sản phẩm).
export default v('BM443', 'joy', 'voice/b443.mp3', 26.3,
  // Phụ đề khớp voice (căn chữ cột F theo mốc từng từ faster-whisper, 15/12). Kịch bản gốc:
  // Các nàng ơi, xe buýt đi học, balo luôn có chai kẹo nho! Đó là Baby Joy, bé xịt body nhỏ xíu nằm cạnh son dưỡng và kẹo. Xe buýt đông, nóng, nhiều mùi lẫn lộn thì sao? Trước khi lên xe, xịt nhẹ một chút cho tỉnh táo. Vào lớp sau giờ ra chơi, dặm lại thêm lần nữa. Sắp gặp bạn thân hay crush, chỉ cần một cái xịt là tự tin hẳn. Nhớ xịt nhẹ thôi nha, thơm dịu dàng mới đáng yêu. Mùi kẹo nho ngọt ngào này làm cả ngày đi học vui lên liền. Balo nào có Baby Joy là có niềm vui bỏ túi. Nghía giỏ hàng bên dưới nha!
  [
    {s: 0.05, e: 1.63, t: "Các nàng ơi, xe buýt đi học"},
    {s: 1.63, e: 3.03, t: "balo luôn có chai kẹo nho!"},
    {s: 3.03, e: 5.29, t: "Đó là Baby Joy, bé xịt body nhỏ xíu"},
    {s: 5.29, e: 6.45, t: "nằm cạnh son dưỡng và kẹo"},
    {s: 6.45, e: 9.03, t: "Xe buýt đông, nóng, nhiều mùi lẫn lộn thì sao?"},
    {s: 9.03, e: 10.53, t: "Trước khi lên xe, xịt nhẹ một chút cho"},
    {s: 10.53, e: 12.45, t: "tỉnh táo. Vào lớp sau giờ ra chơi"},
    {s: 12.45, e: 14.71, t: "dặm lại thêm lần nữa. Sắp gặp bạn thân hay crush"},
    {s: 14.71, e: 16.15, t: "chỉ cần một cái xịt là tự tin hẳn"},
    {s: 16.15, e: 18.67, t: "Nhớ xịt nhẹ thôi nha, thơm dịu dàng mới đáng yêu"},
    {s: 18.67, e: 20.23, t: "Mùi kẹo nho ngọt ngào này làm cả ngày"},
    {s: 20.23, e: 21.23, t: "đi học vui lên liền"},
    {s: 21.23, e: 23.64, t: "Balo nào có Baby Joy là có niềm vui bỏ túi"},
    {s: 23.64, e: 24.95, t: "Nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {kind: 'full', s: 0, e: 3.2, img: 'kho/IMG030.jpg', tag: 'xe buýt đi học', title: 'Balo luôn có\nchai kẹo nho', hi: 'kẹo nho'},
    {kind: 'hook', s: 3.2, e: 6.4, tag: 'Baby Joy', title: 'Bé xíu cạnh\nson và kẹo', hi: 'son và kẹo'},
    {kind: 'occasion', s: 6.4, e: 13.5, title: 'Xịt nhẹ\nđúng 3 lúc', hi: '3 lúc', items: ['Lên xe buýt', 'Sau ra chơi', 'Gặp crush']},
    {kind: 'full', s: 13.5, e: 16.2, vid: 'kho/CLIP021.mp4', title: 'Một cái xịt là\ntự tin hẳn', hi: 'tự tin'},
    {kind: 'scent', s: 16.2, e: 21.6, title: 'kẹo nho đáng yêu', hi: 'kẹo nho', line: 'thơm dịu mới đáng yêu'},
    {kind: 'features', s: 21.6, e: 23.6, title: 'Niềm vui\nbỏ túi', hi: 'bỏ túi', items: ['Nhỏ gọn bỏ túi', 'Ngọt ngào, dễ thương', 'Bản limited']},
    {kind: 'end', s: 23.6, e: 26.3, title: 'Balo nào cũng\ncần Baby Joy', hi: 'Baby Joy', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
