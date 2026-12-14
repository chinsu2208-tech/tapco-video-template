# Y2K DEAL — template kênh phụ TikTok săn deal (style Y2K / ảnh film CCD)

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
