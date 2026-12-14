# Y2K — template Remotion style Y2K / ảnh film CCD (DEAL1 săn deal + VD06 meme tapyclassy)

Remotion 9:16 (1080x1920, 30fps). Kênh 1 TAP = scrapbook, kênh 2 Tapy = meme, kênh 3 = Y2K CCD (khung ngắm, REC, date stamp cam, hạt film, sticker ngôi sao, viên chrome).
Mẫu: composition `DEAL1-SanDeal` (script: `src/scripts/deal1.ts`).

## Cảnh (`kind`)
- `hook`: `title`, `sub`, `off` ("-30%")
- `deal`: `rank`, `name`, `oldPrice`, `newPrice`, `off`. Hàng chưa được nói giá (SUMMERLAB): `hidePrice: true` + `hideLabel`
- `list`: `title` + `items` (tối đa 4 dòng)
- `flash`: `label` + `time` (giờ kết thúc deal, phải khớp deal thật)
- `cta`: ảnh polaroid + `title` kêu gọi comment (không dẫn link)
- Chung: `media` (public/media), `focus {x,y,zoom}`, `caption` (tối đa 2 dòng), `seconds` (mặc định 2)

## Cách dùng
```
npm install
npm run studio
node render-stills.mjs safe   # ảnh tĩnh từng cảnh + khung vùng an toàn, để Sếp duyệt
node render-stills.mjs        # ảnh tĩnh sạch
npx remotion render src/index.ts DEAL1-SanDeal out/DEAL1.mp4   # chỉ render sau khi duyệt ảnh tĩnh
```

## Luật
- Vùng an toàn TikTok x 130–850, y 220–1380 (`src/theme.ts`).
- Giá trong script mẫu là số giả. Giá thật lấy từ Sheet sau khi Sếp duyệt.
- CTA chỉ kêu gọi comment. Hàng SUMMERLAB không nói giá/giá combo khi chưa duyệt.
- `public/media/*.png` là ảnh mẫu giả giữ bố cục, thay bằng ảnh/clip thật.
- Font: Unbounded, Be Vietnam Pro, VT323 (đều có tiếng Việt, nằm trong `public/fonts`).

## VD06 — video meme kênh tapyclassy (3 video/đêm), style Y2K
File `src/MemeY2K.tsx`, composition `VD06-MemeY2K` (spec mẫu `src/memeSpecs/vd06.ts`) và `VD06-MemeY2K-Review` (mẫu thẻ review + hỏi đáp, nội dung là câu mẫu).
**Dùng đúng kiểu spec của `MemeVideo`** (`voice`, `caps:[bắt đầu, kết thúc, câu][]`, `scenes:[{s,e,bg,photo,mode,title,titleY,list,note,stickers,review,qa}]`, tuỳ chọn `day/total`) nên pipeline hiện có sinh spec được cho cả 2 style: chọn template ở cột L "Kiểu video".
Khác MemeVideo: không sticker nổ, không thẻ nghiêng, không punch; Y2K CCD, cross-dissolve mềm, chữ trong vùng an toàn x130–850, y220–1380, caption karaoke tô chanh từng từ (tối đa 2 dòng, ~48 ký tự).
Ảnh tĩnh duyệt trước: `node render-stills-meme.mjs safe` (ra `out/stills-meme-safe/<id>/`), bỏ `safe` để ra bản sạch. Render video chỉ sau khi duyệt:
`npx remotion render src/index.ts VD06-MemeY2K out/VD06.mp4 --props=...` (hoặc đổi spec trong `Root.tsx`).
Khác nhau giữa 3 video/đêm chỉ là file spec `src/memeSpecs/<tên>.ts` + đăng ký composition trong `Root.tsx`.
`review` và `qa` chỉ dùng review/comment thật nguyên văn.
