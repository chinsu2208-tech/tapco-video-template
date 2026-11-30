import {v} from '../make';

// CM92: dòng sheet 'Kho y tuong' (Babyfresh) - Lá trầu không hỗ trợ làm sạch
export default v('CM92', 'voice/v92.mp3', 29.88,
    "Nách có mùi lúc ngồi cạnh bạn cùng bàn? Đừng vội che, phải làm sạch trước đã! Bí quyết nằm ở lá trầu không trong Babyfresh, siêu hỗ trợ làm sạch và giảm mùi ngay vùng nách, từ tiết thể dục đến lúc đeo balo về nhà. Nhớ ba bước nha. Một, làm sạch nách. Hai, lau thật khô. Ba, thoa vừa đủ rồi để khô tự nhiên trước khi mặc áo. Serum mỏng nhẹ, thấm nhanh, không bết dính, ngừa mùi tới 1 đến 3 ngày. Có thêm Glycerin và Allantoin dịu da nữa. Đi học tự tin như best friend của chính mình! Combo bé thơm đi học tặng kèm chai xịt thơm quần áo, ưu đãi có hạn, chốt liền nha!",
    [
      {kind: 'full', s: 0, e: 4.0, vid: 'bfv/c14.mp4', tag: 'đừng vội che nha', title: 'Ngồi cạnh\nbạn cùng bàn', hi: 'bạn cùng bàn', fx: ['shield'], fxl: ['tự tin'], brand: true},
      {kind: 'cover', s: 4.0, e: 8.5, tag: 'làm sạch trước đã', title: 'Bí quyết\nlá trầu không', hi: 'lá trầu không', img: 'bf/mo-hop.jpg', sub: 'hỗ trợ làm sạch vùng nách'},
      {kind: 'full', s: 8.5, e: 11.7, vid: 'bfv/c12.mp4', tag: 'cả ngày đi học', title: 'Từ tiết thể dục\nđến lúc về nhà', hi: 'về nhà', fx: ['leaf'], fxl: ['lá trầu']},
      {kind: 'tip', s: 11.7, e: 14.3, n: 1, title: 'Làm sạch\nlau thật khô', hi: 'lau thật khô', img: 'bf/buoi-sang.jpg', note: 'bước 1 và 2', fx: ['dry'], fxl: ['khô ráo']},
      {kind: 'tip', s: 14.3, e: 17.0, n: 3, title: 'Thoa vừa đủ\nchờ khô mặc áo', hi: 'chờ khô', img: 'bf/nhat-ky-b.jpg', note: 'khô tự nhiên', fx: ['dry'], fxl: ['chờ khô']},
      {kind: 'full', s: 17.0, e: 21.0, vid: 'bfv/c17.mp4', tag: 'không bết dính', title: 'Serum mỏng nhẹ\nthấm nhanh', hi: 'thấm nhanh', fx: ['serum', 'dry'], fxl: ['mỏng nhẹ', 'thấm nhanh']},
      {kind: 'check', s: 21.0, e: 25.5, title: 'Nhớ 3 bước nha', items: ['Làm sạch nách', 'Lau thật khô', 'Thoa vừa đủ, chờ khô']},
      {kind: 'end', s: 25.5, e: 29.88, title: 'Tự tin\nđi học nha!', hi: 'Tự tin', img: 'bf/lop-hoc.jpg', sub: 'Mẹo chung, dùng theo hướng dẫn trên nhãn sản phẩm'},
    ]);
