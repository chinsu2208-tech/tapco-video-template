import { Scene } from "../Template";
// DEAL1 · Săn deal hôm nay — script MẪU. Giá dưới đây chỉ là số giả để xem bố cục,
// giá thật lấy từ Sheet sau khi Sếp duyệt. Hàng SUMMERLAB: dùng hidePrice (chưa được nói giá).
export const DEAL1_SCENES: Scene[] = [
  { kind: "hook", media: "bodymist.png", title: "Deal hôm nay\nxịn lắm nha", sub: "3 món đáng chốt", off: "-30%", caption: "Hôm nay có ba món đang giảm, xem nhanh nha.", seconds: 2.5 },
  { kind: "deal", rank: 1, media: "bodymist.png", focus: { x: 50, y: 55, zoom: 1.15 }, name: "Body mist BDM30", oldPrice: "129k", newPrice: "89k", off: "-31%", caption: "Body mist BDM30 đang giảm sâu nhất hôm nay." },
  { kind: "deal", rank: 2, media: "babyfresh.png", focus: { x: 50, y: 55, zoom: 1.15 }, name: "Babyfresh lăn nách", oldPrice: "99k", newPrice: "69k", off: "-30%", caption: "Babyfresh lăn nách gọn, bỏ túi mang đi học." },
  { kind: "deal", rank: 3, media: "bagshoe.png", focus: { x: 50, y: 60, zoom: 1.1 }, name: "Baby Bag + Baby Shoes", hidePrice: true, hideLabel: "Xem giỏ hàng", caption: "Combo đồ vải đi học, chi tiết nằm trong giỏ hàng." },
  { kind: "list", media: "fabric.png", title: "Top deal hôm nay", items: [{ name: "Body mist BDM30", price: "89k", old: "129k" }, { name: "Babyfresh lăn nách", price: "69k", old: "99k" }, { name: "Xịt vải", price: "59k", old: "79k" }], seconds: 3 },
  { kind: "flash", media: "bodymist.png", label: "Deal kết thúc lúc", time: "23:59", caption: "Săn trước giờ này nha, hết deal là về giá cũ.", seconds: 2.5 },
  { kind: "cta", media: "babyfresh.png", title: "Comment “DEAL”\nđể nhận nhắc deal", seconds: 2.5 },
];
