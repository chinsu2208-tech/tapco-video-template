import {v} from '../make';

// BDM30 · CM-103 (sheet 'Kho y tuong'). Voice: public/voice/b103.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Night · hẹn hò dạo chợ đêm.
export default v('BM103', 'night', 'voice/b103.mp3', 28.42,
  "Đi date chợ đêm mà chỉ xịt nước hoa ở nhà thì hơi phí đó nha. Chợ đêm là buổi đi bộ dài, vừa ăn vừa chụp hình, thơm lúc ra khỏi nhà thôi chưa đủ đâu. Mẹo nhỏ nè. Một, chọn mùi hợp không khí buổi hẹn. Đèn lồng vàng ấm thì hợp mùi ngọt sâu, ấm áp, quyến rũ như Baby Night. Hai, bỏ chai bỏ túi vào túi xách, bé xíu mà crush ngồi cạnh cũng không biết bạn mang theo. Ba, đi dạo một vòng, xịt lại một chút là lại thơm ngọt như mới ra khỏi nhà. Vậy là date chợ đêm của bạn có đủ outfit, đèn lồng và mùi hương xịn. Nghía giỏ hàng bên dưới nha.",
  [
    {kind: 'full', s: 0, e: 3.42, vid: 'kho/CLIP020.mp4', tag: 'date chợ đêm', title: 'Chỉ xịt ở nhà\nthì hơi phí', hi: 'hơi phí'},
    {kind: 'occasion', s: 3.42, e: 8.6, title: 'Đi bộ dài\nvừa ăn vừa chụp', hi: 'vừa chụp', items: ['Chợ đêm', 'Đi date', 'Ăn vặt', 'Chụp hình']},
    {kind: 'scent', s: 8.6, e: 14.34, title: 'ngọt sâu, ấm áp', hi: 'ấm áp', line: 'hợp đèn lồng vàng ấm'},
    {kind: 'features', s: 14.34, e: 18.54, title: 'Mẹo 2: bỏ túi\nmang theo', hi: 'bỏ túi', items: ['Nhỏ gọn bỏ túi', 'Crush không biết', 'Bản limited']},
    {kind: 'hook', s: 18.54, e: 21.88, tag: 'mẹo 3', title: 'Dạo một vòng\nxịt lại chút', hi: 'xịt lại'},
    {kind: 'full', s: 21.88, e: 25.2, vid: 'kho/CLIP019.mp4', title: 'Đủ outfit\nđèn lồng, mùi xịn', hi: 'mùi xịn'},
    {kind: 'end', s: 25.2, e: 28.42, title: 'Date chợ đêm\nthơm ngọt', hi: 'thơm ngọt', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
