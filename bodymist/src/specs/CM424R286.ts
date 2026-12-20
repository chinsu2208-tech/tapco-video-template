import {v} from '../make';

// BDM30 · CM-424 (sheet 'Kho y tuong' dòng 286). Voice: public/voice/b286.mp3. Phụ đề theo cụm câu kịch bản, mốc căn vào nhịp nghỉ của voice (ffmpeg silencedetect).
// Template: bodymist theme angel. Cột L ghi Scrapbook doodle nhưng dòng là BDM30 nên dùng bodymist (như các ca trước). Cảnh người = clip kho chung (không có sản phẩm).
export default v('CM424R286', 'angel', 'voice/b286.mp3', 24.25,
  [
    {"s": 0.67, "e": 1.88, "t": "Khăn len Noel xinh vậy mà chưa có"},
    {"s": 1.88, "e": 3.47, "t": "mùi tiểu thư thì hơi phí đó"},
    {"s": 3.47, "e": 5.01, "t": "Outfit nào cũng có tính cách riêng"},
    {"s": 5.01, "e": 6.95, "t": "Chiếc khăn quàng bồng bềnh đi dạo phố Noel"},
    {"s": 6.95, "e": 7.45, "t": "nhìn là thấy điệu đà"},
    {"s": 7.45, "e": 8.79, "t": "sang chảnh rồi"},
    {"s": 8.79, "e": 10.06, "t": "Vậy thì mùi hợp nhất chính là Baby Angel"},
    {"s": 10.06, "e": 11.59, "t": "mùi của nàng tiểu thư hơi điệu đà"},
    {"s": 11.59, "e": 12.47, "t": "Mẹo nhỏ nè"},
    {"s": 12.47, "e": 13.42, "t": "thử xịt nhẹ một cái lên khăn"},
    {"s": 13.42, "e": 14.83, "t": "nhớ xịt cách xa một chút"},
    {"s": 14.83, "e": 16.08, "t": "rồi quàng lên cổ đi date là thơm"},
    {"s": 16.08, "e": 17.31, "t": "ngọt cả đoạn đường luôn"},
    {"s": 17.31, "e": 18.87, "t": "Chai nhỏ xíu bỏ túi"},
    {"s": 18.87, "e": 20.06, "t": "mang theo đi chơi với best friend"},
    {"s": 20.06, "e": 20.86, "t": "cũng tiện"},
    {"s": 20.86, "e": 22.78, "t": "Đúng chất tiểu thư Noel là đây chứ đâu"},
    {"s": 22.78, "e": 23.84, "t": "Nghía giỏ hàng bên dưới nha"},
  ],
  [
    {"kind": "full", "s": 0.0, "e": 3.47, "vid": "kho/CLIP023.mp4", "tag": "Noel", "title": "Khăn len Noel\nthiếu mùi tiểu thư", "hi": "tiểu thư"},
    {"kind": "hook", "s": 3.47, "e": 5.01, "tag": "Noel", "title": "Outfit nào cũng\ncó tính cách riêng", "hi": "tính cách"},
    {"kind": "full", "s": 5.01, "e": 8.79, "vid": "kho/CLIP020.mp4", "title": "Khăn xinh\ndạo phố Noel", "hi": "dạo phố"},
    {"kind": "scent", "s": 8.79, "e": 11.59, "title": "tiểu thư, hơi điệu đà", "hi": "tiểu thư"},
    {"kind": "full", "s": 11.59, "e": 14.83, "vid": "kho/CLIP026.mp4", "title": "Xịt nhẹ lên khăn\nnhớ xịt cách xa", "hi": "cách xa"},
    {"kind": "hook", "s": 14.83, "e": 17.31, "tag": "mẹo nhỏ", "title": "Quàng khăn lên\nđi date nha", "hi": "đi date"},
    {"kind": "occasion", "s": 17.31, "e": 20.86, "title": "Bỏ túi đi chơi\nvới best friend", "hi": "best friend", "items": ["Dạo phố Noel", "Đi date", "Best friend", "Bỏ túi"]},
    {"kind": "end", "s": 20.86, "e": 24.25, "title": "Đúng chất\ntiểu thư Noel", "hi": "tiểu thư"},
  ]);
