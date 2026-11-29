import {v} from '../make';

// BDM30 · CM-104 (sheet 'Kho y tuong'). Voice: public/voice/b104.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Night · tiệc sinh nhật tối. Voice không đọc câu CTA cuối nên phụ đề bỏ câu đó (CTA nằm ở cảnh end).
export default v('BM104', 'night', 'voice/b104.mp3', 24.6,
  "Sinh nhật bạn thân buổi tối mà outfit xong rồi, bạn đã nghĩ tới mùi chưa? Tiệc tối thì mùi cũng phải có mood buổi tối nha. Mình chọn Baby Night, ngọt sâu, ấm áp, quyến rũ, kiểu vừa bước vào là cả bàn tiệc quay sang hỏi bạn xịt gì thế. Xịt một chút trước khi ra khỏi nhà, rồi nhét chai nhỏ vào túi, đi cùng bạn từ lúc chuẩn bị tới lúc thổi nến cắt bánh. Cute mà có chiều sâu, đúng chất best friend của bữa tiệc luôn. Vậy nên outfit xong thì nhớ chốt bằng mùi nữa nha.",
  [
    {kind: 'full', s: 0, e: 3.82, vid: 'kho/CLIP036.mp4', tag: 'sinh nhật bạn thân', title: 'Outfit xong\nmùi thì sao?', hi: 'mùi'},
    {kind: 'occasion', s: 3.82, e: 6.3, title: 'Tiệc tối cần\nmood buổi tối', hi: 'buổi tối', items: ['Tiệc sinh nhật', 'Buổi tối', 'Bạn thân', 'Đi chơi']},
    {kind: 'scent', s: 6.3, e: 12.66, title: 'ngọt sâu, ấm áp', hi: 'ngọt sâu', line: 'cả bàn tiệc hỏi xịt gì'},
    {kind: 'features', s: 12.66, e: 18.4, title: 'Xịt trước khi đi\nnhét túi mang theo', hi: 'nhét túi', items: ['Nhỏ gọn bỏ túi', 'Tới lúc thổi nến', 'Bản limited']},
    {kind: 'hook', s: 18.4, e: 21.62, tag: 'best friend của tiệc', title: 'Cute mà có\nchiều sâu', hi: 'chiều sâu'},
    {kind: 'end', s: 21.62, e: 24.6, title: 'Outfit xong\nchốt bằng mùi', hi: 'chốt bằng mùi', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
