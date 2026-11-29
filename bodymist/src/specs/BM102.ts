import {v} from '../make';

// BDM30 · CM-102 (sheet 'Kho y tuong'). Voice: public/voice/b102.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Soft · Tết Dương lịch đi chơi đầu năm.
export default v('BM102', 'soft', 'voice/b102.mp3', 26.88,
  "Đầu năm đi chơi, bạn chọn mùi theo trend hay theo mood? Mẹo nhỏ nè: hôm nay muốn dịu dàng thì chọn mùi dịu dàng thôi. Ngày Tết Dương lịch mà mặc xinh, tóc xinh, túi cũng xinh, thì mùi hương cũng phải cùng một mood chứ. Baby Soft chính là hoa ngọt mềm, nhẹ nhàng, nữ tính, thơm một cái là thấy cả ngày đầu năm như được làm mềm lại luôn. Chai lại nhỏ xíu, bỏ túi đi đâu cũng mang theo được, xinh như pháo giấy bung lên trong túi vậy đó. Nên đầu năm nay, đừng chọn theo trend nữa, chọn theo mood nha. Nghía giỏ hàng bên dưới nha.",
  [
    {kind: 'hook', s: 0, e: 3.06, tag: 'đi chơi đầu năm', title: 'Theo trend\nhay theo mood?', hi: 'theo mood?'},
    {kind: 'full', s: 3.06, e: 6.5, img: 'kho/IMG031.jpg', title: 'Muốn dịu dàng\nchọn mùi dịu dàng', hi: 'dịu dàng'},
    {kind: 'occasion', s: 6.5, e: 11.02, title: 'Mặc xinh, tóc xinh\ntúi cũng xinh', hi: 'túi cũng xinh', items: ['Tết Dương lịch', 'Đi chơi', 'Bạn thân', 'Chụp ảnh']},
    {kind: 'scent', s: 11.02, e: 17.04, title: 'hoa ngọt mềm', hi: 'hoa ngọt', line: 'nhẹ nhàng, nữ tính'},
    {kind: 'features', s: 17.04, e: 21.76, title: 'Nhỏ xíu\nbỏ túi đi đâu', hi: 'bỏ túi', items: ['Nhỏ gọn bỏ túi', 'Mang theo cả ngày', 'Bản limited']},
    {kind: 'full', s: 21.76, e: 25.0, vid: 'kho/CLIP026.mp4', title: 'Đừng theo trend\nchọn theo mood', hi: 'theo mood'},
    {kind: 'end', s: 25.0, e: 26.88, title: 'Đầu năm\nxinh theo mood', hi: 'mood', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
