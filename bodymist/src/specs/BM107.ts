import {v} from '../make';

// BDM30 · CM-107 (sheet 'Kho y tuong'). Voice: public/voice/b107.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Angel · tiệc cuối năm của lớp. Voice không đọc câu CTA cuối nên phụ đề bỏ câu đó (CTA nằm ở cảnh end).
export default v('BM107', 'angel', 'voice/b107.mp3', 28.3,
  "Váy xòe điệu đến mấy mà thiếu mùi hợp thì outfit vẫn thiếu một nửa đó. Đi tiệc cuối năm của lớp, ai cũng lo váy, lo tóc, mà quên chọn mùi. Mẹo nè: chọn mùi như chọn váy, mỗi mùi một tính cách. Váy xòe bồng bềnh kiểu tiểu thư thì ghép ngay Baby Angel, mùi tiểu thư sang chảnh, hơi điệu đà, xịt lên là cả người như bước ra từ truyện cổ tích. Bạn cùng bàn với lớp trưởng chắc chắn phải ngoái lại hỏi bạn xịt gì. Chai lại nhỏ xíu, nhét vừa túi tiệc bé tí luôn. Váy xòe đã có, mùi tiểu thư cũng có rồi.",
  [
    {kind: 'hook', s: 0, e: 3.8, tag: 'tiệc cuối năm', title: 'Váy xòe điệu\nthiếu mùi hợp?', hi: 'mùi hợp'},
    {kind: 'full', s: 3.8, e: 7.9, vid: 'kho/CLIP023.mp4', title: 'Lo váy, lo tóc\nquên chọn mùi', hi: 'quên chọn mùi'},
    {kind: 'quiz', s: 7.9, e: 11.0, title: 'Mỗi mùi\nmột tính cách', hi: 'tính cách'},
    {kind: 'scent', s: 11.0, e: 16.2, title: 'tiểu thư sang chảnh', hi: 'tiểu thư', line: 'như bước ra từ cổ tích'},
    {kind: 'full', s: 16.2, e: 21.8, img: 'bm/u-vuon-nang.jpg', title: 'Bạn cùng bàn\nngoái lại hỏi', hi: 'ngoái lại', ty: 1260},
    {kind: 'features', s: 21.8, e: 24.7, title: 'Nhỏ xíu\nvừa túi tiệc', hi: 'vừa túi tiệc'},
    {kind: 'end', s: 24.7, e: 28.3, title: 'Váy xòe có rồi\nmùi tiểu thư nữa', hi: 'mùi tiểu thư', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
