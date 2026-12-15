import {v} from '../make';

// BDM30 · CM-444 (sheet 'Kho y tuong'). Voice: public/voice/b444.mp3, mốc cảnh theo faster-whisper.
// Bản 1 mùi Angel · cuối năm chọn đúng vai tiểu thư. UGC Angel: u-ca-phe (mở đầu), clip k3 (xe buýt). Chữ trên hình không nhắc deal/mã giảm.
export default v('BM444', 'angel', 'voice/b444.mp3', 29.8,
  // Phụ đề khớp voice (căn chữ cột F theo mốc từng từ faster-whisper, 15/12). Kịch bản gốc:
  // Cả nhà ơi, cuối năm shop có deal và mã giảm xinh nè! Mà sale xong nhớ chọn đúng vai nha. Hôm nay bạn muốn làm tiểu thư điệu đà đúng không? Vậy Baby Angel chính là chai sinh ra cho vai đó, xịt một cái là tự tin như nhân vật chính luôn. Đi date, đi tiệc cuối năm hay chụp ảnh cùng bạn thân, cứ diện outfit nơ xinh rồi xịt Angel là chốt hạ cực đỉnh. Chai nhỏ xíu bỏ túi, cưng xỉu, mang đi học hay đi chơi đều tiện. Bản limited nên có mã giảm là phải rinh liền cho đỡ tiếc. Lưu video lại để lúc chốt đơn khỏi quên nha. Cuối năm này làm tiểu thư thôi, nghía giỏ hàng bên dưới nha!
  [
    {s: 0.00, e: 2.09, t: "Cả nhà ơi, cuối năm shop có deal và mã"},
    {s: 2.09, e: 3.05, t: "giảm xinh nè!"},
    {s: 3.05, e: 5.05, t: "Mà sale xong nhớ chọn đúng vai nha"},
    {s: 5.05, e: 6.73, t: "Hôm nay bạn muốn làm tiểu thư điệu đà"},
    {s: 6.73, e: 9.07, t: "đúng không? Vậy Baby Angel chính là chai sinh ra"},
    {s: 9.07, e: 11.09, t: "cho vai đó, xịt một cái là tự tin như"},
    {s: 11.09, e: 12.17, t: "nhân vật chính luôn"},
    {s: 12.17, e: 13.85, t: "Đi date, đi tiệc cuối năm hay chụp ảnh"},
    {s: 13.85, e: 15.43, t: "cùng bạn thân, cứ diện outfit nơ xinh"},
    {s: 15.43, e: 17.39, t: "rồi xịt Angel là chốt hạ cực đỉnh"},
    {s: 17.39, e: 18.69, t: "Chai nhỏ xíu bỏ túi"},
    {s: 18.69, e: 20.89, t: "cưng xỉu, mang đi học hay đi chơi đều tiện"},
    {s: 20.89, e: 22.66, t: "Bản limited nên có mã giảm là phải"},
    {s: 22.66, e: 23.74, t: "rinh liền cho đỡ tiếc"},
    {s: 23.74, e: 25.31, t: "Lưu video lại để lúc chốt đơn khỏi"},
    {s: 25.31, e: 27.76, t: "quên nha. Cuối năm này làm tiểu thư thôi"},
    {s: 27.76, e: 29.19, t: "nghía giỏ hàng bên dưới nha!"},
  ],
  [
    {kind: 'full', s: 0, e: 4.9, img: 'bm/u-ca-phe.jpg', tag: 'cuối năm', title: 'Nhớ chọn\nđúng vai nha', hi: 'đúng vai'},
    {kind: 'hook', s: 4.9, e: 7.4, title: 'Muốn làm\ntiểu thư điệu đà?', hi: 'tiểu thư'},
    {kind: 'scent', s: 7.4, e: 12.0, title: 'tiểu thư sang chảnh', hi: 'tiểu thư', line: 'tự tin như nhân vật chính'},
    {kind: 'occasion', s: 12.0, e: 17.3, title: 'Outfit nơ xinh\nrồi xịt Angel', hi: 'nơ xinh', items: ['Đi date', 'Tiệc cuối năm', 'Chụp ảnh', 'Bạn thân']},
    {kind: 'full', s: 17.3, e: 20.8, vid: 'bmv/k3.mp4', title: 'Nhỏ xíu bỏ túi\nđi học, đi chơi', hi: 'bỏ túi'},
    {kind: 'features', s: 20.8, e: 25.7, title: 'Bản limited\nlưu lại kẻo quên', hi: 'limited', items: ['Nhỏ gọn bỏ túi', 'Cưng xỉu', 'Bản limited']},
    {kind: 'end', s: 25.7, e: 29.8, title: 'Cuối năm này\nlàm tiểu thư', hi: 'tiểu thư', sub: 'Bản giới hạn, số lượng có hạn'},
  ]);
