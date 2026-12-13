import {v} from '../make';

// BDM30 · CM-446 (sheet 'Kho y tuong'). Voice: public/voice/b446.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Night · ưu đãi Noel thành set quà 3 phần. Chữ trên hình tránh kiểu banner sale; cảnh xịt vải dùng clip kho (không sản phẩm).
export default v('BM446', 'night', 'voice/b446.mp3', 29.7,
  "Cả nhà ơi, ưu đãi tặng 1 bodymist 10ml khi mua 2 xịt vải nè! Đừng coi nó là khuyến mãi thường, hãy coi đây là set quà Noel chia ba phần. Một chai xịt vải để dành cho mình, thơm cả góc phòng, cả chiếc áo đi học. Một chai để tặng bạn thân hoặc crush, quà nhỏ mà cực có gu. Còn bé bodymist 10ml thì bỏ túi, đi date lúc nào cũng sẵn sàng. Cả ba cùng tông Baby Night, ngọt sâu, ấm áp, quyến rũ, đúng chất đêm Noel se lạnh. Gom nhanh một lần là xong quà cho cả mình và người ấy. Vậy là ưu đãi này hóa ra thành cả bộ quà Noel luôn đó. Nghía giỏ hàng bên dưới nha!",
  [
    {kind: 'hook', s: 0, e: 5.9, tag: 'quà Noel', title: 'Set quà Noel\nchia 3 phần', hi: '3 phần'},
    {kind: 'full', s: 5.9, e: 11.6, vid: 'kho/CLIP020.mp4', title: 'Phần 1: thơm\náo đi học', hi: 'áo đi học'},
    {kind: 'occasion', s: 11.6, e: 15.1, title: 'Phần 2: quà\ncho bạn thân', hi: 'bạn thân', items: ['Bạn thân', 'Crush', 'Mùa lễ', 'Làm quà']},
    {kind: 'features', s: 15.1, e: 18.9, title: 'Phần 3: bé xíu\nbỏ túi', hi: 'bỏ túi', items: ['Nhỏ gọn bỏ túi', 'Đi date sẵn sàng', 'Bản limited']},
    {kind: 'scent', s: 18.9, e: 23.5, title: 'ngọt sâu, ấm áp', hi: 'ấm áp', line: 'quyến rũ đêm Noel'},
    {kind: 'full', s: 23.5, e: 25.8, vid: 'kho/CLIP036.mp4', title: 'Gom một lần\nlà xong quà', hi: 'xong quà'},
    {kind: 'end', s: 25.8, e: 29.7, title: 'Cả bộ quà Noel\ncho mình và bạn', hi: 'quà Noel', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
