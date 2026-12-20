# Template bodymist

Template video 9:16 (1080x1920, 30fps) cho **dòng xịt body Baby** (5 mùi, bản limited, nhỏ gọn bỏ túi, lưu hương 2–4 tiếng), tạo 06/11/2026.
Style: ngọt ngào, kẹo ngọt, đáng yêu, hợp đi date và mùa lễ. Mỗi mùi có bảng màu + họa tiết + tính cách riêng.
Brand theo nhãn chai: **Summer Lab** (sửa `BRAND` trong `src/theme.ts` nếu cần). Chai thật: 30ml, bơm trong suốt, nhãn mascot gấu.

## 5 mùi (`src/theme.ts`)
| key | Tên | Hương / tính cách | Màu | Họa tiết |
|---|---|---|---|---|
| `puffy` | Baby Puffy | hương phấn em bé | xanh baby (theo nhãn) | mây |
| `soft` | Baby Soft | hoa ngọt mềm, nhẹ nhàng, nữ tính | vàng bơ (theo nhãn) | hoa rơi |
| `night` | Baby Night | ngọt sâu, ấm áp, quyến rũ | tím lavender, nền đêm + sao vàng | trăng + sao |
| `angel` | Baby Angel | tiểu thư sang chảnh, hơi điệu đà | hồng phấn + kem ngọc trai (theo nhãn) | ngọc trai + nơ |
| `joy` | Baby Joy | kẹo nho đáng yêu | hồng kẹo + tím nho (theo nhãn) | chùm nho + kẹo |
| `mix` | (bản 5 mùi) | | hồng kẹo | tim + kẹo nhiều màu |

## Ảnh (`public/bm/`)
Nguồn: Drive thư mục BDM30 (https://drive.google.com/drive/folders/12aI6q-UDPq8ROke_AwOoBvEMGcYbYwUn).
- `bottle-<mùi>.png`: chai thật đã tách nền, dựng thẳng, cao 1000px. Component `Bottle` dùng mặc định (truyền `drawn` để dùng chai vẽ dự phòng).
- `sp-<mùi>.jpg`: ảnh gốc nền trắng.
- `u-*.jpg` (720x1280): 7 ảnh UGC, **đều là chai Baby Angel** — chỉ dùng cho video/cảnh Angel hoặc cảnh chung (đi date): `u-selfie-rap` (selfie rạp phim), `u-rap-phim` (cầm chai trước rạp), `u-ca-phe`, `u-xe-buyt`, `u-da-ngoai` (picnic, chai trên khăn), `u-vuon-nang` (xịt cổ tay), `u-nu-sinh-xit` (xịt ngoài sân).
- `public/bmv/k1–k5.mp4`: 5 clip Kling (gốc .mov trong thư mục Drive BDM30_UGC_SP), cắt 7s, nén 720x1280 30fps không tiếng, dùng ở cảnh `full` (`vid`). Đã xem khung hình: **cả 5 clip đều là chai nhãn hồng, chữ "Angel" tím → Baby Angel** (nhãn AI hơi méo; k1, k5 thấy rõ nhất). Chỉ dùng như ảnh UGC: video Angel hoặc cảnh chung của bản mix không nêu tên mùi khác.

| file | mùi | cảnh |
|---|---|---|
| `k1.mp4` | Angel | nữ sinh áo khoác xanh, công viên trước cổng trường, đưa chai sát camera |
| `k2.mp4` | Angel | áo len trắng, quán cà phê sách, cầm chai lắc nhẹ |
| `k3.mp4` | Angel | áo len tím trên xe buýt, xịt lên người, móc gấu ở balo |
| `k4.mp4` | Angel | tối, quán trà sữa đèn dây lung linh, cầm chai cạnh ly trà sữa (hợp Noel/đi chơi tối) |
| `k5.mp4` | Angel | yếm jean, trạm xe buýt trước cổng trường, đưa chai sát camera rồi xịt cổ tay |

**Clip cặp đôi không có sản phẩm** (`public/bmv/c*.mp4`, từ Kho ảnh CLIP008–017, Brand = Chung; đã xem khung, không dính chai nào → dùng được cho MỌI mùi, hợp ý crush / đi date / đi chơi tối):

| file | cảnh |
|---|---|
| `c008.mp4` | tối, trước quán cà phê đèn dây, nam khoác áo cho nữ |
| `c010.mp4` | tối, cõng nhau đi trên phố |
| `c011.mp4` | tối, khoác vai đi trên phố (quay lưng) |
| `c013.mp4` | ban ngày, dắt nhau qua đường, xe chạy ngang |
| `c014.mp4` | tối, ngồi bậc thềm tựa vai |
| `c016.mp4` | chiều, ngồi ghế đá bên hồ |
| `c017.mp4` | ban ngày, đập tay trên vỉa hè |

Lưu ý: cảnh `end` có `sub` thì tiêu đề chỉ 1 dòng (2 dòng sẽ đè lên `sub`); tiêu đề `hook`/`full` mỗi dòng nên ≤ 13 ký tự để không rớt thành 3 dòng.

### Kho ảnh chung (`public/kho/`, không có sản phẩm → dùng được cho MỌI mùi)
Lấy từ kho chung `assets/` (tab 'Kho ảnh', Brand = Chung, sản phẩm = khongsanpham), cảnh đời thường học sinh. Ưu tiên dùng ở cảnh `full` (`img`/`vid`) để video có người thật, không chỉ toàn chai. Cần thêm thì copy `assets/<ID>.*` vào đây (thiếu thì tải Drive, nén 720x1280 7s như mục clip Kling).

| file | cảnh |
|---|---|
| `IMG030.jpg` | nữ sinh đeo balo hồng đi trên đường tới trường (sáng, nắng) |
| `IMG031.jpg` | nữ sinh balo hồng mở cửa ra khỏi nhà |
| `IMG032.jpg` | nữ sinh trong lớp, ngồi bàn |
| `CLIP019.mp4` | sân trường, học sinh chạy, 2 bạn đứng nói chuyện |
| `CLIP020.mp4` | nữ sinh đeo kính kéo cổ áo khoác lên ngửi (hợp ý "thơm") |
| `CLIP021.mp4` | nữ sinh đeo kính giơ tay phát biểu trong lớp |
| `CLIP022.mp4` | nữ sinh đứng trước bảng (đến muộn / bị gọi lên) |
| `CLIP023.mp4` | nữ sinh chống cằm, lớp đông bạn |
| `CLIP025.mp4` | nữ sinh rửa mặt ở vòi nước sân trường |
| `CLIP026.mp4` | nữ sinh quay lưng, sân trường cây xanh |
| `CLIP030.mp4` | nữ sinh ngồi ghế đá dưới gốc cây nhìn sân bóng chuyền |
| `CLIP036.mp4` | cận mặt nữ sinh đeo kính ngước nhìn |
| `CLIP038.mp4` | cả lớp ngồi học, nữ sinh đeo kính |

KHÔNG dùng IMG008/IMG009 (tag "khongsanpham" nhưng thực tế cầm chai hồng TAP Store) và ảnh TAP Store/Babyfresh.

## 2 chế độ
- **Bản 5 mùi**: `theme: 'mix'`. Mỗi cảnh `scent` có `scent: 'puffy'…` tự đổi sang màu mùi đó. Mẫu: `src/specs/MistLineupDemo.ts` (33s).
- **Bản 1 mùi**: `theme: 'night'` (hoặc mùi khác), cả video theo màu mùi đó. Mẫu: `src/specs/MistNightDemo.ts` (23s), `src/specs/MistAngelDemo.ts` (24s, dùng ảnh UGC thật). Đổi mùi chỉ cần đổi theme + chữ.

## Loại cảnh (`kind`)
| kind | Mô tả |
|---|---|
| `hook` | Tiêu đề lớn + `tag`; bản mix = 5 chai xòe quạt, bản 1 mùi = 1 chai lớn đang xịt sương |
| `lineup` | Dàn 5 chai, lần lượt từng chai nhảy lên xịt, tên mùi bên dưới |
| `scent` | Tên mùi chữ viết tay + `title` (mô tả hương) + chai lớn xịt + 3 chip tính cách + thẻ thoại `line`; `n` = số thứ tự (1/5) |
| `features` | 3 thẻ icon động: nhỏ gọn bỏ túi / lưu hương 2–4 tiếng / bản limited (đổi chữ qua `items`) |
| `occasion` | Chai giữa + tối đa 4 sticker dịp dùng (mặc định: Đi date, Mùa lễ, Làm quà, Đi chơi; đổi qua `items`) |
| `quiz` | "Bạn là Baby nào?": 5 thẻ tính cách, hợp kêu gọi comment |
| `full` | Ảnh/clip thật phủ kín khung (`img`/`vid`), pill brand trên cùng, tiêu đề nửa dưới (y=`ty`, mặc định 1180) để không che mặt/chai |
| `end` | Dàn chai + tem LIMITED xoay + CTA + pill brand + `sub` |

`hi` = cụm từ tô màu trong tiêu đề. Mỗi dòng tiêu đề nên ≤ 20 ký tự (tự co chữ nếu dài).
Có `img` ở cảnh `hook`, `scent`, `occasion` thì ảnh sản phẩm thật thay cho chai minh hoạ.

## Phụ đề
Tham số script của `v()`:
- chuỗi = phụ đề chia theo cả voice (dùng khi có mp3 thật, giống babyfresh);
- mảng 1 câu / cảnh = phụ đề khớp đúng từng cảnh (dùng cho bản demo không voice).
`audio` để `undefined` = bản xem thử không tiếng.

## Quy tắc nội dung
- Chỉ dùng thông tin sản phẩm đã có: 5 mùi + mô tả ở bảng trên, nhỏ gọn bỏ túi, bản limited, lưu hương 2–4 tiếng.
- Không hứa thêm công dụng, không so sánh brand khác.
- Vùng an toàn TikTok: chữ chính y 250–1500, x 90–880; phụ đề y≈1590; không đặt chữ ở cột phải x>880, y 1090–1900.

## Dựng
```
npm install
# DÙNG chrome-headless-shell (Remotion thiết kế cho bản này). Bản chrome đầy đủ chromium-1243 thỉnh thoảng
# chụp hỏng 1 khung (chữ lặp thành dải, mất ảnh) → video "giật chữ" (lỗi ca 14/12, BM443–446). Headless shell còn nhanh gấp đôi.
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion still src/index.ts MistNightDemo out/a.png --frame=150 --browser-executable=$B
npx remotion render src/index.ts MistNightDemo out/raw.mp4 --concurrency=2 --browser-executable=$B
ffmpeg -i out/raw.mp4 -c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out/MistNightDemo.mp4
```
Thêm spec mới: tạo `src/specs/<ID>.ts`, import vào `src/data.ts`.

**Kiểm tra sau render (bắt buộc):** dò khung hỏng — 1 khung khác hẳn 2 khung kề nhau trong khi 2 khung kề giống nhau:
```
python3 - out/BDM30_BM<số>.mp4 <<'PY'
import sys,subprocess,numpy as np
r=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf','scale=270:480','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
a=np.frombuffer(r,np.uint8).reshape(-1,480,270).astype(float); d=np.abs(np.diff(a,axis=0)).mean(axis=(1,2))
print([i for i in range(1,len(a)-1) if d[i-1]>8 and d[i]>8 and np.abs(a[i+1]-a[i-1]).mean()<d[i-1]/3])
PY
```
Ra `[]` mới giao. Có khung hỏng thì render lại bằng headless shell.

**Phụ đề khớp voice:** truyền mảng `{s, e, t}` cho `v()` thay vì chuỗi: căn chữ kịch bản cột F theo mốc từng từ của faster-whisper (word_timestamps), chia cụm ≤ 38 ký tự, gộp cụm < 16 ký tự hoặc < 0,9 s vào cụm kề (tối đa ~56 ký tự = 2 dòng) để phụ đề không nháy. Mẫu: `src/specs/BM443.ts`–`BM446.ts`.
