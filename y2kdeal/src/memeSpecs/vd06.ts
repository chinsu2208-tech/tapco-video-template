import type { MemeSpec } from "../MemeY2K";
// VD06 · Meme tapyclassy (xịt vải XV50) — spec MẪU. Chỉ xem bố cục, chưa có voice (bỏ trống = không tiếng).
// Ảnh trong public/media là ảnh giả giữ chỗ; spec thật do pipeline sinh từ dòng "Voice xong" trong Content Pipeline.
export const vd06: MemeSpec = {
  caps: [
    [0.0, 2.8, "Bạn cùng bàn hỏi: ai thơm vậy ta?"],
    [2.8, 5.4, "Hóa ra áo đi học xịt chút mùi vải"],
    [5.4, 9.0, "Xịt hai đến ba lần vào mặt trong áo"],
    [9.0, 12.0, "Cầm chai cách mười lăm đến hai mươi phân"],
    [12.0, 14.5, "Chờ khô năm phút là mặc được"],
    [14.5, 17.5, "Đi học tự tin hơn một chút"],
    [17.5, 20.5, "Nghía giỏ hàng bên dưới nha"],
  ],
  scenes: [
    { s: 0, e: 5.4, bg: "pink", mode: "full", photo: "media/bodymist.png", title: ["BẠN CÙNG BÀN:", "“AI THƠM VẬY TA?”"], titleY: 430, stickers: [{ type: "sparkle", x: 200, y: 760, size: 90 }, { type: "heart", x: 770, y: 800, size: 90 }] },
    { s: 5.4, e: 14.5, bg: "blue", mode: "card", photo: "media/fabric.png", title: ["XỊT 3 BƯỚC"], titleY: 320, list: ["Xịt 2–3 lần mặt trong áo", "Cách 15–20 cm", "Chờ khô 5 phút"] },
    { s: 14.5, e: 17.5, bg: "lime", mode: "none", title: ["ĐI HỌC", "TỰ TIN HƠN"], titleY: 640, note: "chuyện nhỏ thôi nha" },
    { s: 17.5, e: 20.5, bg: "violet", mode: "full", photo: "media/babyfresh.png", title: ["NGHÍA GIỎ HÀNG", "BÊN DƯỚI NHA"], titleY: 560, stickers: [{ type: "star", x: 740, y: 900, size: 100 }] },
  ],
};
// Mẫu thẻ đánh giá + hỏi đáp (nội dung dưới là CÂU MẪU để xem bố cục; bản thật chỉ dùng review/comment thật nguyên văn)
export const vd06Review: MemeSpec = {
  day: 7,
  caps: [[0.3, 3.5, "Ngày bảy: đọc đánh giá năm sao của khách"], [3.5, 7.5, "Có bạn hỏi: xịt xong hơi hắc thì sao?"]],
  scenes: [
    { s: 0, e: 3.5, bg: "pink", mode: "none", title: ["ĐÁNH GIÁ", "5 SAO"], titleY: 480, review: { stars: 5, y: 640, text: "Câu đánh giá mẫu để xem bố cục thẻ review.", src: "Khách Shopee · mẫu" } },
    { s: 3.5, e: 7.5, bg: "lime", mode: "none", title: ["GIẢI ĐÁP", "NHANH"], titleY: 480, qa: { user: "Khách hỏi (câu mẫu)", q: "Xịt xong hơi hắc thì có sao không shop?", a: "Chờ 2–3 phút cho mùi dịu lại rồi ngửi lại nha!", y: 640 } },
  ],
};
