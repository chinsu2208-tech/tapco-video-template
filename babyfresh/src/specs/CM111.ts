import {v} from '../make';

// CM111: dòng sheet 'Kho y tuong' (Babyfresh) - So sánh cách dùng: sáng trễ giờ, lăn nách gọn nhất
export default v('CM111', 'voice/v111.mp3', 29.328,
    "Sáng nào cũng trễ giờ, mình chọn món nào gọn nhất? Mình chọn lăn nách Babyfresh, vì chỉ tốn vài giây thôi. Mẹo nè: lau khô nách, lăn một đường serum lá trầu không, rồi buông ra đi buộc tóc, xỏ giày, nhét sách vào balo. Serum mỏng nhẹ, thấm ráo lúc nào không hay, xong mới mặc áo, không bết dính. Đi học, tiết thể dục hay ngồi cạnh bạn cùng bàn, best friend cũng thấy mình tự tin hẳn, ngừa mùi tới 1 đến 3 ngày, tùy cơ địa. Vậy là sáng nào cũng gọn, không trễ giờ. Combo bé thơm đi học đang tặng kèm chai xịt thơm quần áo, ưu đãi có hạn, chốt liền nha!",
    [
      {kind: 'full', s: 0, e: 2.9, vid: 'bfv/c16.mp4', tag: 'chọn món gọn nhất', title: 'Sáng nào cũng\ntrễ giờ?', hi: 'trễ giờ', fx: ['leaf'], fxl: ['gọn gàng'], brand: true},
      {kind: 'cover', s: 2.9, e: 5.8, tag: 'chỉ vài giây thôi', title: 'Mình chọn\nlăn Babyfresh', hi: 'Babyfresh', img: 'bf/buoi-sang.jpg', sub: 'nhanh gọn mỗi sáng'},
      {kind: 'full', s: 5.8, e: 9.0, vid: 'bfv/c01.mp4', tag: 'lau khô nách trước', title: 'Lăn một đường\nserum lá trầu', hi: 'lá trầu', fx: ['leaf'], fxl: ['lá trầu không']},
      {kind: 'full', s: 9.0, e: 11.9, vid: 'bfv/c15.mp4', tag: 'tranh thủ lúc chờ khô', title: 'Buộc tóc, xỏ giày\nxếp balo', hi: 'xếp balo', fx: ['dry'], fxl: ['chờ khô']},
      {kind: 'cover', s: 11.9, e: 16.0, tag: 'không bết dính', title: 'Mỏng nhẹ\nthấm ráo nhanh', hi: 'thấm ráo', img: 'bf/mo-hop.jpg', sub: 'khô rồi mới mặc áo'},
      {kind: 'full', s: 16.0, e: 20.2, vid: 'bfv/c14.mp4', tag: 'ngừa mùi 1–3 ngày, tùy cơ địa', title: 'Ngồi cạnh bạn\nvẫn tự tin', hi: 'tự tin', fx: ['shield'], fxl: ['tự tin']},
      {kind: 'check', s: 20.2, e: 24.6, title: 'Gọn trong vài giây', items: ['Lau khô nách', 'Lăn một đường serum', 'Khô rồi mới mặc áo']},
      {kind: 'end', s: 24.6, e: 29.328, title: 'Sáng nào\ncũng gọn!', hi: 'cũng gọn', img: 'bf/ghe-da.jpg', sub: 'Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm'},
    ]);
