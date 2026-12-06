import {v} from '../make';

// BDM30 · CM-106 (sheet 'Kho y tuong'). Voice: public/voice/b106.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Angel · sống ảo quán cà phê xinh. Ảnh/clip UGC đều là chai Angel.
export default v('BM106', 'angel', 'voice/b106.mp3', 27.0,
  "Ảnh quán xinh mà thiếu chút chất tiểu thư? Chai bé xíu này lo hết. Trước tiên, chọn tính cách bạn muốn ảnh có. Muốn sang chảnh, hơi điệu đà thì chọn Baby Angel, chai nhỏ xinh bỏ túi mang đi đâu cũng được. Tiếp theo, vẽ một khung gương doodle thật nhanh quanh chai hoặc quanh ảnh, thế là có ngay khoảnh khắc soi gương của nàng tiểu thư. Cuối cùng, đặt chai vào góc khung hình cạnh ly nước, nghiêng nhẹ một chút là ảnh có hồn liền. Đi date hay đi chơi với bạn thân đều hợp luôn. Lần tới đi quán, thử ngay nha. Nghía giỏ hàng bên dưới nha.",
  [
    {kind: 'full', s: 0, e: 3.5, vid: 'bmv/k2.mp4', tag: 'sống ảo quán xinh', title: 'Ảnh quán xinh\nthiếu chất tiểu thư?', hi: 'tiểu thư'},
    {kind: 'scent', s: 3.5, e: 8.0, title: 'tiểu thư sang chảnh', hi: 'sang chảnh', line: 'hơi điệu đà một chút'},
    {kind: 'features', s: 8.0, e: 10.0, title: 'Nhỏ xinh\nbỏ túi mang theo', hi: 'bỏ túi'},
    {kind: 'full', s: 10.0, e: 15.8, img: 'bm/u-ca-phe.jpg', tag: 'bước 2', title: 'Vẽ khung gương\nquanh chai', hi: 'khung gương', ty: 1250},
    {kind: 'full', s: 15.8, e: 20.3, vid: 'bmv/k4.mp4', tag: 'bước 3', title: 'Đặt cạnh ly nước\nnghiêng nhẹ', hi: 'nghiêng nhẹ'},
    {kind: 'occasion', s: 20.3, e: 22.9, title: 'Đi date, đi chơi\nđều hợp luôn', hi: 'hợp luôn', items: ['Đi date', 'Bạn thân', 'Quán xinh', 'Sống ảo']},
    {kind: 'end', s: 22.9, e: 27.0, title: 'Lần tới đi quán\nthử ngay nha', hi: 'thử ngay', sub: 'Nghía giỏ hàng bên dưới nha'},
  ]);
