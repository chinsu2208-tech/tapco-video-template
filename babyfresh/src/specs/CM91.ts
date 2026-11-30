import {v} from '../make';

// CM91: dòng sheet 'Kho y tuong' (Babyfresh) - Giảm mùi nhẹ nhàng: thứ tự trước gương buổi sáng
export default v('CM91', 'voice/v91.mp3', 27.744,
    "Sáng nào cũng lo mùi dưới cánh tay trước tiết thể dục? Đứng trước gương, làm đúng thứ tự này là nhẹ tênh nha. Một, làm sạch vùng nách. Hai, lau thật khô, đừng thoa khi da còn ướt. Ba, lăn serum Babyfresh lá trầu không, chỉ cần vừa đủ, lướt mỏng nhẹ thấm nhanh, không bết dính. Bốn, để khô tự nhiên rồi hãy mặc áo. Ngừa mùi tới 1 đến 3 ngày, bỏ balo vào là bạn cùng bàn cũng thấy bạn tự tin hẳn. Vậy là xong, đúng thứ tự thì hết lo mùi nách. Chốt combo bé thơm đi học tặng một chai xịt thơm quần áo, ưu đãi có hạn nha!",
    [
      {kind: 'full', s: 0, e: 5.6, vid: 'bfv/c16.mp4', tag: 'trước gương buổi sáng', title: 'Lo mùi trước\ntiết thể dục?', hi: 'tiết thể dục', fx: ['shield'], fxl: ['tự tin'], brand: true},
      {kind: 'tip', s: 5.6, e: 7.6, n: 1, title: 'Làm sạch\nvùng nách', hi: 'Làm sạch', img: 'bf/buoi-sang.jpg', note: 'đúng thứ tự nha', fx: ['leaf'], fxl: ['sạch sẽ']},
      {kind: 'tip', s: 7.6, e: 9.8, n: 2, title: 'Lau thật khô\nrồi mới thoa', hi: 'thật khô', img: 'bf/nhat-ky.jpg', note: 'da ướt thì khoan', fx: ['dry'], fxl: ['khô ráo']},
      {kind: 'full', s: 9.8, e: 15.1, vid: 'bfv/c01.mp4', tag: 'bước 3', title: 'Lăn Babyfresh\nvừa đủ', hi: 'vừa đủ', fx: ['serum', 'dry'], fxl: ['mỏng nhẹ', 'thấm nhanh']},
      {kind: 'tip', s: 15.1, e: 17.5, n: 4, title: 'Khô tự nhiên\nrồi mặc áo', hi: 'Khô tự nhiên', img: 'bf/hanh-lang.jpg', note: 'không bết dính', fx: ['dry'], fxl: ['chờ khô']},
      {kind: 'full', s: 17.5, e: 21.6, vid: 'bfv/c15.mp4', tag: 'ngừa mùi tới 1–3 ngày', title: 'Đeo balo\ntự tin hẳn', hi: 'tự tin', fx: ['shield'], fxl: ['tự tin']},
      {kind: 'check', s: 21.6, e: 24.3, title: 'Đúng thứ tự là xong', items: ['Làm sạch, lau thật khô', 'Lăn lượng vừa đủ', 'Khô rồi mới mặc áo']},
      {kind: 'end', s: 24.3, e: 27.744, title: 'Nhẹ tênh\nđi học nha!', hi: 'Nhẹ tênh', img: 'bf/mo-hop.jpg', sub: 'Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm'},
    ]);
