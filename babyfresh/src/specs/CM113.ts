import {v} from '../make';

// CM113: dòng sheet 'Kho y tuong' (Babyfresh) - Đêm cắm trại cùng lớp, chai lăn nhỏ trong balo
export default v('CM113', 'voice/v113.mp3', 31.464,
    "Cắm trại 2 ngày 1 đêm, balo mình phải có món này: chai lăn nách Babyfresh. Nào là chơi trò vận động, nhảy cả đêm, rồi giơ tay chụp ảnh nhóm, nách là chỗ làm việc nhiều nhất đó! Mẹo nhỏ nè: làm sạch, lau khô vùng nách, thoa vừa đủ rồi để khô tự nhiên trước khi mặc áo. Serum lá trầu không mỏng nhẹ, thấm nhanh, không bết dính, ngừa mùi tới 1 đến 3 ngày, lại có Glycerin và Allantoin dịu da. Chai nhỏ xíu nhét balo cái là xong. Giơ tay thoải mái, nhảy hết mình, đứng cạnh best friend cũng tự tin. Balo cắm trại có Babyfresh là đủ bài. Mua combo bé thơm đi học tặng một chai xịt thơm quần áo, ưu đãi có hạn nha!",
    [
      {kind: 'full', s: 0, e: 3.2, vid: 'bfv/c02.mp4', tag: 'cắm trại 2 ngày 1 đêm', title: 'Balo cắm trại\nphải có món này', hi: 'món này', fx: ['leaf'], fxl: ['gọn gàng'], brand: true},
      {kind: 'cover', s: 3.2, e: 6.0, tag: 'nhỏ gọn bỏ balo', title: 'Chai lăn nách\nBabyfresh', hi: 'Babyfresh', img: 'bf/balo.jpg', sub: 'mang theo cả chuyến'},
      {kind: 'full', s: 6.0, e: 9.3, vid: 'bfv/c13.mp4', tag: 'vận động, nhảy, chụp ảnh', title: 'Giơ tay\ncả đêm', hi: 'cả đêm', fx: ['shield'], fxl: ['tự tin']},
      {kind: 'tip', s: 9.3, e: 13.8, n: 1, title: 'Lau khô rồi\nlăn vừa đủ', hi: 'vừa đủ', img: 'bf/buoi-sang.jpg', note: 'khô tự nhiên rồi mặc áo', fx: ['dry'], fxl: ['khô ráo']},
      {kind: 'full', s: 13.8, e: 17.2, vid: 'bfv/c12.mp4', tag: 'thấm nhanh, không bết dính', title: 'Serum lá trầu\nmỏng nhẹ', hi: 'lá trầu', fx: ['leaf', 'serum'], fxl: ['lá trầu', 'không bết']},
      {kind: 'cover', s: 17.2, e: 20.3, tag: 'ngừa mùi 1–3 ngày', title: 'Thêm Glycerin\nvà Allantoin', hi: 'Allantoin', img: 'bf/hanh-lang.jpg', sub: 'dịu da dưới cánh tay'},
      {kind: 'full', s: 20.3, e: 24.5, vid: 'bfv/c03.mp4', tag: 'nhét balo là xong', title: 'Chai nhỏ xíu\nnhảy hết mình', hi: 'nhỏ xíu', fx: ['shield'], fxl: ['tự tin']},
      {kind: 'check', s: 24.5, e: 27.8, title: 'Balo cắm trại', items: ['Chai lăn Babyfresh', 'Lau khô, lăn vừa đủ', 'Khô rồi mới mặc áo']},
      {kind: 'end', s: 27.8, e: 31.464, title: 'Balo đủ bài\nđi trại thôi!', hi: 'đủ bài', img: 'bf/xe-buyt.jpg', sub: 'Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm'},
    ]);
