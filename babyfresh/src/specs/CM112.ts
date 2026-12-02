import {v} from '../make';

// CM112: dòng sheet 'Kho y tuong' (Babyfresh) - Sai lầm hay gặp: lăn lên da còn ướt, mặc áo vội
export default v('CM112', 'voice/v112.mp3', 33.384,
    "Lăn mãi mà vẫn thấy lo? Thử xem bạn có làm sai bước này không. Đó là lăn lên da còn ướt rồi mặc áo vội. Sản phẩm xịn mấy mà gặp da ướt, áo chạm vào lúc chưa khô thì cũng khó phát huy. Nên chỉ cần 3 bước thôi nhé. Một, lau khô nách thật kỹ. Hai, thoa vừa đủ, đừng lăn quá tay. Ba, để khô tự nhiên rồi hãy mặc áo. Serum Babyfresh chiết xuất lá trầu không, mỏng nhẹ, thấm nhanh, ngừa mùi tới 1 đến 3 ngày, đi học, tiết thể dục hay ngồi cạnh bạn cùng bàn đều tự tin. Giờ bạn biết bước sai rồi đó, hết lo thật nhẹ nhàng. Chốt combo bé thơm đi học tặng kèm chai xịt thơm quần áo, ưu đãi có hạn!",
    [
      {kind: 'full', s: 0, e: 3.3, vid: 'bfv/c06.mp4', tag: 'thử kiểm tra nha', title: 'Lăn mãi mà\nvẫn thấy lo?', hi: 'vẫn thấy lo', fx: ['shield'], fxl: ['yên tâm'], brand: true},
      {kind: 'cover', s: 3.3, e: 6.2, tag: 'lăn lúc da còn ướt', title: 'Bước hay sai\nlà bước này', hi: 'hay sai', img: 'bf/nhat-ky.jpg', sub: 'rồi mặc áo vội'},
      {kind: 'full', s: 6.2, e: 10.6, vid: 'bfv/c17.mp4', tag: 'áo chạm lúc chưa khô', title: 'Da còn ướt\nkhó phát huy', hi: 'còn ướt', fx: ['dry'], fxl: ['cần khô ráo']},
      {kind: 'tip', s: 10.6, e: 13.8, n: 1, title: 'Lau khô nách\nthật kỹ', hi: 'lau khô', img: 'bf/buoi-sang.jpg', note: 'bước đầu tiên', fx: ['dry'], fxl: ['khô ráo']},
      {kind: 'tip', s: 13.8, e: 16.4, n: 2, title: 'Thoa vừa đủ\nđừng quá tay', hi: 'vừa đủ', img: 'bf/mo-hop.jpg', note: 'một lớp mỏng thôi', fx: ['serum'], fxl: ['mỏng nhẹ']},
      {kind: 'tip', s: 16.4, e: 18.7, n: 3, title: 'Khô tự nhiên\nrồi mặc áo', hi: 'Khô tự nhiên', img: 'bf/nhat-ky-b.jpg', note: 'đừng vội nha', fx: ['dry'], fxl: ['chờ khô']},
      {kind: 'full', s: 18.7, e: 23.8, vid: 'bfv/c10.mp4', tag: 'ngừa mùi 1–3 ngày', title: 'Serum lá trầu\nthấm nhanh', hi: 'lá trầu', fx: ['leaf', 'serum'], fxl: ['lá trầu', 'mỏng nhẹ']},
      {kind: 'check', s: 23.8, e: 29.9, title: '3 bước đúng thứ tự', items: ['Lau khô thật kỹ', 'Thoa vừa đủ', 'Khô rồi mới mặc áo']},
      {kind: 'end', s: 29.9, e: 33.384, title: 'Hết lo thật\nnhẹ nhàng', hi: 'nhẹ nhàng', img: 'bf/lop-hoc.jpg', sub: 'Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm'},
    ]);
