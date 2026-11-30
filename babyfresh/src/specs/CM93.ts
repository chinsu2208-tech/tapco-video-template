import {v} from '../make';

// CM93: dòng sheet 'Kho y tuong' (Babyfresh) - Selfie với best friend, choàng vai thoải mái
export default v('CM93', 'voice/v93.mp3', 31.08,
    "Giơ tay selfie với best friend mà vẫn thấy lấn cấn thì đúng là tiếc hết cả buổi đi chơi. Muốn choàng vai thật thoải mái, hãy chuẩn bị nách từ ở nhà với ba bước siêu dễ. Một, làm sạch và lau khô vùng dưới cánh tay. Hai, lăn Babyfresh vừa đủ. Serum lá trầu không mỏng nhẹ, thấm nhanh, không bết dính, ngừa mùi một đến ba ngày, nghe là mê luôn. Ba, để khô tự nhiên rồi hãy mặc áo. Xong, giơ tay thoải mái, tự tin tạo dáng cả buổi. Mang theo balo và cả sự tự tin nhé. Combo bé thơm đi học tặng kèm chai xịt thơm quần áo, ưu đãi có hạn, chốt liền để selfie với best friend không còn lấn cấn nha!",
    [
      {kind: 'full', s: 0, e: 4.6, vid: 'bfv/c13.mp4', tag: 'giơ tay thoải mái', title: 'Selfie với\nbest friend', hi: 'best friend', fx: ['shield'], fxl: ['tự tin'], brand: true},
      {kind: 'full', s: 4.6, e: 8.4, vid: 'bfv/c10.mp4', tag: '3 bước siêu dễ', title: 'Chuẩn bị nách\ntừ ở nhà', hi: 'từ ở nhà', fx: ['leaf'], fxl: ['gọn gàng']},
      {kind: 'tip', s: 8.4, e: 10.8, n: 1, title: 'Làm sạch\nvà lau khô', hi: 'lau khô', img: 'bf/buoi-sang.jpg', note: 'dưới cánh tay', fx: ['dry'], fxl: ['khô ráo']},
      {kind: 'tip', s: 10.8, e: 14.0, n: 2, title: 'Lăn Babyfresh\nvừa đủ', hi: 'vừa đủ', img: 'bf/mo-hop.jpg', note: 'lượng vừa đủ thôi', fx: ['serum'], fxl: ['mỏng nhẹ']},
      {kind: 'full', s: 14.0, e: 17.6, vid: 'bfv/c02.mp4', tag: 'thấm nhanh, không bết dính', title: 'Serum lá trầu\nmỏng nhẹ', hi: 'lá trầu', fx: ['leaf', 'serum'], fxl: ['lá trầu', 'không bết']},
      {kind: 'tip', s: 17.6, e: 20.0, n: 3, title: 'Khô tự nhiên\nrồi mặc áo', hi: 'Khô tự nhiên', img: 'bf/nhat-ky-b.jpg', note: 'đừng vội nha', fx: ['dry'], fxl: ['chờ khô']},
      {kind: 'full', s: 20.0, e: 24.5, vid: 'bfv/c03.mp4', tag: 'mang theo balo nhé', title: 'Giơ tay\nthoải mái', hi: 'thoải mái', fx: ['shield'], fxl: ['tự tin']},
      {kind: 'check', s: 24.5, e: 27.6, title: '3 bước trước khi đi', items: ['Làm sạch, lau khô', 'Lăn vừa đủ', 'Khô rồi mới mặc áo']},
      {kind: 'end', s: 27.6, e: 31.08, title: 'Tạo dáng\ncả buổi nha!', hi: 'Tạo dáng', img: 'bf/ghe-da.jpg', sub: 'Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm'},
    ]);
